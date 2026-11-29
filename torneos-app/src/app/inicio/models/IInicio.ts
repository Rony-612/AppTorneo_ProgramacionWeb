import { IGoleador } from '../../estadisticas/models/IEstadistica';
import { IJornada } from '../../jornadas/models/IJornada';
import { INoticia } from '../../noticias/models/INoticia';
import { IPartido } from '../../partidos/models/IPartido';

export interface IInicio {
  torneo: string | null;
  jornadaActual: IJornada | null;
  proximos: IPartido[];
  ultimos: IPartido[];
  goleadores: IGoleador[];
  noticias: INoticia[];
}
