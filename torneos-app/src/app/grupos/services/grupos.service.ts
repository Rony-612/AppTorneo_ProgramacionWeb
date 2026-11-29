import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IGrupo, ITablaGrupo } from '../models/IGrupo';

@Injectable({ providedIn: 'root' })
export class GruposService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/grupos`;

  obtenerGrupos(): Observable<IGrupo[]> {
    return this.http.get<IGrupo[]>(this.url);
  }

  obtenerTablasPosiciones(): Observable<ITablaGrupo[]> {
    return this.http.get<ITablaGrupo[]>(`${this.url}/posiciones`);
  }

  agregarEquipo(grupoId: number, equipoId: number): Observable<IGrupo> {
    return this.http.post<IGrupo>(`${this.url}/${grupoId}/equipos`, { equipoId });
  }

  quitarEquipo(grupoId: number, equipoId: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${grupoId}/equipos/${equipoId}`);
  }
}
