export interface IOpcionMenu {
  ruta: string;
  etiqueta: string;
  icono: string;
}

export const MENU_PUBLICO: IOpcionMenu[] = [
  { ruta: '/', etiqueta: 'Inicio', icono: 'home' },
  { ruta: '/posiciones', etiqueta: 'Posiciones', icono: 'leaderboard' },
  { ruta: '/calendario', etiqueta: 'Calendario', icono: 'calendar_month' },
  { ruta: '/llaves', etiqueta: 'Llaves', icono: 'account_tree' },
  { ruta: '/goleadores', etiqueta: 'Goleadores', icono: 'sports_soccer' },
  { ruta: '/disciplina', etiqueta: 'Disciplina', icono: 'style' },
  { ruta: '/equipos', etiqueta: 'Equipos', icono: 'groups' },
  { ruta: '/noticias', etiqueta: 'Noticias', icono: 'newspaper' },
  { ruta: '/avisos', etiqueta: 'Objetos perdidos', icono: 'search' },
];

export interface ISeccionMenu {
  titulo: string | null;
  opciones: IOpcionMenu[];
}

export const MENU_ADMIN: ISeccionMenu[] = [
  { titulo: null, opciones: [{ ruta: '/admin', etiqueta: 'Resumen', icono: 'dashboard' }] },
  {
    titulo: 'Torneo',
    opciones: [
      { ruta: '/admin/jornadas', etiqueta: 'Jornadas', icono: 'calendar_month' },
      { ruta: '/admin/pendientes', etiqueta: 'Pendientes', icono: 'event_busy' },
      { ruta: '/admin/disponibilidad', etiqueta: 'Disponibilidad', icono: 'schedule' },
      { ruta: '/admin/llaves', etiqueta: 'Llaves', icono: 'account_tree' },
    ],
  },
  {
    titulo: 'Equipos',
    opciones: [
      { ruta: '/admin/equipos', etiqueta: 'Equipos y jugadores', icono: 'groups' },
      { ruta: '/admin/grupos', etiqueta: 'Grupos', icono: 'workspaces' },
    ],
  },
  {
    titulo: 'Cobros',
    opciones: [
      { ruta: '/admin/arbitrajes', etiqueta: 'Arbitrajes', icono: 'sports' },
      { ruta: '/admin/pagos-cancha', etiqueta: 'Pagos de cancha', icono: 'payments' },
    ],
  },
  {
    titulo: 'Contenido',
    opciones: [
      { ruta: '/admin/noticias', etiqueta: 'Noticias', icono: 'newspaper' },
      { ruta: '/admin/avisos', etiqueta: 'Objetos perdidos', icono: 'help_center' },
      { ruta: '/admin/catalogos', etiqueta: 'Canchas y árbitros', icono: 'stadium' },
    ],
  },
];
