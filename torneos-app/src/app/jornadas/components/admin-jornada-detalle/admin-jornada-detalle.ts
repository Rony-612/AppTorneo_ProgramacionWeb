import { DatePipe } from '@angular/common';
import { Component, effect, inject, input, signal, untracked } from '@angular/core';
import { forkJoin, switchMap } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { IArbitro, ICancha } from '../../../catalogos/models/ICatalogo';
import { CatalogosService } from '../../../catalogos/services/catalogos.service';
import { ConfirmacionService } from '../../../core/services/confirmacion.service';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { IEquipo } from '../../../equipos/models/IEquipo';
import { EquiposService } from '../../../equipos/services/equipos.service';
import { FormularioPartido } from '../../../partidos/components/formulario-partido/formulario-partido';
import { IPartido, IPartidoAdmin } from '../../../partidos/models/IPartido';
import { PartidosService } from '../../../partidos/services/partidos.service';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { TablaJornada } from '../../../shared/components/tabla-jornada/tabla-jornada';
import { EstadoPartidoPipe } from '../../../shared/pipes/estado-partido.pipe';
import { IJornadaConGrid } from '../../models/IJornada';
import { JornadasService } from '../../services/jornadas.service';

@Component({
  selector: 'app-admin-jornada-detalle',
  imports: [RouterLink, DatePipe, MatButtonModule, MatCardModule, MatIconModule, Cargando, TablaJornada, EstadoPartidoPipe],
  templateUrl: './admin-jornada-detalle.html',
})
export class AdminJornadaDetalle {
  private readonly jornadasService = inject(JornadasService);
  private readonly partidosService = inject(PartidosService);
  private readonly equiposService = inject(EquiposService);
  private readonly catalogosService = inject(CatalogosService);
  private readonly dialog = inject(MatDialog);
  private readonly confirmacion = inject(ConfirmacionService);
  private readonly notificacion = inject(NotificacionService);
  private readonly router = inject(Router);

  id = input.required<string>();

  jornada = signal<IJornadaConGrid | null>(null);
  partidos = signal<IPartidoAdmin[]>([]);
  error = signal<string | null>(null);

  // catalogos que necesita el formulario de partido
  private equipos: IEquipo[] = [];
  private canchas: ICancha[] = [];
  private arbitros: IArbitro[] = [];
  private partidosFase: IPartido[] = [];

  constructor() {
    effect(() => {
      const id = Number(this.id());
      untracked(() => this.cargar(id));
    });
  }

  private cargar(id: number): void {
    forkJoin({
      jornada: this.jornadasService.obtenerJornada(id),
      partidos: this.partidosService.obtenerPartidosAdmin({ jornadaId: id }),
      todos: this.partidosService.obtenerPartidosAdmin(),
      equipos: this.equiposService.obtenerEquipos(),
      canchas: this.catalogosService.obtenerCanchas(),
      arbitros: this.catalogosService.obtenerArbitros(),
    }).subscribe({
      next: (r) => {
        this.jornada.set(r.jornada);
        this.partidos.set(r.partidos);
        this.equipos = r.equipos;
        this.canchas = r.canchas;
        this.arbitros = r.arbitros;
        this.partidosFase = r.todos.filter((p) => p.fase === r.jornada.tipoFase);
      },
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }

  abrirFormulario(partido?: IPartido): void {
    const jornada = this.jornada();
    if (!jornada) return;
    const completo = partido ? this.partidos().find((p) => p.id === partido.id) : undefined;
    this.dialog
      .open(FormularioPartido, {
        data: {
          jornada, partido: completo, equipos: this.equipos, canchas: this.canchas,
          arbitros: this.arbitros, partidosFase: this.partidosFase,
        },
        width: '640px',
      })
      .afterClosed()
      .subscribe((cambio) => cambio && this.cargar(jornada.id));
  }

  publicar(): void {
    const jornada = this.jornada()!;
    this.confirmacion
      .confirmar({
        titulo: `Publicar Jornada ${jornada.numero}`,
        mensaje: 'Se mostrará en el sitio público y se avisará por correo a los capitanes de cada partido.',
        textoAceptar: 'Publicar',
      })
      .pipe(switchMap(() => this.jornadasService.publicarJornada(jornada.id)))
      .subscribe({
        next: (actualizada) => {
          this.notificacion.exito('Jornada publicada.');
          this.jornada.set(actualizada);
        },
        error: (err) => this.notificacion.error(err),
      });
  }

  eliminar(): void {
    const jornada = this.jornada()!;
    this.confirmacion
      .confirmar({
        titulo: `Eliminar Jornada ${jornada.numero}`,
        mensaje: 'Se borran la jornada y todos sus partidos.',
        textoAceptar: 'Eliminar',
        peligroso: true,
      })
      .pipe(switchMap(() => this.jornadasService.eliminarJornada(jornada.id)))
      .subscribe({
        next: () => {
          this.notificacion.exito('Jornada eliminada.');
          this.router.navigate(['/admin/jornadas']);
        },
        error: (err) => this.notificacion.error(err),
      });
  }

  descargarPdf(): void {
    const jornada = this.jornada()!;
    // se pide como blob porque la peticion lleva el token en el header
    this.jornadasService.descargarPdf(jornada.id).subscribe({
      next: (pdf) => {
        const url = URL.createObjectURL(pdf);
        const enlace = document.createElement('a');
        enlace.href = url;
        enlace.download = `jornada_${jornada.numero}_arbitros.pdf`;
        enlace.click();
        URL.revokeObjectURL(url);
      },
      error: (err) => this.notificacion.error(err),
    });
  }
}
