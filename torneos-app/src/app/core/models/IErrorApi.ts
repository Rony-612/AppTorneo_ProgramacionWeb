// Formato de error que regresa la API: { mensaje, errores? }
export interface IErrorApi {
  mensaje: string;
  errores?: Record<string, string[]>;
}
