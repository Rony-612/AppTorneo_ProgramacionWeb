export interface IAviso {
  id: number;
  titulo: string;
  descripcion: string | null;
  ubicacion: string | null;
  fechaReporte: string;
  resuelto: boolean;
}

export interface IAvisoGuardar {
  titulo: string;
  descripcion: string | null;
  ubicacion: string | null;
}
