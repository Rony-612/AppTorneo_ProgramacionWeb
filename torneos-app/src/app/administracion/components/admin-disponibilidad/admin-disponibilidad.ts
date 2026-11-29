import { DatePipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { aIso, lunesDe, sumarDias } from '../../../shared/utils/fechas';
import { IDisponibilidadSemana, ISlot } from '../../models/IAdministracion';
import { AdministracionService } from '../../services/administracion.service';

/** Captura de los horarios en que puede jugar cada equipo, semana por semana. */
@Component({
  selector: 'app-admin-disponibilidad',
  imports: [DatePipe, MatButtonModule, MatIconModule, MatCheckboxModule, MatListModule, Cargando],
  templateUrl: './admin-disponibilidad.html',
  styleUrl: './admin-disponibilidad.scss',
})
export class AdminDisponibilidad implements OnInit {
  private readonly administracionService = inject(AdministracionService);
  private readonly notificacion = inject(NotificacionService);

  semana = signal(lunesDe(aIso(new Date())));
  datos = signal<IDisponibilidadSemana | null>(null);
  equipoId = signal<number | null>(null);
  seleccion = signal<Set<string>>(new Set()); // "dia|hora"
  error = signal<string | null>(null);
  guardando = signal(false);

  equipo = computed(() => this.datos()?.equipos.find((e) => e.equipo.id === this.equipoId()));

  ngOnInit(): void {
    this.cargar();
  }

  private cargar(): void {
    this.administracionService.obtenerDisponibilidad(this.semana()).subscribe({
      next: (datos) => {
        this.datos.set(datos);
        const id = this.equipoId() ?? datos.equipos[0]?.equipo.id ?? null;
        this.elegirEquipo(id);
      },
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }

  moverSemana(dias: number): void {
    this.semana.set(sumarDias(this.semana(), dias));
    this.cargar();
  }

  elegirEquipo(id: number | null): void {
    this.equipoId.set(id);
    const slots = this.datos()?.equipos.find((e) => e.equipo.id === id)?.slots ?? [];
    this.seleccion.set(new Set(slots.map((s) => `${s.dia}|${s.hora}`)));
  }

  alternar(dia: string, hora: string): void {
    this.seleccion.update((actual) => {
      const nuevo = new Set(actual);
      const clave = `${dia}|${hora}`;
      nuevo.has(clave) ? nuevo.delete(clave) : nuevo.add(clave);
      return nuevo;
    });
  }

  guardar(): void {
    const id = this.equipoId();
    if (!id) return;
    const slots = [...this.seleccion()].map((clave) => {
      const [dia, hora] = clave.split('|');
      return { dia, hora } as ISlot;
    });
    this.guardando.set(true);
    this.administracionService.guardarDisponibilidad(id, this.semana(), slots).subscribe({
      next: (fila) => {
        this.datos.update((d) => d && { ...d, equipos: d.equipos.map((e) => (e.equipo.id === id ? fila : e)) });
        this.notificacion.exito(`Disponibilidad de ${fila.equipo.nombre} guardada.`);
        this.guardando.set(false);
      },
      error: (err) => {
        this.notificacion.error(err);
        this.guardando.set(false);
      },
    });
  }
}
