import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  IDisponibilidadEquipo, IDisponibilidadSemana, IPagoCancha, IPagoCanchaGuardar, IResumenArbitrajes, ISlot,
} from '../models/IAdministracion';

/** Pagos de cancha, arbitrajes y disponibilidad de los equipos. */
@Injectable({ providedIn: 'root' })
export class AdministracionService {
  private readonly http = inject(HttpClient);
  private readonly api = environment.apiUrl;

  obtenerPagosCancha(): Observable<IPagoCancha[]> {
    return this.http.get<IPagoCancha[]>(`${this.api}/pagos-cancha`);
  }

  actualizarPagosCancha(equipoId: number, pagos: IPagoCanchaGuardar): Observable<IPagoCancha> {
    return this.http.put<IPagoCancha>(`${this.api}/pagos-cancha/${equipoId}`, pagos);
  }

  obtenerArbitrajes(equipoId?: number): Observable<IResumenArbitrajes> {
    const params = equipoId ? new HttpParams().set('equipoId', equipoId) : undefined;
    return this.http.get<IResumenArbitrajes>(`${this.api}/arbitrajes`, { params });
  }

  obtenerDisponibilidad(semana: string): Observable<IDisponibilidadSemana> {
    return this.http.get<IDisponibilidadSemana>(`${this.api}/disponibilidad`, { params: new HttpParams().set('semana', semana) });
  }

  guardarDisponibilidad(equipoId: number, semana: string, slots: ISlot[]): Observable<IDisponibilidadEquipo> {
    return this.http.put<IDisponibilidadEquipo>(`${this.api}/disponibilidad/${equipoId}`, { semana, slots });
  }
}
