import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { IGrupo } from '../../../grupos/models/IGrupo';
import { IEquipo, IEquipoGuardar } from '../../models/IEquipo';
import { EquiposService } from '../../services/equipos.service';

export interface IDatosFormularioEquipo {
  equipo?: IEquipo;
  grupos: IGrupo[];
}

/** Crear y editar equipo en el mismo dialogo, si llega un equipo es edicion. */
@Component({
  selector: 'app-formulario-equipo',
  imports: [ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './formulario-equipo.html',
})
export class FormularioEquipo {
  private readonly form = inject(FormBuilder);
  private readonly equiposService = inject(EquiposService);
  private readonly notificacion = inject(NotificacionService);
  private readonly dialogRef = inject(MatDialogRef<FormularioEquipo>);
  protected readonly datos = inject<IDatosFormularioEquipo>(MAT_DIALOG_DATA);

  guardando = signal(false);

  formulario = this.form.group({
    nombre: [this.datos.equipo?.nombre ?? '', [Validators.required, Validators.maxLength(120)]],
    capitan: [this.datos.equipo?.capitan ?? '', Validators.maxLength(120)],
    correoContacto: [this.datos.equipo?.correoContacto ?? '', [Validators.email, Validators.maxLength(150)]],
    escudoUrl: [this.datos.equipo?.escudoUrl ?? '', Validators.maxLength(300)],
    grupoId: [this.datos.equipo?.grupoId ?? null as number | null],
  });

  guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const valores = this.formulario.getRawValue();
    const equipo: IEquipoGuardar = {
      nombre: (valores.nombre ?? '').trim(),
      capitan: valores.capitan?.trim() || null,
      correoContacto: valores.correoContacto?.trim() || null,
      escudoUrl: valores.escudoUrl?.trim() || null,
      grupoId: valores.grupoId ?? null,
    };

    this.guardando.set(true);
    const peticion = this.datos.equipo
      ? this.equiposService.actualizarEquipo(this.datos.equipo.id, equipo)
      : this.equiposService.crearEquipo(equipo);

    peticion.subscribe({
      next: (guardado) => {
        this.notificacion.exito(this.datos.equipo ? 'Equipo actualizado.' : 'Equipo registrado.');
        this.dialogRef.close(guardado);
      },
      error: (err) => {
        this.notificacion.error(err);
        this.guardando.set(false);
      },
    });
  }
}
