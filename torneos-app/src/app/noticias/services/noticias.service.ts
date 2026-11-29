import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { INoticia, INoticiaGuardar } from '../models/INoticia';

@Injectable({ providedIn: 'root' })
export class NoticiasService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/noticias`;

  obtenerNoticias(limite?: number): Observable<INoticia[]> {
    const params = limite ? new HttpParams().set('limite', limite) : undefined;
    return this.http.get<INoticia[]>(this.url, { params });
  }

  obtenerNoticia(id: number): Observable<INoticia> {
    return this.http.get<INoticia>(`${this.url}/${id}`);
  }

  crearNoticia(noticia: INoticiaGuardar): Observable<INoticia> {
    return this.http.post<INoticia>(this.url, noticia);
  }

  actualizarNoticia(id: number, noticia: INoticiaGuardar): Observable<INoticia> {
    return this.http.put<INoticia>(`${this.url}/${id}`, noticia);
  }

  eliminarNoticia(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
