import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IDisciplina, IGoleador } from '../models/IEstadistica';

@Injectable({ providedIn: 'root' })
export class EstadisticasService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/estadisticas`;

  obtenerGoleadores(limite = 30): Observable<IGoleador[]> {
    return this.http.get<IGoleador[]>(`${this.url}/goleadores`, { params: new HttpParams().set('limite', limite) });
  }

  obtenerDisciplina(limite = 30): Observable<IDisciplina[]> {
    return this.http.get<IDisciplina[]>(`${this.url}/disciplina`, { params: new HttpParams().set('limite', limite) });
  }
}
