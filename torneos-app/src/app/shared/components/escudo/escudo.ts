import { Component, computed, input } from '@angular/core';

/** Escudo del equipo; si no tiene imagen se muestran sus iniciales. */
@Component({
  selector: 'app-escudo',
  template: `
    @if (url()) {
      <img [src]="url()" [alt]="nombre()" [style.width.px]="tamano()" [style.height.px]="tamano()" />
    } @else {
      <span class="iniciales" [style.width.px]="tamano()" [style.height.px]="tamano()"
            [style.font-size.px]="tamano() * 0.4" aria-hidden="true">{{ iniciales() }}</span>
    }
  `,
  styles: `
    :host { display: inline-flex; flex-shrink: 0; }
    img { border-radius: 50%; object-fit: cover; }
    .iniciales {
      display: inline-flex; align-items: center; justify-content: center; border-radius: 50%;
      background: var(--mat-sys-primary-container); color: var(--mat-sys-on-primary-container);
      font-weight: 600; letter-spacing: 0.5px;
    }
  `,
})
export class Escudo {
  nombre = input.required<string>();
  url = input<string | null>(null);
  tamano = input(32);

  iniciales = computed(() =>
    this.nombre()
      .split(' ')
      .filter((p) => p.length > 2 || /^[A-Z]/.test(p))
      .slice(0, 2)
      .map((p) => p[0].toUpperCase())
      .join(''),
  );
}
