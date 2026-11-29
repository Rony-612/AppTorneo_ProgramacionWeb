import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { IPagoCancha } from '../../models/IAdministracion';
import { AdministracionService } from '../../services/administracion.service';

type CampoPago = 'pago1' | 'pago2' | 'pago3' | 'pago4';

/** Los 4 pagos de renta de cancha por equipo; cada casilla se guarda al momento. */
@Component({
  selector: 'app-admin-pagos-cancha',
  imports: [MatCheckboxModule, MatIconModule, Cargando],
  template: `
    <div class="pagina">
      <header class="encabezado-pagina">
        <div>
          <h1>Pagos de cancha</h1>
          <p>{{ completos() }} de {{ pagos()?.length ?? 0 }} equipos tienen sus 4 pagos cubiertos.</p>
        </div>
      </header>
      @if (error()) {
        <p class="error-carga">{{ error() }}</p>
      } @else if (!pagos()) {
        <app-cargando />
      } @else {
        <div class="tabla-contenedor">
          <table class="tabla">
            <thead>
              <tr>
                <th>Equipo</th>
                @for (campo of campos; track campo; let i = $index) { <th class="num">Pago {{ i + 1 }}</th> }
                <th class="num">Total</th>
              </tr>
            </thead>
            <tbody>
              @for (pago of pagos(); track pago.equipo.id) {
                <tr>
                  <td>{{ pago.equipo.nombre }}</td>
                  @for (campo of campos; track campo; let i = $index) {
                    <td class="num">
                      <mat-checkbox [checked]="pago[campo]" [aria-label]="'Pago ' + (i + 1) + ' de ' + pago.equipo.nombre"
                                    (change)="cambiar(pago, campo, $event.checked)" />
                    </td>
                  }
                  <td class="num" [class.destacado]="pago.completados === 4">{{ pago.completados }}/4</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
})
export class AdminPagosCancha implements OnInit {
  private readonly administracionService = inject(AdministracionService);
  private readonly notificacion = inject(NotificacionService);

  readonly campos: CampoPago[] = ['pago1', 'pago2', 'pago3', 'pago4'];
  pagos = signal<IPagoCancha[] | null>(null);
  error = signal<string | null>(null);
  completos = computed(() => (this.pagos() ?? []).filter((p) => p.completados === 4).length);

  ngOnInit(): void {
    this.administracionService.obtenerPagosCancha().subscribe({
      next: (pagos) => this.pagos.set(pagos),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }

  cambiar(pago: IPagoCancha, campo: CampoPago, valor: boolean): void {
    const datos = { pago1: pago.pago1, pago2: pago.pago2, pago3: pago.pago3, pago4: pago.pago4, [campo]: valor };
    this.administracionService.actualizarPagosCancha(pago.equipo.id, datos).subscribe({
      next: (actualizado) => this.pagos.update((lista) => (lista ?? []).map((p) => (p.equipo.id === actualizado.equipo.id ? actualizado : p))),
      error: (err) => this.notificacion.error(err),
    });
  }
}
