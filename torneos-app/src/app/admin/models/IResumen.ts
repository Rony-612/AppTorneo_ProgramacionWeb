import { IJornada } from '../../jornadas/models/IJornada';

export interface IResumen {
  equipos: number;
  jugadores: number;
  partidosJugados: number;
  partidosPendientes: number;
  jornadas: IJornada[];
  jornadaBorrador: IJornada | null;
  faseRegular: { listo: boolean; jugados: number; esperados: number; problema: string | null };
  llavesGeneradas: boolean;
  arbitrajesPendientes: number;
  equiposConPagosCanchaIncompletos: number;
  avisosAbiertos: number;
}
