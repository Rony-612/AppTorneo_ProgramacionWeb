import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { PartidoItem } from '../../../shared/components/partido-item/partido-item';
import { IInicio } from '../../models/IInicio';
import { InicioService } from '../../services/inicio.service';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, DatePipe, MatCardModule, MatButtonModule, MatIconModule, Cargando, PartidoItem],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio implements OnInit {
  private readonly inicioService = inject(InicioService);

  resumen = signal<IInicio | null>(null);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.inicioService.obtenerResumen().subscribe({
      next: (resumen) => this.resumen.set(resumen),
      error: (err) => this.error.set(mensajeDeError(err, 'No se pudo cargar la información del torneo.')),
    });
  }
}
