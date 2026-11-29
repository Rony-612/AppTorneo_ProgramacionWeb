import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { Escudo } from '../../../shared/components/escudo/escudo';
import { ITablaGrupo } from '../../models/IGrupo';
import { GruposService } from '../../services/grupos.service';

@Component({
  selector: 'app-tabla-posiciones',
  imports: [RouterLink, Cargando, Escudo],
  templateUrl: './tabla-posiciones.html',
  styleUrl: './tabla-posiciones.scss',
})
export class TablaPosiciones implements OnInit {
  private readonly gruposService = inject(GruposService);

  // los primeros 4 de cada grupo pasan a cuartos de final
  readonly clasifican = 4;

  tablas = signal<ITablaGrupo[] | null>(null);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.gruposService.obtenerTablasPosiciones().subscribe({
      next: (tablas) => this.tablas.set(tablas),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }
}
