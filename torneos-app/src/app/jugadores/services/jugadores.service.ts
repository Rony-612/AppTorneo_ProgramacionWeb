import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IDocumentosJugador, IJugador, IJugadorDetalle, IJugadorGuardar } from '../models/IJugador';

@Injectable({ providedIn: 'root' })
export class JugadoresService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/jugadores`;

  obtenerJugadores(equipoId?: number): Observable<IJugador[]> {
    const params = equipoId ? new HttpParams().set('equipoId', equipoId) : undefined;
    return this.http.get<IJugador[]>(this.url, { params });
  }

  obtenerJugador(id: number): Observable<IJugadorDetalle> {
    return this.http.get<IJugadorDetalle>(`${this.url}/${id}`);
  }

  crearJugador(jugador: IJugadorGuardar): Observable<IJugador> {
    return this.http.post<IJugador>(this.url, jugador);
  }

  actualizarJugador(id: number, jugador: IJugadorGuardar): Observable<IJugador> {
    return this.http.put<IJugador>(`${this.url}/${id}`, jugador);
  }

  actualizarDocumentos(id: number, documentos: IDocumentosJugador): Observable<IJugador> {
    return this.http.patch<IJugador>(`${this.url}/${id}/documentos`, documentos);
  }

  eliminarJugador(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
