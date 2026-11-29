import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { IAviso } from '../../models/IAviso';
import { AvisosService } from '../../services/avisos.service';

@Component({
  selector: 'app-lista-avisos',
  imports: [DatePipe, MatCardModule, MatIconModule, Cargando],
  template: `
    <div class="pagina">
      <header class="encabezado-pagina">
        <div>
          <h1>Objetos perdidos</h1>
          <p>Si algo es tuyo, búscalo con la organización del torneo en la cancha.</p>
        </div>
      </header>
      @if (error()) {
        <p class="error-carga">{{ error() }}</p>
      } @else if (!avisos()) {
        <app-cargando />
      } @else {
        <div class="rejilla">
          @for (aviso of avisos(); track aviso.id) {
            <mat-card appearance="outlined">
              <mat-card-header>
                <mat-icon matCardAvatar>help_center</mat-icon>
                <mat-card-title>{{ aviso.titulo }}</mat-card-title>
                <mat-card-subtitle>{{ aviso.fechaReporte | date: "d 'de' MMMM" }}</mat-card-subtitle>
              </mat-card-header>
              <mat-card-content>
                @if (aviso.descripcion) { <p>{{ aviso.descripcion }}</p> }
                @if (aviso.ubicacion) { <p class="ubicacion"><mat-icon>location_on</mat-icon>{{ aviso.ubicacion }}</p> }
              </mat-card-content>
            </mat-card>
          } @empty {
            <p class="vacio"><mat-icon>check_circle</mat-icon>No hay objetos perdidos reportados.</p>
          }
        </div>
      }
    </div>
  `,
  styles: `
    [matCardAvatar] { color: var(--mat-sys-primary); font-size: 32px; width: 40px; height: 40px; }
    .ubicacion { display: flex; align-items: center; gap: 4px; color: var(--mat-sys-on-surface-variant); }
    .ubicacion mat-icon { font-size: 18px; width: 18px; height: 18px; }
  `,
})
export class ListaAvisos implements OnInit {
  private readonly avisosService = inject(AvisosService);

  avisos = signal<IAviso[] | null>(null);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.avisosService.obtenerAvisos().subscribe({
      next: (avisos) => this.avisos.set(avisos),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }
}
