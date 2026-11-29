import { DatePipe } from '@angular/common';
import { Component, effect, inject, input, signal, untracked } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { INoticia } from '../../models/INoticia';
import { NoticiasService } from '../../services/noticias.service';

@Component({
  selector: 'app-detalle-noticia',
  imports: [RouterLink, DatePipe, MatButtonModule, MatIconModule, Cargando],
  template: `
    <article class="pagina">
      <a matButton routerLink="/noticias"><mat-icon>arrow_back</mat-icon> Noticias</a>
      @if (error()) {
        <p class="error-carga">{{ error() }}</p>
      } @else if (!noticia()) {
        <app-cargando />
      } @else {
        @let n = noticia()!;
        <h1>{{ n.titulo }}</h1>
        <p class="meta">{{ n.fechaPublicacion | date: "d 'de' MMMM 'de' y" }} @if (n.autor) { · {{ n.autor }} }</p>
        <p class="contenido">{{ n.contenido }}</p>
      }
    </article>
  `,
  styles: `
    article { max-width: 760px; }
    h1 { font: var(--mat-sys-headline-medium); color: var(--mat-sys-primary); margin: 16px 0 4px; }
    .meta { color: var(--mat-sys-on-surface-variant); margin: 0 0 20px; }
    .contenido { white-space: pre-line; font: var(--mat-sys-body-large); }
  `,
})
export class DetalleNoticia {
  private readonly noticiasService = inject(NoticiasService);

  id = input.required<string>();

  noticia = signal<INoticia | null>(null);
  error = signal<string | null>(null);

  constructor() {
    effect(() => {
      const id = Number(this.id());
      untracked(() =>
        this.noticiasService.obtenerNoticia(id).subscribe({
          next: (noticia) => this.noticia.set(noticia),
          error: (err) => this.error.set(mensajeDeError(err)),
        }),
      );
    });
  }
}
