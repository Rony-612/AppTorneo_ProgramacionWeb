import { DatePipe } from '@angular/common';
import { Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { forkJoin } from 'rxjs';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { EstadoPartidoPipe } from '../../../shared/pipes/estado-partido.pipe';
import { IEventoPartido, IPaseDeLista, IPartidoAdmin, TipoEvento } from '../../models/IPartido';
import { PartidosService } from '../../services/partidos.service';
import { SuspenderPartido } from '../suspender-partido/suspender-partido';

const ETIQUETAS_EVENTO: Record<TipoEvento, string> = {
  gol: 'Gol',
  asistencia: 'Asistencia',
  tarjeta_amarilla: 'Tarjeta amarilla',
  tarjeta_roja: 'Tarjeta roja',
};

/** Captura de un partido: marcador, goles/tarjetas, pase de lista y arbitraje. */
@Component({
  selector: 'app-admin-partido',
  imports: [
    RouterLink, DatePipe, FormsModule, ReactiveFormsModule, MatCardModule, MatButtonModule, MatIconModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatCheckboxModule, MatTooltipModule, Cargando, EstadoPartidoPipe,
  ],
  templateUrl: './admin-partido.html',
  styleUrl: './admin-partido.scss',
})
export class AdminPartido {
  private readonly partidosService = inject(PartidosService);
  private readonly notificacion = inject(NotificacionService);
  private readonly dialog = inject(MatDialog);
  private readonly form = inject(FormBuilder);

  id = input.required<string>();

  partido = signal<IPartidoAdmin | null>(null);
  eventos = signal<IEventoPartido[]>([]);
  paseDeLista = signal<IPaseDeLista | null>(null);
  presentes = signal<Set<number>>(new Set());
  error = signal<string | null>(null);

  readonly etiquetasEvento = ETIQUETAS_EVENTO;
  readonly tiposEvento = Object.keys(ETIQUETAS_EVENTO) as TipoEvento[];

  formResultado = this.form.group({
    resultadoLocal: [0, [Validators.required, Validators.min(0), Validators.max(99)]],
    resultadoVisitante: [0, [Validators.required, Validators.min(0), Validators.max(99)]],
  });

  formEvento = this.form.group({
    jugadorId: [null as number | null, Validators.required],
    tipoEvento: ['gol' as TipoEvento, Validators.required],
    minuto: [null as number | null, [Validators.min(0), Validators.max(130)]],
    cantidad: [1, [Validators.required, Validators.min(1), Validators.max(20)]],
  });

  arbitraje = { local: false, visitante: false, costo: 400 };

  // goles de cada equipo segun los eventos, para avisar si no cuadran con el marcador
  golesRegistrados = computed(() => {
    const p = this.partido();
    const goles = this.eventos().filter((e) => e.tipoEvento === 'gol');
    return {
      local: goles.filter((e) => e.equipoId === p?.equipoLocal.id).length,
      visitante: goles.filter((e) => e.equipoId === p?.equipoVisitante.id).length,
    };
  });

  constructor() {
    effect(() => {
      const id = Number(this.id());
      untracked(() => this.cargar(id));
    });
  }

  private cargar(id: number): void {
    forkJoin({
      partido: this.partidosService.obtenerPartidoAdmin(id),
      eventos: this.partidosService.obtenerEventos(id),
      pase: this.partidosService.obtenerPaseDeLista(id),
    }).subscribe({
      next: ({ partido, eventos, pase }) => {
        this.ponerPartido(partido);
        this.eventos.set(eventos);
        this.ponerPaseDeLista(pase);
      },
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }

  private ponerPartido(partido: IPartidoAdmin): void {
    this.partido.set(partido);
    this.formResultado.setValue({
      resultadoLocal: partido.resultadoLocal ?? 0,
      resultadoVisitante: partido.resultadoVisitante ?? 0,
    });
    this.arbitraje = {
      local: partido.arbitrajePagadoLocal,
      visitante: partido.arbitrajePagadoVisitante,
      costo: partido.costoArbitraje ?? 400,
    };
  }

  private ponerPaseDeLista(pase: IPaseDeLista): void {
    this.paseDeLista.set(pase);
    const ids = [...pase.local.jugadores, ...pase.visitante.jugadores].filter((j) => j.asistio).map((j) => j.id);
    this.presentes.set(new Set(ids));
  }

  guardarResultado(): void {
    if (this.formResultado.invalid) {
      this.formResultado.markAllAsTouched();
      return;
    }
    const { resultadoLocal, resultadoVisitante } = this.formResultado.getRawValue();
    this.partidosService.registrarResultado(this.partido()!.id, Number(resultadoLocal), Number(resultadoVisitante)).subscribe({
      next: (partido) => {
        this.ponerPartido(partido);
        this.notificacion.exito('Resultado guardado.');
      },
      error: (err) => this.notificacion.error(err),
    });
  }

  agregarEvento(): void {
    if (this.formEvento.invalid) {
      this.formEvento.markAllAsTouched();
      return;
    }
    const v = this.formEvento.getRawValue();
    this.partidosService
      .agregarEvento(this.partido()!.id, {
        jugadorId: Number(v.jugadorId),
        tipoEvento: v.tipoEvento!,
        minuto: v.minuto === null || (v.minuto as unknown) === '' ? null : Number(v.minuto),
        cantidad: Number(v.cantidad),
      })
      .subscribe({
        next: (nuevos) => {
          this.eventos.update((lista) => [...lista, ...nuevos].sort((a, b) => (a.minuto ?? 999) - (b.minuto ?? 999)));
          this.formEvento.patchValue({ minuto: null, cantidad: 1 });
        },
        error: (err) => this.notificacion.error(err),
      });
  }

  eliminarEvento(evento: IEventoPartido): void {
    this.partidosService.eliminarEvento(this.partido()!.id, evento.id).subscribe({
      next: () => this.eventos.update((lista) => lista.filter((e) => e.id !== evento.id)),
      error: (err) => this.notificacion.error(err),
    });
  }

  cambiarPresente(jugadorId: number, asistio: boolean): void {
    this.presentes.update((actual) => {
      const nuevo = new Set(actual);
      asistio ? nuevo.add(jugadorId) : nuevo.delete(jugadorId);
      return nuevo;
    });
  }

  guardarPaseDeLista(): void {
    this.partidosService.guardarPaseDeLista(this.partido()!.id, [...this.presentes()]).subscribe({
      next: (pase) => {
        this.ponerPaseDeLista(pase);
        this.notificacion.exito(`Pase de lista guardado: ${this.presentes().size} presentes.`);
      },
      error: (err) => this.notificacion.error(err),
    });
  }

  guardarArbitraje(): void {
    this.partidosService
      .actualizarArbitraje(this.partido()!.id, {
        arbitrajePagadoLocal: this.arbitraje.local,
        arbitrajePagadoVisitante: this.arbitraje.visitante,
        costoArbitraje: Number(this.arbitraje.costo),
      })
      .subscribe({
        next: (partido) => {
          this.ponerPartido(partido);
          this.notificacion.exito('Arbitraje actualizado.');
        },
        error: (err) => this.notificacion.error(err),
      });
  }

  suspender(): void {
    const p = this.partido()!;
    this.dialog
      .open(SuspenderPartido, { data: `${p.equipoLocal.nombre} vs ${p.equipoVisitante.nombre}`, width: '460px' })
      .afterClosed()
      .subscribe((respuesta?: { nota: string | null }) => {
        if (!respuesta) return;
        this.partidosService.suspenderPartido(p.id, respuesta.nota).subscribe({
          next: (partido) => {
            this.ponerPartido(partido);
            this.notificacion.exito('Partido suspendido. Lo puedes reprogramar desde Pendientes.');
          },
          error: (err) => this.notificacion.error(err),
        });
      });
  }
}
