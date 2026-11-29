export interface INoticia {
  id: number;
  titulo: string;
  contenido: string;
  fechaPublicacion: string;
  autor: string | null;
}

export interface INoticiaGuardar {
  titulo: string;
  contenido: string;
}
