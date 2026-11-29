import { DatePipe } from '@angular/common';
import { Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { Escudo } from '../../../shared/components/escudo/escudo';
import { EstadoPartidoPipe } from '../../../shared/pipes/estado-partido.pipe';
import { IEventoPartido, IPartidoDetalle } from '../../models/IPartido';
import { PartidosService } from '../../services/partidos.service';

@Component({
  selector: 'app-detalle-partido',
  imports: [RouterLink, DatePipe, MatIconModule, Cargando, Escudo, EstadoPartidoPipe],
  templateUrl: './detalle-partido.html',
  styleUrl: './detalle-partido.scss',
})
export class DetallePartido {
  private readonly partidosService = inject(PartidosService);

  id = input.required<string>();

  partido = signal<IPartidoDetalle | null>(null);
  error = signal<string | null>(null);

  // goles y tarjetas juntos en orden de minuto, separados por equipo
  eventos = computed(() => {
    const p = this.partido();
    if (!p) {
      return { local: [] as IEventoPartido[], visitante: [] as IEventoPartido[] };
    }
    const todos = [...p.goles, ...p.tarjetas].sort((a, b) => (a.minuto ?? 999) - (b.minuto ?? 999));
    return {
      local: todos.filter((e) => e.equipoId === p.equipoLocal.id),
      visitante: todos.filter((e) => e.equipoId === p.equipoVisitante.id),
    };
  });

  constructor() {
    effect(() => {
      const id = Number(this.id());
      untracked(() => this.cargar(id));
    });
  }

  private cargar(id: number): void {
    this.partido.set(null);
    this.error.set(null);
    this.partidosService.obtenerPartido(id).subscribe({
      next: (partido) => this.partido.set(partido),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }
}
