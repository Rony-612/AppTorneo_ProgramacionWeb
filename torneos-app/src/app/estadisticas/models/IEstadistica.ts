export interface IJugadorEstadistica {
  id: number;
  nombre: string;
}

export interface IEquipoEstadistica {
  id: number;
  nombre: string;
}

export interface IGoleador {
  jugador: IJugadorEstadistica;
  equipo: IEquipoEstadistica | null;
  goles: number;
}

export interface IDisciplina {
  jugador: IJugadorEstadistica;
  equipo: IEquipoEstadistica | null;
  amarillas: number;
  rojas: number;
}
