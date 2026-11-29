import { Component, inject, OnInit, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { IDisciplina } from '../../models/IEstadistica';
import { EstadisticasService } from '../../services/estadisticas.service';

@Component({
  selector: 'app-disciplina',
  imports: [RouterLink, MatIconModule, Cargando],
  templateUrl: './disciplina.html',
})
export class Disciplina implements OnInit {
  private readonly estadisticasService = inject(EstadisticasService);

  tabla = signal<IDisciplina[] | null>(null);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.estadisticasService.obtenerDisciplina().subscribe({
      next: (tabla) => this.tabla.set(tabla),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }
}
