import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { Escudo } from '../../../shared/components/escudo/escudo';
import { IEquipo } from '../../models/IEquipo';
import { EquiposService } from '../../services/equipos.service';

@Component({
  selector: 'app-lista-equipos',
  imports: [RouterLink, MatCardModule, MatIconModule, Cargando, Escudo],
  templateUrl: './lista-equipos.html',
  styleUrl: './lista-equipos.scss',
})
export class ListaEquipos implements OnInit {
  private readonly equiposService = inject(EquiposService);

  equipos = signal<IEquipo[] | null>(null);
  error = signal<string | null>(null);

  // agrupados por grupo para mostrarlos en secciones (A, B, sin grupo)
  porGrupo = computed(() => {
    const grupos = new Map<string, IEquipo[]>();
    for (const equipo of this.equipos() ?? []) {
      const clave = equipo.grupo ? `Grupo ${equipo.grupo}` : 'Sin grupo';
      grupos.set(clave, [...(grupos.get(clave) ?? []), equipo]);
    }
    return [...grupos.entries()].sort(([a], [b]) => a.localeCompare(b));
  });

  ngOnInit(): void {
    this.equiposService.obtenerEquipos().subscribe({
      next: (equipos) => this.equipos.set(equipos),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }
}
