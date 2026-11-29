import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { aIso } from '../../../shared/utils/fechas';

export interface IDatosGenerarJornada {
  modo: 'generar' | 'vacia';
}

/** Pide la semana para generar automaticamente o crear una jornada vacia. */
@Component({
  selector: 'app-generar-jornada',
  imports: [FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ datos.modo === 'generar' ? 'Generar jornada' : 'Nueva jornada vacía' }}</h2>
    <mat-dialog-content>
      @if (datos.modo === 'generar') {
        <p>
          Se arman los enfrentamientos que faltan en cada grupo y se acomodan en los horarios de esa semana,
          primero donde los dos equipos tienen disponibilidad. Si ya hay una jornada en borrador se le agregan ahí.
        </p>
      } @else {
        <p>Se crea la siguiente jornada en borrador para que agregues los partidos a mano.</p>
      }
      <mat-form-field appearance="outline" style="width: 100%">
        <mat-label>Cualquier día de la semana</mat-label>
        <input matInput type="date" [ngModel]="semana()" (ngModelChange)="semana.set($event)" required />
      </mat-form-field>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button matButton mat-dialog-close>Cancelar</button>
      <button matButton="filled" [disabled]="!semana()" (click)="dialogRef.close(semana())">
        {{ datos.modo === 'generar' ? 'Generar' : 'Crear' }}
      </button>
    </mat-dialog-actions>
  `,
})
export class GenerarJornada {
  protected readonly datos = inject<IDatosGenerarJornada>(MAT_DIALOG_DATA);
  protected readonly dialogRef = inject(MatDialogRef<GenerarJornada, string>);
  semana = signal(aIso(new Date()));
}
