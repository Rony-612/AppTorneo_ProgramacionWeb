import { Component, input } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-cargando',
  imports: [MatProgressSpinnerModule],
  template: `
    <div class="cargando" role="status">
      <mat-spinner diameter="36" />
      <span>{{ mensaje() }}</span>
    </div>
  `,
  styles: `
    .cargando { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 48px 16px;
      color: var(--mat-sys-on-surface-variant); }
  `,
})
export class Cargando {
  mensaje = input('Cargando...');
}
