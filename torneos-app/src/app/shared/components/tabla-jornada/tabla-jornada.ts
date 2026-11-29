import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IGridJornada } from '../../../jornadas/models/IJornada';
import { IPartido } from '../../../partidos/models/IPartido';
import { EstadoPartidoPipe } from '../../pipes/estado-partido.pipe';

/**
 * Tabla-calendario de una jornada (dias x horas), el mismo formato que usa la
 * DCEA. En el sitio publico cada partido lleva a su detalle; en el admin se
 * usa el evento (seleccionar) para editarlo.
 */
@Component({
  selector: 'app-tabla-jornada',
  imports: [DatePipe, NgTemplateOutlet, RouterLink, EstadoPartidoPipe],
  templateUrl: './tabla-jornada.html',
  styleUrl: './tabla-jornada.scss',
})
export class TablaJornada {
  grid = input.required<IGridJornada>();
  modoAdmin = input(false);
  seleccionar = output<IPartido>();

  // indice "dia|hora" -> partido para pintar la tabla sin buscar en cada celda
  private readonly celdas = computed(() => {
    const mapa = new Map<string, IPartido>();
    for (const celda of this.grid().celdas) {
      mapa.set(`${celda.dia}|${celda.hora}`, celda.partido);
    }
    return mapa;
  });

  partidoEn(dia: string, hora: string): IPartido | undefined {
    return this.celdas().get(`${dia}|${hora}`);
  }
}
