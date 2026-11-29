import { IEquipoResumen } from '../../equipos/models/IEquipo';
import { IJornada } from '../../jornadas/models/IJornada';
import { IPartido } from '../../partidos/models/IPartido';

export interface ITarjetaLlave {
  num: number;
  titulo: string;
  lado: 'izq' | 'der' | 'centro';
  partido: IPartido;
  etiquetaLocal: string | null;
  etiquetaVisitante: string | null;
  ganador: IEquipoResumen | null;
  empate: boolean;
}

export interface ILlaves {
  jornadaCuartos: IJornada | null;
  jornadaSemis: IJornada | null;
  jornadaFinal: IJornada | null;
  cuartos: ITarjetaLlave[];
  semis: ITarjetaLlave[];
  final: ITarjetaLlave | null;
  campeon: IEquipoResumen | null;
}

export interface IEstadoRonda {
  clave: 'semifinales' | 'final';
  nombre: string;
  jornada: IJornada | null;
  puede: boolean;
  motivo: string | null;
  faltan: IPartido[];
  empates: { partido: IPartido; preseleccion: number | null }[];
  siguienteExiste: boolean;
}

export interface IEstadoLlaves {
  faseRegular: {
    listo: boolean;
    problema: string | null;
    jugados: number;
    esperados: number;
    faltantes: number;
    pendientes: IPartido[];
  };
  llavesGeneradas: boolean;
  rondas: IEstadoRonda[];
}
