import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ILoginRespuesta, IUsuario } from '../models/IUsuario';

const CLAVE_TOKEN = 'torneos_token';
const CLAVE_USUARIO = 'torneos_usuario';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly url = `${environment.apiUrl}/auth`;

  // La sesion se guarda en localStorage para que sobreviva a recargar la pagina
  private readonly _token = signal<string | null>(leer(CLAVE_TOKEN));
  private readonly _usuario = signal<IUsuario | null>(leerUsuario());

  readonly token = this._token.asReadonly();
  readonly usuario = this._usuario.asReadonly();
  readonly sesionIniciada = computed(() => !!this._token());

  login(email: string, password: string): Observable<ILoginRespuesta> {
    return this.http.post<ILoginRespuesta>(`${this.url}/login`, { email, password }).pipe(
      tap((respuesta) => {
        guardar(CLAVE_TOKEN, respuesta.token);
        guardar(CLAVE_USUARIO, JSON.stringify(respuesta.usuario));
        this._token.set(respuesta.token);
        this._usuario.set(respuesta.usuario);
      }),
    );
  }

  logout(redirigir = true): void {
    borrar(CLAVE_TOKEN);
    borrar(CLAVE_USUARIO);
    this._token.set(null);
    this._usuario.set(null);
    if (redirigir) {
      this.router.navigate(['/admin/login']);
    }
  }
}

// localStorage puede fallar en modo privado, por eso los try/catch
function leer(clave: string): string | null {
  try {
    return localStorage.getItem(clave);
  } catch {
    return null;
  }
}

function leerUsuario(): IUsuario | null {
  const texto = leer(CLAVE_USUARIO);
  try {
    return texto ? (JSON.parse(texto) as IUsuario) : null;
  } catch {
    return null;
  }
}

function guardar(clave: string, valor: string): void {
  try {
    localStorage.setItem(clave, valor);
  } catch {
    /* sin almacenamiento la sesion dura lo que dure la pestaña */
  }
}

function borrar(clave: string): void {
  try {
    localStorage.removeItem(clave);
  } catch {
    /* nada que borrar */
  }
}
