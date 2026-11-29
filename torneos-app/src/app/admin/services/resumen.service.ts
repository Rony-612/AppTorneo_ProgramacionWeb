import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IResumen } from '../models/IResumen';

@Injectable({ providedIn: 'root' })
export class ResumenService {
  private readonly http = inject(HttpClient);

  obtenerResumen(): Observable<IResumen> {
    return this.http.get<IResumen>(`${environment.apiUrl}/resumen`);
  }
}
