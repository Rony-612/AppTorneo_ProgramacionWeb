import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { mensajeDeError } from '../utils/mensaje-error';

@Injectable({ providedIn: 'root' })
export class NotificacionService {
  private readonly snackBar = inject(MatSnackBar);

  exito(mensaje: string): void {
    this.snackBar.open(mensaje, 'Cerrar', { duration: 3500, panelClass: 'snack-exito' });
  }

  error(error: unknown, mensajePorDefecto = 'Ocurrió un error, intenta de nuevo.'): void {
    this.snackBar.open(mensajeDeError(error, mensajePorDefecto), 'Cerrar', {
      duration: 6000,
      panelClass: 'snack-error',
    });
  }
}
