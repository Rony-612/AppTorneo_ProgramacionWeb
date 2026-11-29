import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-no-encontrado',
  imports: [RouterLink, MatButtonModule, MatIconModule],
  template: `
    <div class="pagina vacio">
      <mat-icon>sports</mat-icon>
      <h1>Fuera de lugar</h1>
      <p>La página que buscas no existe.</p>
      <a matButton="filled" routerLink="/">Ir al inicio</a>
    </div>
  `,
})
export class NoEncontrado {}
