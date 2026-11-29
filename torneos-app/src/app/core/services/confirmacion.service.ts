import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { filter, Observable } from 'rxjs';
import { ConfirmarDialogo, IDatosConfirmacion } from '../../shared/components/confirmar-dialogo/confirmar-dialogo';

@Injectable({ providedIn: 'root' })
export class ConfirmacionService {
  private readonly dialog = inject(MatDialog);

  /** Emite solo si el usuario acepta, asi el subscribe queda como "si confirma, haz esto". */
  confirmar(datos: IDatosConfirmacion): Observable<boolean> {
    return this.dialog
      .open(ConfirmarDialogo, { data: datos, width: '420px' })
      .afterClosed()
      .pipe(filter((respuesta): respuesta is boolean => respuesta === true));
  }
}
