import { Pipe, PipeTransform } from '@angular/core';
import { EstadoPartido } from '../../partidos/models/IPartido';

const ETIQUETAS: Record<EstadoPartido, string> = {
  programado: 'Programado',
  jugado: 'Finalizado',
  suspendido: 'Suspendido',
  reprogramado: 'Reprogramado',
};

@Pipe({ name: 'estadoPartido' })
export class EstadoPartidoPipe implements PipeTransform {
  transform(estado: EstadoPartido): string {
    return ETIQUETAS[estado] ?? estado;
  }
}
