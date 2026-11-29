import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IInicio } from '../models/IInicio';

@Injectable({ providedIn: 'root' })
export class InicioService {
  private readonly http = inject(HttpClient);

  obtenerResumen(): Observable<IInicio> {
    return this.http.get<IInicio>(`${environment.apiUrl}/inicio`);
  }
}
