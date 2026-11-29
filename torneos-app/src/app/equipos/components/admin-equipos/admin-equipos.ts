import { Component, inject, OnInit, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { ConfirmacionService } from '../../../core/services/confirmacion.service';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { IGrupo } from '../../../grupos/models/IGrupo';
import { GruposService } from '../../../grupos/services/grupos.service';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { Escudo } from '../../../shared/components/escudo/escudo';
import { IEquipo } from '../../models/IEquipo';
import { EquiposService } from '../../services/equipos.service';
import { FormularioEquipo } from '../formulario-equipo/formulario-equipo';

@Component({
  selector: 'app-admin-equipos',
  imports: [RouterLink, MatButtonModule, MatIconModule, MatTooltipModule, Cargando, Escudo],
  templateUrl: './admin-equipos.html',
})
export class AdminEquipos implements OnInit {
  private readonly equiposService = inject(EquiposService);
  private readonly gruposService = inject(GruposService);
  private readonly dialog = inject(MatDialog);
  private readonly confirmacion = inject(ConfirmacionService);
  private readonly notificacion = inject(NotificacionService);

  equipos = signal<IEquipo[] | null>(null);
  grupos = signal<IGrupo[]>([]);
  error = signal<string | null>(null);

  ngOnInit(): void {
    forkJoin({ equipos: this.equiposService.obtenerEquipos(), grupos: this.gruposService.obtenerGrupos() }).subscribe({
      next: ({ equipos, grupos }) => {
        this.equipos.set(equipos);
        this.grupos.set(grupos);
      },
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }

  private recargar(): void {
    this.equiposService.obtenerEquipos().subscribe((equipos) => this.equipos.set(equipos));
  }

  abrirFormulario(equipo?: IEquipo): void {
    this.dialog
      .open(FormularioEquipo, { data: { equipo, grupos: this.grupos() }, width: '560px' })
      .afterClosed()
      .subscribe((guardado) => guardado && this.recargar());
  }

  eliminar(equipo: IEquipo): void {
    this.confirmacion
      .confirmar({
        titulo: `Eliminar ${equipo.nombre}`,
        mensaje: 'Se borran también sus jugadores y pagos. Si ya jugó partidos no se podrá eliminar.',
        textoAceptar: 'Eliminar',
        peligroso: true,
      })
      .subscribe(() =>
        this.equiposService.eliminarEquipo(equipo.id).subscribe({
          next: () => {
            this.notificacion.exito('Equipo eliminado.');
            this.recargar();
          },
          error: (err) => this.notificacion.error(err),
        }),
      );
  }
}
