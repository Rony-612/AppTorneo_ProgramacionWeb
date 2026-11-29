import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IHorarioLibre, IJornadaConGrid, IJornadaGenerada } from '../models/IJornada';

@Injectable({ providedIn: 'root' })
export class JornadasService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/jornadas`;

  /** admin = true (panel): tambien borradores y jornadas de la fase final */
  obtenerJornadas(admin = false): Observable<IJornadaConGrid[]> {
    const params = admin ? new HttpParams().set('admin', 'true') : undefined;
    return this.http.get<IJornadaConGrid[]>(this.url, { params });
  }

  obtenerJornada(id: number): Observable<IJornadaConGrid> {
    return this.http.get<IJornadaConGrid>(`${this.url}/${id}`);
  }

  crearJornada(fechaReferencia: string | null): Observable<IJornadaConGrid> {
    return this.http.post<IJornadaConGrid>(this.url, { fechaReferencia });
  }

  generarJornada(semana: string | null): Observable<IJornadaGenerada> {
    return this.http.post<IJornadaGenerada>(`${this.url}/generar`, { semana });
  }

  actualizarJornada(id: number, fechaReferencia: string | null): Observable<IJornadaConGrid> {
    return this.http.put<IJornadaConGrid>(`${this.url}/${id}`, { fechaReferencia });
  }

  publicarJornada(id: number): Observable<IJornadaConGrid> {
    return this.http.post<IJornadaConGrid>(`${this.url}/${id}/publicar`, {});
  }

  eliminarJornada(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  obtenerHorariosLibres(id: number, excluirPartidoId?: number): Observable<IHorarioLibre[]> {
    const params = excluirPartidoId ? new HttpParams().set('excluirPartidoId', excluirPartidoId) : undefined;
    return this.http.get<IHorarioLibre[]>(`${this.url}/${id}/horarios-libres`, { params });
  }

  descargarPdf(id: number): Observable<Blob> {
    return this.http.get(`${this.url}/${id}/pdf`, { responseType: 'blob' });
  }
}
