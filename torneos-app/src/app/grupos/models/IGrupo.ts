import { IEquipoResumen } from '../../equipos/models/IEquipo';

export interface IGrupo {
  id: number;
  nombre: string;
  equipos: IEquipoResumen[];
}

export interface IFilaPosicion {
  equipo: IEquipoResumen;
  pj: number;
  pg: number;
  pe: number;
  pp: number;
  gf: number;
  gc: number;
  dg: number;
  pts: number;
}

export interface ITablaGrupo {
  grupoId: number;
  grupo: string;
  posiciones: IFilaPosicion[];
}
