import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { ILlaves } from '../../models/ILlaves';
import { LlavesService } from '../../services/llaves.service';
import { TarjetaLlave } from '../tarjeta-llave/tarjeta-llave';

@Component({
  selector: 'app-cuadro-llaves',
  imports: [RouterLink, MatIconModule, Cargando, TarjetaLlave],
  templateUrl: './cuadro-llaves.html',
  styleUrl: './cuadro-llaves.scss',
})
export class CuadroLlaves implements OnInit {
  private readonly llavesService = inject(LlavesService);

  llaves = signal<ILlaves | null>(null);
  cargando = signal(true);
  error = signal<string | null>(null);

  // la llave se pinta en dos mitades que se juntan en la final
  cuartosIzq = computed(() => this.llaves()?.cuartos.filter((t) => t.lado === 'izq') ?? []);
  cuartosDer = computed(() => this.llaves()?.cuartos.filter((t) => t.lado === 'der') ?? []);
  semiIzq = computed(() => this.llaves()?.semis.find((t) => t.lado === 'izq'));
  semiDer = computed(() => this.llaves()?.semis.find((t) => t.lado === 'der'));

  ngOnInit(): void {
    this.llavesService.obtenerLlaves().subscribe({
      next: (llaves) => {
        this.llaves.set(llaves);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(mensajeDeError(err));
        this.cargando.set(false);
      },
    });
  }
}
