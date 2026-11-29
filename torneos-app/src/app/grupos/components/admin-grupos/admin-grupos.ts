import { Component, inject, OnInit, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ConfirmacionService } from '../../../core/services/confirmacion.service';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { IEquipo, IEquipoResumen } from '../../../equipos/models/IEquipo';
import { EquiposService } from '../../../equipos/services/equipos.service';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { IGrupo } from '../../models/IGrupo';
import { GruposService } from '../../services/grupos.service';

@Component({
  selector: 'app-admin-grupos',
  imports: [FormsModule, MatCardModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatSelectModule, MatTooltipModule, Cargando],
  templateUrl: './admin-grupos.html',
  styles: `
    .grupos { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
    ul { list-style: none; margin: 0 0 12px; padding: 0; }
    li { display: flex; align-items: center; justify-content: space-between; padding: 4px 0;
      border-bottom: 1px solid var(--mat-sys-outline-variant); }
    .agregar { display: flex; gap: 8px; align-items: baseline; }
    .agregar mat-form-field { flex: 1; }
  `,
})
export class AdminGrupos implements OnInit {
  private readonly gruposService = inject(GruposService);
  private readonly equiposService = inject(EquiposService);
  private readonly confirmacion = inject(ConfirmacionService);
  private readonly notificacion = inject(NotificacionService);

  grupos = signal<IGrupo[] | null>(null);
  sinGrupo = signal<IEquipo[]>([]);
  error = signal<string | null>(null);
  // equipo elegido en el select de cada grupo
  seleccion: Record<number, number | null> = {};

  ngOnInit(): void {
    this.cargar();
  }

  private cargar(): void {
    forkJoin({ grupos: this.gruposService.obtenerGrupos(), sinGrupo: this.equiposService.obtenerEquipos(true) }).subscribe({
      next: ({ grupos, sinGrupo }) => {
        this.grupos.set(grupos);
        this.sinGrupo.set(sinGrupo);
        this.seleccion = {};
      },
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }

  agregar(grupo: IGrupo): void {
    const equipoId = this.seleccion[grupo.id];
    if (!equipoId) {
      return;
    }
    this.gruposService.agregarEquipo(grupo.id, equipoId).subscribe({
      next: () => {
        this.notificacion.exito(`Equipo agregado al grupo ${grupo.nombre}.`);
        this.cargar();
      },
      error: (err) => this.notificacion.error(err),
    });
  }

  quitar(grupo: IGrupo, equipo: IEquipoResumen): void {
    this.confirmacion
      .confirmar({
        titulo: `Quitar a ${equipo.nombre}`,
        mensaje: `Sale del grupo ${grupo.nombre}. Sus partidos ya jugados se conservan.`,
        textoAceptar: 'Quitar',
      })
      .subscribe(() =>
        this.gruposService.quitarEquipo(grupo.id, equipo.id).subscribe({
          next: () => this.cargar(),
          error: (err) => this.notificacion.error(err),
        }),
      );
  }
}
