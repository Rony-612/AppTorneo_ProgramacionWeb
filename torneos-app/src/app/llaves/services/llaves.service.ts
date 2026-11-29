import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IEstadoLlaves, ILlaves } from '../models/ILlaves';

@Injectable({ providedIn: 'root' })
export class LlavesService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/llaves`;

  /** Regresa null mientras no se hayan generado los cuartos (la API responde 204).
   *  admin = true (panel): incluye las rondas que siguen en borrador. */
  obtenerLlaves(admin = false): Observable<ILlaves | null> {
    const params = admin ? new HttpParams().set('admin', 'true') : undefined;
    return this.http
      .get<ILlaves>(this.url, { observe: 'response', params })
      .pipe(map((r) => (r.status === 204 ? null : r.body)));
  }

  obtenerEstado(): Observable<IEstadoLlaves> {
    return this.http.get<IEstadoLlaves>(`${this.url}/estado`);
  }

  generarCuartos(regenerar = false): Observable<ILlaves> {
    const url = `${this.url}/cuartos`;
    return regenerar ? this.http.put<ILlaves>(url, {}) : this.http.post<ILlaves>(url, {});
  }

  /** ganadores: { partidoId: equipoId } para los partidos que quedaron empatados */
  generarRonda(ronda: 'semifinales' | 'final', ganadores: Record<number, number>, regenerar = false): Observable<ILlaves> {
    const url = `${this.url}/${ronda}`;
    return regenerar ? this.http.put<ILlaves>(url, { ganadores }) : this.http.post<ILlaves>(url, { ganadores });
  }
}
