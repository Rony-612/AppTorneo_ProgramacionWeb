import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  if (auth.sesionIniciada()) {
    return true;
  }
  // regresa a la pagina que se queria abrir despues de iniciar sesion
  return inject(Router).createUrlTree(['/admin/login'], { queryParams: { regresar: state.url } });
};

/** Si ya hay sesion no tiene caso mostrar el login. */
export const sinSesionGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.sesionIniciada() ? inject(Router).createUrlTree(['/admin']) : true;
};
