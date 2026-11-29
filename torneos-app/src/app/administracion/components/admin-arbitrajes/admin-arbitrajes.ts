import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { IEquipo } from '../../../equipos/models/IEquipo';
import { EquiposService } from '../../../equipos/services/equipos.service';
import { IPartidoAdmin } from '../../../partidos/models/IPartido';
import { PartidosService } from '../../../partidos/services/partidos.service';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { IResumenArbitrajes } from '../../models/IAdministracion';
import { AdministracionService } from '../../services/administracion.service';

/** Cada partido genera un cobro de arbitraje por equipo; aqui se marcan los pagados. */
@Component({
  selector: 'app-admin-arbitrajes',
  imports: [DatePipe, FormsModule, MatCheckboxModule, MatFormFieldModule, MatSelectModule, Cargando],
  template: `
    <div class="pagina">
      <header class="encabezado-pagina">
        <div>
          <h1>Arbitrajes</h1>
          @if (resumen(); as r) {
            <p>{{ r.pagados }} de {{ r.totalCobros }} cobros pagados</p>
          }
        </div>
        <mat-form-field appearance="outline" subscriptSizing="dynamic">
          <mat-label>Filtrar por equipo</mat-label>
          <mat-select [ngModel]="equipoId()" (ngModelChange)="filtrar($event)">
            <mat-option [value]="null">Todos</mat-option>
            @for (e of equipos(); track e.id) { <mat-option [value]="e.id">{{ e.nombre }}</mat-option> }
          </mat-select>
        </mat-form-field>
      </header>
      @if (error()) {
        <p class="error-carga">{{ error() }}</p>
      } @else if (!resumen()) {
        <app-cargando />
      } @else {
        <div class="tabla-contenedor">
          <table class="tabla">
            <thead>
              <tr><th>Jornada</th><th>Fecha</th><th>Local</th><th class="num">Pagó</th><th>Visitante</th><th class="num">Pagó</th><th class="num">Costo</th></tr>
            </thead>
            <tbody>
              @for (p of resumen()!.partidos; track p.id) {
                <tr>
                  <td>{{ p.jornada }}</td>
                  <td>{{ p.fecha | date: 'd MMM' }}</td>
                  <td>{{ p.equipoLocal.nombre }}</td>
                  <td class="num"><mat-checkbox [checked]="p.arbitrajePagadoLocal" (change)="cambiar(p, 'local', $event.checked)" [aria-label]="'Pagó ' + p.equipoLocal.nombre" /></td>
                  <td>{{ p.equipoVisitante.nombre }}</td>
                  <td class="num"><mat-checkbox [checked]="p.arbitrajePagadoVisitante" (change)="cambiar(p, 'visitante', $event.checked)" [aria-label]="'Pagó ' + p.equipoVisitante.nombre" /></td>
                  <td class="num">\${{ p.costoArbitraje }}</td>
                </tr>
              } @empty {
                <tr><td colspan="7" class="vacio">No hay partidos.</td></tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
})
export class AdminArbitrajes implements OnInit {
  private readonly administracionService = inject(AdministracionService);
  private readonly partidosService = inject(PartidosService);
  private readonly equiposService = inject(EquiposService);
  private readonly notificacion = inject(NotificacionService);

  resumen = signal<IResumenArbitrajes | null>(null);
  equipos = signal<IEquipo[]>([]);
  equipoId = signal<number | null>(null);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.equiposService.obtenerEquipos().subscribe((equipos) => this.equipos.set(equipos));
    this.cargar();
  }

  private cargar(): void {
    this.administracionService.obtenerArbitrajes(this.equipoId() ?? undefined).subscribe({
      next: (resumen) => this.resumen.set(resumen),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }

  filtrar(equipoId: number | null): void {
    this.equipoId.set(equipoId);
    this.cargar();
  }

  cambiar(partido: IPartidoAdmin, lado: 'local' | 'visitante', pagado: boolean): void {
    this.partidosService
      .actualizarArbitraje(partido.id, {
        arbitrajePagadoLocal: lado === 'local' ? pagado : partido.arbitrajePagadoLocal,
        arbitrajePagadoVisitante: lado === 'visitante' ? pagado : partido.arbitrajePagadoVisitante,
        costoArbitraje: null,
      })
      .subscribe({
        next: () => this.cargar(),
        error: (err) => this.notificacion.error(err),
      });
  }
}
