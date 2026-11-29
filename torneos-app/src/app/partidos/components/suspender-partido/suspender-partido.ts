import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-suspender-partido',
  imports: [FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>Suspender partido</h2>
    <mat-dialog-content>
      <p>{{ partido }} pasa a la lista de pendientes para reprogramarlo después.</p>
      <mat-form-field appearance="outline" style="width: 100%">
        <mat-label>Motivo (opcional)</mat-label>
        <input matInput [ngModel]="nota()" (ngModelChange)="nota.set($event)" maxlength="300" placeholder="Lluvia, falta de árbitro..." />
      </mat-form-field>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button matButton mat-dialog-close>Cancelar</button>
      <button matButton="filled" (click)="dialogRef.close({ nota: nota().trim() || null })">Suspender</button>
    </mat-dialog-actions>
  `,
})
export class SuspenderPartido {
  protected readonly partido = inject<string>(MAT_DIALOG_DATA);
  protected readonly dialogRef = inject(MatDialogRef<SuspenderPartido, { nota: string | null }>);
  nota = signal('');
}
