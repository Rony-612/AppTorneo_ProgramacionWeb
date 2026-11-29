import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IAviso, IAvisoGuardar } from '../models/IAviso';

@Injectable({ providedIn: 'root' })
export class AvisosService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/avisos`;

  /** admin = true (panel): tambien los ya entregados */
  obtenerAvisos(admin = false): Observable<IAviso[]> {
    const params = admin ? new HttpParams().set('admin', 'true') : undefined;
    return this.http.get<IAviso[]>(this.url, { params });
  }

  crearAviso(aviso: IAvisoGuardar): Observable<IAviso> {
    return this.http.post<IAviso>(this.url, aviso);
  }

  actualizarAviso(id: number, aviso: IAvisoGuardar): Observable<IAviso> {
    return this.http.put<IAviso>(`${this.url}/${id}`, aviso);
  }

  resolverAviso(id: number): Observable<IAviso> {
    return this.http.patch<IAviso>(`${this.url}/${id}/resolver`, {});
  }

  eliminarAviso(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
