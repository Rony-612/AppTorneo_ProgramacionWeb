import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  IArbitrajeGuardar, IEventoGuardar, IEventoPartido, IFiltroPartidos, IPaseDeLista,
  IPartido, IPartidoAdmin, IPartidoDetalle, IPartidoGuardar,
} from '../models/IPartido';

@Injectable({ providedIn: 'root' })
export class PartidosService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/partidos`;

  obtenerPartidos(filtro: IFiltroPartidos = {}, admin = false): Observable<IPartido[]> {
    let params = admin ? new HttpParams().set('admin', 'true') : new HttpParams();
    for (const [clave, valor] of Object.entries(filtro)) {
      if (valor !== undefined && valor !== null) {
        params = params.set(clave, valor);
      }
    }
    return this.http.get<IPartido[]>(this.url, { params });
  }

  obtenerPartidosAdmin(filtro: IFiltroPartidos = {}): Observable<IPartidoAdmin[]> {
    return this.obtenerPartidos(filtro, true) as Observable<IPartidoAdmin[]>;
  }

  obtenerPartido(id: number): Observable<IPartidoDetalle> {
    return this.http.get<IPartidoDetalle>(`${this.url}/${id}`);
  }

  obtenerPartidoAdmin(id: number): Observable<IPartidoAdmin> {
    return this.http.get<IPartidoAdmin>(`${this.url}/${id}`);
  }

  crearPartido(partido: IPartidoGuardar): Observable<IPartidoAdmin> {
    return this.http.post<IPartidoAdmin>(this.url, partido);
  }

  actualizarPartido(id: number, partido: IPartidoGuardar): Observable<IPartidoAdmin> {
    return this.http.put<IPartidoAdmin>(`${this.url}/${id}`, partido);
  }

  eliminarPartido(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  registrarResultado(id: number, resultadoLocal: number, resultadoVisitante: number): Observable<IPartidoAdmin> {
    return this.http.put<IPartidoAdmin>(`${this.url}/${id}/resultado`, { resultadoLocal, resultadoVisitante });
  }

  suspenderPartido(id: number, nota: string | null): Observable<IPartidoAdmin> {
    return this.http.post<IPartidoAdmin>(`${this.url}/${id}/suspender`, { nota });
  }

  reprogramarPartido(id: number, jornadaId: number, dia: string, hora: string): Observable<IPartidoAdmin> {
    return this.http.post<IPartidoAdmin>(`${this.url}/${id}/reprogramar`, { jornadaId, dia, hora });
  }

  actualizarArbitraje(id: number, datos: IArbitrajeGuardar): Observable<IPartidoAdmin> {
    return this.http.patch<IPartidoAdmin>(`${this.url}/${id}/arbitraje`, datos);
  }

  obtenerEventos(id: number): Observable<IEventoPartido[]> {
    return this.http.get<IEventoPartido[]>(`${this.url}/${id}/eventos`);
  }

  agregarEvento(id: number, evento: IEventoGuardar): Observable<IEventoPartido[]> {
    return this.http.post<IEventoPartido[]>(`${this.url}/${id}/eventos`, evento);
  }

  eliminarEvento(id: number, eventoId: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}/eventos/${eventoId}`);
  }

  obtenerPaseDeLista(id: number): Observable<IPaseDeLista> {
    return this.http.get<IPaseDeLista>(`${this.url}/${id}/pase-de-lista`);
  }

  guardarPaseDeLista(id: number, jugadorIds: number[]): Observable<IPaseDeLista> {
    return this.http.put<IPaseDeLista>(`${this.url}/${id}/pase-de-lista`, { jugadorIds });
  }
}
