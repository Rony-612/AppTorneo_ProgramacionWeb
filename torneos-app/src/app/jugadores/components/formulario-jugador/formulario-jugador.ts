import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { IEquipo } from '../../../equipos/models/IEquipo';
import { IJugador, IJugadorGuardar } from '../../models/IJugador';
import { JugadoresService } from '../../services/jugadores.service';

export interface IDatosFormularioJugador {
  jugador?: IJugador;
  equipoId: number;
  equipos: IEquipo[];
}

@Component({
  selector: 'app-formulario-jugador',
  imports: [ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './formulario-jugador.html',
})
export class FormularioJugador {
  private readonly form = inject(FormBuilder);
  private readonly jugadoresService = inject(JugadoresService);
  private readonly notificacion = inject(NotificacionService);
  private readonly dialogRef = inject(MatDialogRef<FormularioJugador>);
  protected readonly datos = inject<IDatosFormularioJugador>(MAT_DIALOG_DATA);

  guardando = signal(false);

  formulario = this.form.group({
    nombre: [this.datos.jugador?.nombre ?? '', [Validators.required, Validators.maxLength(120)]],
    equipoId: [this.datos.jugador?.equipo?.id ?? this.datos.equipoId, Validators.required],
    numeroPlayera: [this.datos.jugador?.numeroPlayera ?? null as number | null, [Validators.min(0), Validators.max(99)]],
    posicion: [this.datos.jugador?.posicion ?? '', Validators.maxLength(50)],
    nua: [this.datos.jugador?.nua ?? '', Validators.maxLength(20)],
    licenciatura: [this.datos.jugador?.licenciatura ?? '', Validators.maxLength(80)],
  });

  guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const v = this.formulario.getRawValue();
    const jugador: IJugadorGuardar = {
      nombre: (v.nombre ?? '').trim(),
      equipoId: Number(v.equipoId),
      numeroPlayera: v.numeroPlayera === null || (v.numeroPlayera as unknown) === '' ? null : Number(v.numeroPlayera),
      posicion: v.posicion?.trim() || null,
      nua: v.nua?.trim() || null,
      licenciatura: v.licenciatura?.trim() || null,
    };

    this.guardando.set(true);
    const peticion = this.datos.jugador
      ? this.jugadoresService.actualizarJugador(this.datos.jugador.id, jugador)
      : this.jugadoresService.crearJugador(jugador);

    peticion.subscribe({
      next: (guardado) => {
        this.notificacion.exito(this.datos.jugador ? 'Jugador actualizado.' : 'Jugador agregado.');
        this.dialogRef.close(guardado);
      },
      error: (err) => {
        this.notificacion.error(err);
        this.guardando.set(false);
      },
    });
  }
}
