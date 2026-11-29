import { IPartido } from '../../partidos/models/IPartido';

export type DiaJornada = 'martes' | 'miercoles' | 'jueves';

export interface IJornada {
  id: number;
  numero: number;
  estado: 'borrador' | 'publicada';
  fase: string;
  tipoFase: string;
  fechaReferencia: string | null;
  fechaPublicacion: string | null;
  totalPartidos: number;
}

export interface IDiaGrid {
  dia: DiaJornada;
  etiqueta: string;
  fecha: string;
}

export interface IHoraGrid {
  inicio: string;
  fin: string;
}

export interface ICeldaGrid {
  dia: DiaJornada;
  hora: string;
  partido: IPartido;
}

// Tabla-calendario de la jornada: dias (columnas) x horas (filas)
export interface IGridJornada {
  dias: IDiaGrid[];
  horas: IHoraGrid[];
  celdas: ICeldaGrid[];
  otros: IPartido[];
}

export interface IJornadaConGrid extends IJornada {
  grid: IGridJornada;
}

export interface IJornadaGenerada extends IJornadaConGrid {
  partidosAgregados: number;
  usandoPendientes: boolean;
}

export interface IHorarioLibre {
  dia: DiaJornada;
  etiqueta: string;
  fecha: string;
  hora: string;
}
