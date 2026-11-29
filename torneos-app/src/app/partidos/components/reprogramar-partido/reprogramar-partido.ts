import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { IHorarioLibre, IJornada } from '../../../jornadas/models/IJornada';
import { JornadasService } from '../../../jornadas/services/jornadas.service';
import { IPartido } from '../../models/IPartido';
import { PartidosService } from '../../services/partidos.service';

/** Mover un partido suspendido a un horario libre de cualquier jornada. */
@Component({
  selector: 'app-reprogramar-partido',
  imports: [FormsModule, MatDialogModule, MatFormFieldModule, MatSelectModule, MatChipsModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>Reprogramar partido</h2>
    <mat-dialog-content>
      <p>{{ partido.equipoLocal.nombre }} vs {{ partido.equipoVisitante.nombre }}</p>
      <mat-form-field appearance="outline" style="width: 100%">
        <mat-label>Jornada</mat-label>
        <mat-select [ngModel]="jornadaId()" (ngModelChange)="elegirJornada($event)">
          @for (j of jornadas(); track j.id) {
            <mat-option [value]="j.id">{{ j.fase }} · Jornada {{ j.numero }} ({{ j.estado }})</mat-option>
          }
        </mat-select>
      </mat-form-field>

      @if (jornadaId()) {
        <p class="texto-secundario">Horarios libres:</p>
        <mat-chip-listbox [ngModel]="horario()" (ngModelChange)="horario.set($event)" aria-label="Horarios libres">
          @for (h of horarios(); track h.dia + h.hora) {
            <mat-chip-option [value]="h">{{ h.etiqueta }} {{ h.fecha.slice(8) }} · {{ h.hora }}</mat-chip-option>
          } @empty {
            <p class="texto-secundario">Esa jornada ya no tiene horarios libres.</p>
          }
        </mat-chip-listbox>
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button matButton mat-dialog-close>Cancelar</button>
      <button matButton="filled" [disabled]="!horario() || guardando()" (click)="guardar()">Reprogramar</button>
    </mat-dialog-actions>
  `,
})
export class ReprogramarPartido implements OnInit {
  private readonly jornadasService = inject(JornadasService);
  private readonly partidosService = inject(PartidosService);
  private readonly notificacion = inject(NotificacionService);
  private readonly dialogRef = inject(MatDialogRef<ReprogramarPartido>);
  protected readonly partido = inject<IPartido>(MAT_DIALOG_DATA);

  jornadas = signal<IJornada[]>([]);
  jornadaId = signal<number | null>(null);
  horarios = signal<IHorarioLibre[]>([]);
  horario = signal<IHorarioLibre | null>(null);
  guardando = signal(false);

  ngOnInit(): void {
    this.jornadasService.obtenerJornadas(true).subscribe((jornadas) => this.jornadas.set(jornadas));
  }

  elegirJornada(id: number): void {
    this.jornadaId.set(id);
    this.horario.set(null);
    this.jornadasService.obtenerHorariosLibres(id, this.partido.id).subscribe((h) => this.horarios.set(h));
  }

  guardar(): void {
    const horario = this.horario();
    if (!horario || !this.jornadaId()) return;
    this.guardando.set(true);
    this.partidosService.reprogramarPartido(this.partido.id, this.jornadaId()!, horario.dia, horario.hora).subscribe({
      next: (actualizado) => {
        this.notificacion.exito('Partido reprogramado.');
        this.dialogRef.close(actualizado);
      },
      error: (err) => {
        this.notificacion.error(err);
        this.guardando.set(false);
      },
    });
  }
}
