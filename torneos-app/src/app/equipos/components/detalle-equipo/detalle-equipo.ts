import { Component, effect, inject, input, signal, untracked } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { Escudo } from '../../../shared/components/escudo/escudo';
import { PartidoItem } from '../../../shared/components/partido-item/partido-item';
import { IEquipoDetalle } from '../../models/IEquipo';
import { EquiposService } from '../../services/equipos.service';

@Component({
  selector: 'app-detalle-equipo',
  imports: [RouterLink, MatCardModule, MatIconModule, Cargando, Escudo, PartidoItem],
  templateUrl: './detalle-equipo.html',
  styleUrl: './detalle-equipo.scss',
})
export class DetalleEquipo {
  private readonly equiposService = inject(EquiposService);

  // llega del parametro :id de la ruta
  id = input.required<string>();

  equipo = signal<IEquipoDetalle | null>(null);
  error = signal<string | null>(null);

  constructor() {
    // se recarga si cambia el id sin salir de la pagina
    effect(() => {
      const id = Number(this.id());
      untracked(() => this.cargar(id));
    });
  }

  private cargar(id: number): void {
    this.equipo.set(null);
    this.error.set(null);
    this.equiposService.obtenerEquipo(id).subscribe({
      next: (equipo) => this.equipo.set(equipo),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }
}
