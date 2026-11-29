import { IEquipoResumen } from '../../equipos/models/IEquipo';

export type EstadoPartido = 'programado' | 'jugado' | 'suspendido' | 'reprogramado';
export type TipoEvento = 'gol' | 'asistencia' | 'tarjeta_amarilla' | 'tarjeta_roja';

export interface IPartido {
  id: number;
  jornadaId: number;
  jornada: number;
  fecha: string; // AAAA-MM-DD
  hora: string; // HH:mm
  estado: EstadoPartido;
  equipoLocal: IEquipoResumen;
  equipoVisitante: IEquipoResumen;
  resultadoLocal: number | null;
  resultadoVisitante: number | null;
  cancha: string | null;
  nota: string | null;
}

export interface IEventoPartido {
  id: number;
  tipoEvento: TipoEvento;
  minuto: number | null;
  jugadorId: number;
  jugador: string;
  equipoId: number;
}

export interface IPartidoDetalle extends IPartido {
  arbitro: string | null;
  goles: IEventoPartido[];
  tarjetas: IEventoPartido[];
}

export interface IPartidoAdmin extends IPartidoDetalle {
  jornadaEstado: 'borrador' | 'publicada';
  fase: string;
  canchaId: number | null;
  arbitroId: number | null;
  costoArbitraje: number | null;
  arbitrajePagadoLocal: boolean;
  arbitrajePagadoVisitante: boolean;
  asistenciasGol: IEventoPartido[];
  jugadoresPresentes: number;
}

export interface IPartidoGuardar {
  jornadaId: number;
  equipoLocalId: number;
  equipoVisitanteId: number;
  fecha: string;
  hora: string;
  canchaId: number | null;
  arbitroId: number | null;
  nota: string | null;
}

export interface IEventoGuardar {
  jugadorId: number;
  tipoEvento: TipoEvento;
  minuto: number | null;
  cantidad: number;
}

export interface IJugadorPaseLista {
  id: number;
  nombre: string;
  numeroPlayera: number | null;
  asistio: boolean;
}

export interface IPaseDeLista {
  local: { equipo: IEquipoResumen; jugadores: IJugadorPaseLista[] };
  visitante: { equipo: IEquipoResumen; jugadores: IJugadorPaseLista[] };
}

export interface IArbitrajeGuardar {
  arbitrajePagadoLocal: boolean;
  arbitrajePagadoVisitante: boolean;
  costoArbitraje: number | null;
}

export interface IFiltroPartidos {
  estado?: EstadoPartido;
  jornadaId?: number;
  equipoId?: number;
  limite?: number;
}
