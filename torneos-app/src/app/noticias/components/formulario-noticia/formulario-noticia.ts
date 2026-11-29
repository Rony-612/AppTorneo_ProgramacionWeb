import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { INoticia } from '../../models/INoticia';
import { NoticiasService } from '../../services/noticias.service';

@Component({
  selector: 'app-formulario-noticia',
  imports: [ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ noticia ? 'Editar noticia' : 'Nueva noticia' }}</h2>
    <form [formGroup]="formulario" (ngSubmit)="guardar()">
      <mat-dialog-content>
        <mat-form-field appearance="outline" style="width: 100%">
          <mat-label>Título</mat-label>
          <input matInput formControlName="titulo" maxlength="200" cdkFocusInitial />
          @if (formulario.controls.titulo.hasError('required')) { <mat-error>El título es obligatorio.</mat-error> }
        </mat-form-field>
        <mat-form-field appearance="outline" style="width: 100%">
          <mat-label>Contenido</mat-label>
          <textarea matInput formControlName="contenido" rows="8"></textarea>
          @if (formulario.controls.contenido.hasError('required')) { <mat-error>Escribe el contenido.</mat-error> }
        </mat-form-field>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button matButton type="button" mat-dialog-close>Cancelar</button>
        <button matButton="filled" type="submit" [disabled]="guardando()">{{ noticia ? 'Guardar' : 'Publicar' }}</button>
      </mat-dialog-actions>
    </form>
  `,
})
export class FormularioNoticia {
  private readonly form = inject(FormBuilder);
  private readonly noticiasService = inject(NoticiasService);
  private readonly notificacion = inject(NotificacionService);
  private readonly dialogRef = inject(MatDialogRef<FormularioNoticia>);
  protected readonly noticia = inject<INoticia | null>(MAT_DIALOG_DATA);

  guardando = signal(false);
  formulario = this.form.nonNullable.group({
    titulo: [this.noticia?.titulo ?? '', [Validators.required, Validators.maxLength(200)]],
    contenido: [this.noticia?.contenido ?? '', Validators.required],
  });

  guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const datos = { titulo: this.formulario.value.titulo!.trim(), contenido: this.formulario.value.contenido!.trim() };
    this.guardando.set(true);
    const peticion = this.noticia
      ? this.noticiasService.actualizarNoticia(this.noticia.id, datos)
      : this.noticiasService.crearNoticia(datos);
    peticion.subscribe({
      next: (guardada) => {
        this.notificacion.exito(this.noticia ? 'Noticia actualizada.' : 'Noticia publicada.');
        this.dialogRef.close(guardada);
      },
      error: (err) => {
        this.notificacion.error(err);
        this.guardando.set(false);
      },
    });
  }
}
