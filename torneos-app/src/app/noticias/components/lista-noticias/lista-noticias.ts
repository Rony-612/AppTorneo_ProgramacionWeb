import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { INoticia } from '../../models/INoticia';
import { NoticiasService } from '../../services/noticias.service';

@Component({
  selector: 'app-lista-noticias',
  imports: [RouterLink, DatePipe, MatCardModule, MatIconModule, Cargando],
  templateUrl: './lista-noticias.html',
  styles: `
    mat-card { margin-bottom: 16px; }
    mat-card-title a { color: inherit; text-decoration: none; }
    p { white-space: pre-line; }
  `,
})
export class ListaNoticias implements OnInit {
  private readonly noticiasService = inject(NoticiasService);

  noticias = signal<INoticia[] | null>(null);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.noticiasService.obtenerNoticias().subscribe({
      next: (noticias) => this.noticias.set(noticias),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }
}
