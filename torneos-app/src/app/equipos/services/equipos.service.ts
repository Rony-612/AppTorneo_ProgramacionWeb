import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IEquipo, IEquipoDetalle, IEquipoGuardar } from '../models/IEquipo';

@Injectable({ providedIn: 'root' })
export class EquiposService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/equipos`;

  obtenerEquipos(sinGrupo = false): Observable<IEquipo[]> {
    const params = sinGrupo ? new HttpParams().set('sinGrupo', 'true') : undefined;
    return this.http.get<IEquipo[]>(this.url, { params });
  }

  obtenerEquipo(id: number): Observable<IEquipoDetalle> {
    return this.http.get<IEquipoDetalle>(`${this.url}/${id}`);
  }

  crearEquipo(equipo: IEquipoGuardar): Observable<IEquipo> {
    return this.http.post<IEquipo>(this.url, equipo);
  }

  actualizarEquipo(id: number, equipo: IEquipoGuardar): Observable<IEquipo> {
    return this.http.put<IEquipo>(`${this.url}/${id}`, equipo);
  }

  eliminarEquipo(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
