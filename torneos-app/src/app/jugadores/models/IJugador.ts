import { IEquipoResumen } from '../../equipos/models/IEquipo';

export interface IJugador {
  id: number;
  nombre: string;
  fotoUrl: string | null;
  equipo?: IEquipoResumen;
  numeroPlayera: number | null;
  posicion: string | null;
  licenciatura: string | null;
  // solo con sesion de admin
  nua?: string | null;
  inscripcionPagada?: boolean;
  seguroPagado?: boolean;
}

export interface IEstadisticasJugador {
  goles: number;
  asistencias: number;
  amarillas: number;
  rojas: number;
  partidosJugados: number;
}

export interface IJugadorDetalle extends IJugador {
  estadisticas: IEstadisticasJugador;
}

export interface IJugadorGuardar {
  nombre: string;
  equipoId: number;
  numeroPlayera: number | null;
  posicion: string | null;
  nua: string | null;
  licenciatura: string | null;
}

export interface IDocumentosJugador {
  inscripcionPagada: boolean;
  seguroPagado: boolean;
}
