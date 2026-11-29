import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { IAviso } from '../../models/IAviso';
import { AvisosService } from '../../services/avisos.service';

@Component({
  selector: 'app-formulario-aviso',
  imports: [ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ aviso ? 'Editar aviso' : 'Nuevo objeto perdido' }}</h2>
    <form [formGroup]="formulario" (ngSubmit)="guardar()">
      <mat-dialog-content>
        <div class="formulario">
          <mat-form-field appearance="outline" class="completo">
            <mat-label>¿Qué se encontró?</mat-label>
            <input matInput formControlName="titulo" maxlength="150" cdkFocusInitial />
            @if (formulario.controls.titulo.hasError('required')) { <mat-error>Escribe qué objeto es.</mat-error> }
          </mat-form-field>
          <mat-form-field appearance="outline" class="completo">
            <mat-label>Descripción</mat-label>
            <textarea matInput formControlName="descripcion" rows="3" maxlength="400"></textarea>
          </mat-form-field>
          <mat-form-field appearance="outline" class="completo">
            <mat-label>Dónde se encontró</mat-label>
            <input matInput formControlName="ubicacion" maxlength="100" />
          </mat-form-field>
        </div>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button matButton type="button" mat-dialog-close>Cancelar</button>
        <button matButton="filled" type="submit" [disabled]="guardando()">Guardar</button>
      </mat-dialog-actions>
    </form>
  `,
})
export class FormularioAviso {
  private readonly form = inject(FormBuilder);
  private readonly avisosService = inject(AvisosService);
  private readonly notificacion = inject(NotificacionService);
  private readonly dialogRef = inject(MatDialogRef<FormularioAviso>);
  protected readonly aviso = inject<IAviso | null>(MAT_DIALOG_DATA);

  guardando = signal(false);
  formulario = this.form.nonNullable.group({
    titulo: [this.aviso?.titulo ?? '', [Validators.required, Validators.maxLength(150)]],
    descripcion: [this.aviso?.descripcion ?? ''],
    ubicacion: [this.aviso?.ubicacion ?? ''],
  });

  guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const v = this.formulario.getRawValue();
    const datos = { titulo: v.titulo.trim(), descripcion: v.descripcion.trim() || null, ubicacion: v.ubicacion.trim() || null };
    this.guardando.set(true);
    const peticion = this.aviso ? this.avisosService.actualizarAviso(this.aviso.id, datos) : this.avisosService.crearAviso(datos);
    peticion.subscribe({
      next: (guardado) => {
        this.notificacion.exito('Aviso guardado.');
        this.dialogRef.close(guardado);
      },
      error: (err) => {
        this.notificacion.error(err);
        this.guardando.set(false);
      },
    });
  }
}
