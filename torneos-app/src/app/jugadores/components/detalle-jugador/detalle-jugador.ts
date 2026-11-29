import { Component, effect, inject, input, signal, untracked } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { Escudo } from '../../../shared/components/escudo/escudo';
import { IJugadorDetalle } from '../../models/IJugador';
import { JugadoresService } from '../../services/jugadores.service';

@Component({
  selector: 'app-detalle-jugador',
  imports: [RouterLink, MatIconModule, Cargando, Escudo],
  templateUrl: './detalle-jugador.html',
  styleUrl: './detalle-jugador.scss',
})
export class DetalleJugador {
  private readonly jugadoresService = inject(JugadoresService);

  id = input.required<string>();

  jugador = signal<IJugadorDetalle | null>(null);
  error = signal<string | null>(null);

  constructor() {
    effect(() => {
      const id = Number(this.id());
      untracked(() => this.cargar(id));
    });
  }

  private cargar(id: number): void {
    this.jugador.set(null);
    this.error.set(null);
    this.jugadoresService.obtenerJugador(id).subscribe({
      next: (jugador) => this.jugador.set(jugador),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }
}
