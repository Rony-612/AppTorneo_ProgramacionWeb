import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { TablaJornada } from '../../../shared/components/tabla-jornada/tabla-jornada';
import { IJornadaConGrid } from '../../models/IJornada';
import { JornadasService } from '../../services/jornadas.service';

@Component({
  selector: 'app-calendario',
  imports: [DatePipe, Cargando, TablaJornada],
  templateUrl: './calendario.html',
})
export class Calendario implements OnInit {
  private readonly jornadasService = inject(JornadasService);

  jornadas = signal<IJornadaConGrid[] | null>(null);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.jornadasService.obtenerJornadas().subscribe({
      // la mas reciente primero
      next: (jornadas) => this.jornadas.set([...jornadas].reverse()),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }

  ultimoDia(jornada: IJornadaConGrid): string | undefined {
    return jornada.grid.dias.at(-1)?.fecha;
  }
}
