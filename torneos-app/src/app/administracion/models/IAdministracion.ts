import { IEquipoResumen } from '../../equipos/models/IEquipo';
import { DiaJornada, IDiaGrid, IHoraGrid } from '../../jornadas/models/IJornada';
import { IPartidoAdmin } from '../../partidos/models/IPartido';

export interface IPagoCancha {
  id: number;
  equipo: IEquipoResumen;
  pago1: boolean;
  pago2: boolean;
  pago3: boolean;
  pago4: boolean;
  completados: number;
}

export type IPagoCanchaGuardar = Pick<IPagoCancha, 'pago1' | 'pago2' | 'pago3' | 'pago4'>;

export interface IResumenArbitrajes {
  totalCobros: number;
  pagados: number;
  partidos: IPartidoAdmin[];
}

export interface ISlot {
  dia: DiaJornada;
  hora: string;
}

export interface IDisponibilidadEquipo {
  equipo: { id: number; nombre: string };
  slots: ISlot[];
}

export interface IDisponibilidadSemana {
  semana: string;
  dias: IDiaGrid[];
  horas: IHoraGrid[];
  equipos: IDisponibilidadEquipo[];
}
