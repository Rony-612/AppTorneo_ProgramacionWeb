import { DatePipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { IJornadaConGrid } from '../../models/IJornada';
import { JornadasService } from '../../services/jornadas.service';
import { GenerarJornada } from '../generar-jornada/generar-jornada';

@Component({
  selector: 'app-admin-jornadas',
  imports: [RouterLink, DatePipe, MatButtonModule, MatIconModule, Cargando],
  templateUrl: './admin-jornadas.html',
})
export class AdminJornadas implements OnInit {
  private readonly jornadasService = inject(JornadasService);
  private readonly dialog = inject(MatDialog);
  private readonly notificacion = inject(NotificacionService);
  private readonly router = inject(Router);

  jornadas = signal<IJornadaConGrid[] | null>(null);
  error = signal<string | null>(null);

  // separadas por fase: grupos, cuartos, semifinales, final
  porFase = computed(() => {
    const fases = new Map<string, IJornadaConGrid[]>();
    for (const j of this.jornadas() ?? []) {
      fases.set(j.fase, [...(fases.get(j.fase) ?? []), j]);
    }
    return [...fases.entries()];
  });

  hayBorrador = computed(() => (this.jornadas() ?? []).some((j) => j.estado === 'borrador' && j.tipoFase === 'grupos'));

  ngOnInit(): void {
    this.jornadasService.obtenerJornadas(true).subscribe({
      next: (jornadas) => this.jornadas.set(jornadas),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }

  generar(): void {
    this.dialog
      .open(GenerarJornada, { data: { modo: 'generar' }, width: '480px' })
      .afterClosed()
      .subscribe((semana?: string) => {
        if (!semana) return;
        this.jornadasService.generarJornada(semana).subscribe({
          next: (jornada) => {
            const mensaje = jornada.usandoPendientes
              ? `Jornada ${jornada.numero} armada con ${jornada.partidosAgregados} partidos pendientes.`
              : `Jornada ${jornada.numero}: se agregaron ${jornada.partidosAgregados} partidos. Revísala antes de publicar.`;
            this.notificacion.exito(mensaje);
            this.router.navigate(['/admin/jornadas', jornada.id]);
          },
          error: (err) => this.notificacion.error(err),
        });
      });
  }

  crearVacia(): void {
    this.dialog
      .open(GenerarJornada, { data: { modo: 'vacia' }, width: '480px' })
      .afterClosed()
      .subscribe((semana?: string) => {
        if (!semana) return;
        this.jornadasService.crearJornada(semana).subscribe({
          next: (jornada) => this.router.navigate(['/admin/jornadas', jornada.id]),
          error: (err) => this.notificacion.error(err),
        });
      });
  }
}
