import { Routes } from '@angular/router';
import { authGuard, sinSesionGuard } from './core/guards/auth.guard';
import { NavigationBarComponent } from './navigation/navigation-bar/navigation-bar.component';

// Las paginas se cargan bajo demanda (loadComponent) para que el bundle inicial sea chico
export const routes: Routes = [
  {
    path: '',
    component: NavigationBarComponent,
    children: [
      { path: '', title: 'Torneo DCEA', loadComponent: () => import('./inicio/components/inicio/inicio').then((m) => m.Inicio) },
      { path: 'posiciones', title: 'Posiciones · Torneo DCEA', loadComponent: () => import('./grupos/components/tabla-posiciones/tabla-posiciones').then((m) => m.TablaPosiciones) },
      { path: 'calendario', title: 'Calendario · Torneo DCEA', loadComponent: () => import('./jornadas/components/calendario/calendario').then((m) => m.Calendario) },
      { path: 'llaves', title: 'Llaves · Torneo DCEA', loadComponent: () => import('./llaves/components/cuadro-llaves/cuadro-llaves').then((m) => m.CuadroLlaves) },
      { path: 'goleadores', title: 'Goleadores · Torneo DCEA', loadComponent: () => import('./estadisticas/components/goleadores/goleadores').then((m) => m.Goleadores) },
      { path: 'disciplina', title: 'Disciplina · Torneo DCEA', loadComponent: () => import('./estadisticas/components/disciplina/disciplina').then((m) => m.Disciplina) },
      { path: 'equipos', title: 'Equipos · Torneo DCEA', loadComponent: () => import('./equipos/components/lista-equipos/lista-equipos').then((m) => m.ListaEquipos) },
      { path: 'equipos/:id', title: 'Equipo · Torneo DCEA', loadComponent: () => import('./equipos/components/detalle-equipo/detalle-equipo').then((m) => m.DetalleEquipo) },
      { path: 'jugadores/:id', title: 'Jugador · Torneo DCEA', loadComponent: () => import('./jugadores/components/detalle-jugador/detalle-jugador').then((m) => m.DetalleJugador) },
      { path: 'partidos/:id', title: 'Partido · Torneo DCEA', loadComponent: () => import('./partidos/components/detalle-partido/detalle-partido').then((m) => m.DetallePartido) },
      { path: 'noticias', title: 'Noticias · Torneo DCEA', loadComponent: () => import('./noticias/components/lista-noticias/lista-noticias').then((m) => m.ListaNoticias) },
      { path: 'noticias/:id', title: 'Noticia · Torneo DCEA', loadComponent: () => import('./noticias/components/detalle-noticia/detalle-noticia').then((m) => m.DetalleNoticia) },
      { path: 'avisos', title: 'Objetos perdidos · Torneo DCEA', loadComponent: () => import('./avisos/components/lista-avisos/lista-avisos').then((m) => m.ListaAvisos) },
    ],
  },
  {
    path: 'admin/login',
    title: 'Iniciar sesión · Torneo DCEA',
    canActivate: [sinSesionGuard],
    loadComponent: () => import('./admin/components/login/login').then((m) => m.Login),
  },
  {
    path: 'admin',
    loadComponent: () => import('./navigation/admin-navigation/admin-navigation').then((m) => m.AdminNavigation),
    canActivate: [authGuard],
    children: [
      { path: '', title: 'Panel · Torneo DCEA', loadComponent: () => import('./admin/components/dashboard/dashboard').then((m) => m.Dashboard) },
      { path: 'jornadas', title: 'Jornadas · Panel', loadComponent: () => import('./jornadas/components/admin-jornadas/admin-jornadas').then((m) => m.AdminJornadas) },
      { path: 'jornadas/:id', title: 'Jornada · Panel', loadComponent: () => import('./jornadas/components/admin-jornada-detalle/admin-jornada-detalle').then((m) => m.AdminJornadaDetalle) },
      { path: 'partidos/:id', title: 'Partido · Panel', loadComponent: () => import('./partidos/components/admin-partido/admin-partido').then((m) => m.AdminPartido) },
      { path: 'pendientes', title: 'Pendientes · Panel', loadComponent: () => import('./partidos/components/admin-pendientes/admin-pendientes').then((m) => m.AdminPendientes) },
      { path: 'disponibilidad', title: 'Disponibilidad · Panel', loadComponent: () => import('./administracion/components/admin-disponibilidad/admin-disponibilidad').then((m) => m.AdminDisponibilidad) },
      { path: 'llaves', title: 'Llaves · Panel', loadComponent: () => import('./llaves/components/admin-llaves/admin-llaves').then((m) => m.AdminLlaves) },
      { path: 'equipos', title: 'Equipos · Panel', loadComponent: () => import('./equipos/components/admin-equipos/admin-equipos').then((m) => m.AdminEquipos) },
      { path: 'equipos/:id', title: 'Jugadores · Panel', loadComponent: () => import('./jugadores/components/admin-jugadores/admin-jugadores').then((m) => m.AdminJugadores) },
      { path: 'grupos', title: 'Grupos · Panel', loadComponent: () => import('./grupos/components/admin-grupos/admin-grupos').then((m) => m.AdminGrupos) },
      { path: 'arbitrajes', title: 'Arbitrajes · Panel', loadComponent: () => import('./administracion/components/admin-arbitrajes/admin-arbitrajes').then((m) => m.AdminArbitrajes) },
      { path: 'pagos-cancha', title: 'Pagos de cancha · Panel', loadComponent: () => import('./administracion/components/admin-pagos-cancha/admin-pagos-cancha').then((m) => m.AdminPagosCancha) },
      { path: 'noticias', title: 'Noticias · Panel', loadComponent: () => import('./noticias/components/admin-noticias/admin-noticias').then((m) => m.AdminNoticias) },
      { path: 'avisos', title: 'Objetos perdidos · Panel', loadComponent: () => import('./avisos/components/admin-avisos/admin-avisos').then((m) => m.AdminAvisos) },
      { path: 'catalogos', title: 'Canchas y árbitros · Panel', loadComponent: () => import('./catalogos/components/admin-catalogos/admin-catalogos').then((m) => m.AdminCatalogos) },
    ],
  },
  {
    path: '**',
    component: NavigationBarComponent,
    children: [{ path: '', title: 'No encontrado', loadComponent: () => import('./shared/components/no-encontrado/no-encontrado').then((m) => m.NoEncontrado) }],
  },
];
