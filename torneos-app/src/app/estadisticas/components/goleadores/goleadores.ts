import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { IGoleador } from '../../models/IEstadistica';
import { EstadisticasService } from '../../services/estadisticas.service';

@Component({
  selector: 'app-goleadores',
  imports: [RouterLink, MatIconModule, Cargando],
  templateUrl: './goleadores.html',
  styleUrl: './goleadores.scss',
})
export class Goleadores implements OnInit {
  private readonly estadisticasService = inject(EstadisticasService);

  tabla = signal<IGoleador[] | null>(null);
  error = signal<string | null>(null);
  podio = computed(() => (this.tabla() ?? []).slice(0, 3));

  ngOnInit(): void {
    this.estadisticasService.obtenerGoleadores().subscribe({
      next: (tabla) => this.tabla.set(tabla),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }
}
