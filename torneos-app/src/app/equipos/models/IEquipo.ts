import { IJugador } from '../../jugadores/models/IJugador';
import { IPartido } from '../../partidos/models/IPartido';

export interface IEquipoResumen {
  id: number;
  nombre: string;
  escudoUrl: string | null;
}

export interface IEquipo extends IEquipoResumen {
  capitan: string | null;
  correoContacto?: string | null; // solo llega con sesion de admin
  grupoId: number | null;
  grupo: string | null;
  totalJugadores: number;
}

export interface IEquipoDetalle extends IEquipo {
  jugadores: IJugador[];
  proximos: IPartido[];
  jugados: IPartido[];
}

export interface IEquipoGuardar {
  nombre: string;
  escudoUrl: string | null;
  capitan: string | null;
  correoContacto: string | null;
  grupoId: number | null;
}
