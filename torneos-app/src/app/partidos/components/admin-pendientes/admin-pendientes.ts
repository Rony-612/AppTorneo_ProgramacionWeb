import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { switchMap } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ConfirmacionService } from '../../../core/services/confirmacion.service';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { IPartidoAdmin } from '../../models/IPartido';
import { PartidosService } from '../../services/partidos.service';
import { ReprogramarPartido } from '../reprogramar-partido/reprogramar-partido';

@Component({
  selector: 'app-admin-pendientes',
  imports: [DatePipe, MatButtonModule, MatIconModule, MatTooltipModule, Cargando],
  template: `
    <div class="pagina">
      <header class="encabezado-pagina">
        <div>
          <h1>Partidos pendientes</h1>
          <p>Partidos suspendidos que falta volver a programar.</p>
        </div>
      </header>
      @if (error()) {
        <p class="error-carga">{{ error() }}</p>
      } @else if (!pendientes()) {
        <app-cargando />
      } @else {
        <div class="tabla-contenedor">
          <table class="tabla">
            <thead><tr><th>Jornada</th><th>Partido</th><th>Fecha original</th><th>Motivo</th><th></th></tr></thead>
            <tbody>
              @for (p of pendientes(); track p.id) {
                <tr>
                  <td>{{ p.jornada }}</td>
                  <td>{{ p.equipoLocal.nombre }} vs {{ p.equipoVisitante.nombre }}</td>
                  <td>{{ p.fecha | date: 'EEE d MMM' }} {{ p.hora }}</td>
                  <td class="texto-secundario envolver">{{ p.nota }}</td>
                  <td class="acciones-celda">
                    <button matIconButton matTooltip="Reprogramar" aria-label="Reprogramar" (click)="reprogramar(p)"><mat-icon>event_repeat</mat-icon></button>
                    <button matIconButton matTooltip="Eliminar partido" aria-label="Eliminar partido" (click)="eliminar(p)"><mat-icon>delete</mat-icon></button>
                  </td>
                </tr>
              } @empty {
                <tr><td colspan="5" class="vacio"><mat-icon>check_circle</mat-icon>No hay partidos pendientes.</td></tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
})
export class AdminPendientes implements OnInit {
  private readonly partidosService = inject(PartidosService);
  private readonly dialog = inject(MatDialog);
  private readonly confirmacion = inject(ConfirmacionService);
  private readonly notificacion = inject(NotificacionService);

  pendientes = signal<IPartidoAdmin[] | null>(null);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.cargar();
  }

  private cargar(): void {
    this.partidosService.obtenerPartidosAdmin({ estado: 'suspendido' }).subscribe({
      next: (lista) => this.pendientes.set(lista),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }

  reprogramar(partido: IPartidoAdmin): void {
    this.dialog
      .open(ReprogramarPartido, { data: partido, width: '560px' })
      .afterClosed()
      .subscribe((cambio) => cambio && this.cargar());
  }

  eliminar(partido: IPartidoAdmin): void {
    this.confirmacion
      .confirmar({
        titulo: 'Eliminar partido pendiente',
        mensaje: `${partido.equipoLocal.nombre} vs ${partido.equipoVisitante.nombre} ya no se jugará.`,
        textoAceptar: 'Eliminar',
        peligroso: true,
      })
      .pipe(switchMap(() => this.partidosService.eliminarPartido(partido.id)))
      .subscribe({
        next: () => {
          this.notificacion.exito('Partido eliminado.');
          this.cargar();
        },
        error: (err) => this.notificacion.error(err),
      });
  }
}
