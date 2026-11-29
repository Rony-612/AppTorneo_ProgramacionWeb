import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IArbitro, ICancha } from '../models/ICatalogo';

// Mismo controlador en la API para canchas y arbitros: /api/catalogos/{tipo}
@Injectable({ providedIn: 'root' })
export class CatalogosService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/catalogos`;

  obtenerCanchas(): Observable<ICancha[]> {
    return this.http.get<ICancha[]>(`${this.url}/canchas`);
  }

  obtenerArbitros(): Observable<IArbitro[]> {
    return this.http.get<IArbitro[]>(`${this.url}/arbitros`);
  }

  guardarCancha(cancha: Omit<ICancha, 'id'>, id?: number): Observable<ICancha> {
    return id
      ? this.http.put<ICancha>(`${this.url}/canchas/${id}`, cancha)
      : this.http.post<ICancha>(`${this.url}/canchas`, cancha);
  }

  guardarArbitro(arbitro: Omit<IArbitro, 'id'>, id?: number): Observable<IArbitro> {
    return id
      ? this.http.put<IArbitro>(`${this.url}/arbitros/${id}`, arbitro)
      : this.http.post<IArbitro>(`${this.url}/arbitros`, arbitro);
  }

  eliminarCancha(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/canchas/${id}`);
  }

  eliminarArbitro(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/arbitros/${id}`);
  }
}
