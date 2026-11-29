import { Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { forkJoin } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { ConfirmacionService } from '../../../core/services/confirmacion.service';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { IEquipo } from '../../../equipos/models/IEquipo';
import { EquiposService } from '../../../equipos/services/equipos.service';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { IJugador } from '../../models/IJugador';
import { JugadoresService } from '../../services/jugadores.service';
import { FormularioJugador } from '../formulario-jugador/formulario-jugador';

/** Plantel de un equipo: alta, edicion, baja y documentos (inscripcion / seguro). */
@Component({
  selector: 'app-admin-jugadores',
  imports: [RouterLink, MatButtonModule, MatIconModule, MatCheckboxModule, MatTooltipModule, Cargando],
  templateUrl: './admin-jugadores.html',
})
export class AdminJugadores {
  private readonly jugadoresService = inject(JugadoresService);
  private readonly equiposService = inject(EquiposService);
  private readonly dialog = inject(MatDialog);
  private readonly confirmacion = inject(ConfirmacionService);
  private readonly notificacion = inject(NotificacionService);

  id = input.required<string>();

  equipos = signal<IEquipo[]>([]);
  jugadores = signal<IJugador[] | null>(null);
  error = signal<string | null>(null);

  equipo = computed(() => this.equipos().find((e) => e.id === Number(this.id())));
  documentosCompletos = computed(
    () => (this.jugadores() ?? []).filter((j) => j.inscripcionPagada && j.seguroPagado).length,
  );

  constructor() {
    effect(() => {
      const id = Number(this.id());
      untracked(() => this.cargar(id));
    });
  }

  private cargar(equipoId: number): void {
    forkJoin({
      equipos: this.equiposService.obtenerEquipos(),
      jugadores: this.jugadoresService.obtenerJugadores(equipoId),
    }).subscribe({
      next: ({ equipos, jugadores }) => {
        this.equipos.set(equipos);
        this.jugadores.set(jugadores);
      },
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }

  abrirFormulario(jugador?: IJugador): void {
    this.dialog
      .open(FormularioJugador, { data: { jugador, equipoId: Number(this.id()), equipos: this.equipos() }, width: '560px' })
      .afterClosed()
      .subscribe((guardado) => guardado && this.cargar(Number(this.id())));
  }

  cambiarDocumento(jugador: IJugador, campo: 'inscripcionPagada' | 'seguroPagado', valor: boolean): void {
    const documentos = {
      inscripcionPagada: jugador.inscripcionPagada ?? false,
      seguroPagado: jugador.seguroPagado ?? false,
      [campo]: valor,
    };
    this.jugadoresService.actualizarDocumentos(jugador.id, documentos).subscribe({
      next: (actualizado) =>
        this.jugadores.update((lista) => (lista ?? []).map((j) => (j.id === actualizado.id ? actualizado : j))),
      error: (err) => {
        this.notificacion.error(err);
        this.cargar(Number(this.id()));
      },
    });
  }

  eliminar(jugador: IJugador): void {
    this.confirmacion
      .confirmar({
        titulo: `Eliminar a ${jugador.nombre}`,
        mensaje: 'También se borran sus goles y tarjetas registrados.',
        textoAceptar: 'Eliminar',
        peligroso: true,
      })
      .subscribe(() =>
        this.jugadoresService.eliminarJugador(jugador.id).subscribe({
          next: () => {
            this.notificacion.exito('Jugador eliminado.');
            this.jugadores.update((lista) => (lista ?? []).filter((j) => j.id !== jugador.id));
          },
          error: (err) => this.notificacion.error(err),
        }),
      );
  }
}
