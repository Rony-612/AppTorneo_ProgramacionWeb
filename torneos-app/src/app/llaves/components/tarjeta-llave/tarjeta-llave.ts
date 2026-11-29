import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ITarjetaLlave } from '../../models/ILlaves';

@Component({
  selector: 'app-tarjeta-llave',
  imports: [RouterLink, DatePipe],
  template: `
    @let t = tarjeta();
    @let p = t.partido;
    <a class="tarjeta" [routerLink]="['/partidos', p.id]">
      <span class="titulo">{{ t.titulo }} · {{ p.fecha | date: 'EEE d MMM' }} {{ p.hora }}</span>
      <span class="fila" [class.ganador]="t.ganador?.id === p.equipoLocal.id">
        @if (t.etiquetaLocal) { <small>{{ t.etiquetaLocal }}</small> }
        <span class="nombre">{{ p.equipoLocal.nombre }}</span>
        <strong>{{ p.resultadoLocal ?? '' }}</strong>
      </span>
      <span class="fila" [class.ganador]="t.ganador?.id === p.equipoVisitante.id">
        @if (t.etiquetaVisitante) { <small>{{ t.etiquetaVisitante }}</small> }
        <span class="nombre">{{ p.equipoVisitante.nombre }}</span>
        <strong>{{ p.resultadoVisitante ?? '' }}</strong>
      </span>
      @if (t.empate && t.ganador) {
        <span class="nota">Avanzó {{ t.ganador.nombre }} (penales)</span>
      }
    </a>
  `,
  styles: `
    .tarjeta { display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; border-radius: 12px;
      border: 1px solid var(--mat-sys-outline-variant); background: var(--mat-sys-surface-container-lowest);
      color: inherit; text-decoration: none; min-width: 190px; }
    .tarjeta:hover { border-color: var(--mat-sys-primary); }
    .titulo { font: var(--mat-sys-label-small); color: var(--mat-sys-on-surface-variant); text-transform: capitalize; }
    .fila { display: flex; align-items: center; gap: 6px; }
    .fila small { font: var(--mat-sys-label-small); color: var(--mat-sys-tertiary); min-width: 30px; }
    .nombre { flex: 1; }
    .ganador { font-weight: 700; color: var(--mat-sys-primary); }
    .nota { font: var(--mat-sys-label-small); color: var(--mat-sys-on-surface-variant); }
  `,
})
export class TarjetaLlave {
  tarjeta = input.required<ITarjetaLlave>();
}
