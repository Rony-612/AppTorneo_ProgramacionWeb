import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';

export interface IDatosConfirmacion {
  titulo: string;
  mensaje: string;
  textoAceptar?: string;
  peligroso?: boolean;
}

@Component({
  selector: 'app-confirmar-dialogo',
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ datos.titulo }}</h2>
    <mat-dialog-content>
      <p>{{ datos.mensaje }}</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button matButton [mat-dialog-close]="false">Cancelar</button>
      <button matButton="filled" [class.peligro]="datos.peligroso" [mat-dialog-close]="true" cdkFocusInitial>
        {{ datos.textoAceptar ?? 'Aceptar' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: `
    .peligro { --mat-button-filled-container-color: var(--mat-sys-error); --mat-button-filled-label-text-color: var(--mat-sys-on-error); }
  `,
})
export class ConfirmarDialogo {
  protected readonly datos = inject<IDatosConfirmacion>(MAT_DIALOG_DATA);
}
