import { Component, inject, OnInit, signal } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatRadioModule } from '@angular/material/radio';
import { RouterLink } from '@angular/router';
import { ConfirmacionService } from '../../../core/services/confirmacion.service';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { IEstadoLlaves, IEstadoRonda, ILlaves } from '../../models/ILlaves';
import { LlavesService } from '../../services/llaves.service';
import { TarjetaLlave } from '../tarjeta-llave/tarjeta-llave';

@Component({
  selector: 'app-admin-llaves',
  imports: [RouterLink, FormsModule, MatCardModule, MatButtonModule, MatIconModule, MatProgressBarModule, MatRadioModule, Cargando, TarjetaLlave],
  templateUrl: './admin-llaves.html',
  styles: `
    .rondas { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; }
    .ronda-tarjetas { display: flex; flex-direction: column; gap: 10px; }
    .empate { padding: 8px 0; }
    .empate mat-radio-group { display: flex; flex-direction: column; }
    ul { margin: 4px 0 8px; padding-left: 20px; }
  `,
})
export class AdminLlaves implements OnInit {
  private readonly llavesService = inject(LlavesService);
  private readonly confirmacion = inject(ConfirmacionService);
  private readonly notificacion = inject(NotificacionService);

  estado = signal<IEstadoLlaves | null>(null);
  llaves = signal<ILlaves | null>(null);
  error = signal<string | null>(null);
  // ganador elegido en cada partido empatado: { partidoId: equipoId }
  ganadores: Record<number, number> = {};

  ngOnInit(): void {
    this.cargar();
  }

  private cargar(): void {
    forkJoin({ estado: this.llavesService.obtenerEstado(), llaves: this.llavesService.obtenerLlaves(true) }).subscribe({
      next: ({ estado, llaves }) => {
        this.estado.set(estado);
        this.llaves.set(llaves);
        this.ganadores = {};
        for (const ronda of estado.rondas) {
          for (const empate of ronda.empates) {
            if (empate.preseleccion) this.ganadores[empate.partido.id] = empate.preseleccion;
          }
        }
      },
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }

  private ejecutar(peticion: Observable<unknown>, mensaje: string): void {
    peticion.subscribe({
      next: () => {
        this.notificacion.exito(mensaje);
        this.cargar();
      },
      error: (err) => this.notificacion.error(err),
    });
  }

  generarCuartos(regenerar = false): void {
    const fase = this.estado()!.faseRegular;
    const aviso = fase.listo
      ? 'Se arman los cruces 1° vs 4° y 2° vs 3° con la tabla actual.'
      : `La fase de grupos no ha terminado (${fase.jugados} de ${fase.esperados} partidos). ¿Generar de todos modos con la tabla actual?`;
    this.confirmacion
      .confirmar({ titulo: regenerar ? 'Regenerar cuartos' : 'Generar cuartos de final', mensaje: aviso, textoAceptar: 'Generar' })
      .subscribe(() =>
        this.ejecutar(this.llavesService.generarCuartos(regenerar), 'Cuartos generados en borrador. Revisa la jornada y publícala.'),
      );
  }

  generarRonda(ronda: IEstadoRonda): void {
    const regenerar = !!ronda.jornada;
    const elegidos: Record<number, number> = {};
    for (const empate of ronda.empates) {
      if (this.ganadores[empate.partido.id]) elegidos[empate.partido.id] = this.ganadores[empate.partido.id];
    }
    this.ejecutar(
      this.llavesService.generarRonda(ronda.clave, elegidos, regenerar),
      `${ronda.nombre} ${regenerar ? 'regenerada(s)' : 'generada(s)'} en borrador.`,
    );
  }
}
