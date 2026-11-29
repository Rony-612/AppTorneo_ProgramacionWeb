import { HttpErrorResponse } from '@angular/common/http';
import { IErrorApi } from '../models/IErrorApi';

/** Saca el mensaje que manda la API; si es error de validacion junta los de cada campo. */
export function mensajeDeError(error: unknown, mensajePorDefecto = 'Ocurrió un error.'): string {
  if (!(error instanceof HttpErrorResponse)) {
    return mensajePorDefecto;
  }
  if (error.status === 0) {
    return 'No hay conexión con el servidor.';
  }
  const cuerpo = error.error as IErrorApi | null;
  if (cuerpo?.errores) {
    return Object.values(cuerpo.errores).flat().join(' ');
  }
  return cuerpo?.mensaje ?? mensajePorDefecto;
}
