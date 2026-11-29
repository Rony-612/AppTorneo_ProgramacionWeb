import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IPartido } from '../../../partidos/models/IPartido';
import { EstadoPartidoPipe } from '../../pipes/estado-partido.pipe';
import { Escudo } from '../escudo/escudo';

/** Renglon de un partido: equipos, marcador o la hora si no se ha jugado. */
@Component({
  selector: 'app-partido-item',
  imports: [RouterLink, DatePipe, Escudo, EstadoPartidoPipe],
  templateUrl: './partido-item.html',
  styleUrl: './partido-item.scss',
})
export class PartidoItem {
  partido = input.required<IPartido>();
  mostrarFecha = input(true);
}
