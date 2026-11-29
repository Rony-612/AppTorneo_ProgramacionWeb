# Torneos App

Frontend del sistema de gestión del Torneo Interno de Fútbol DCEA.
Angular 22 + Angular Material. Consume la API de `torneos-api`.

## Estructura

```
src/app/
├── core/            # autenticación (servicio, interceptor JWT, guards) y avisos
├── navigation/      # layouts: navigation-bar (sitio público) y admin-navigation (panel)
├── shared/          # componentes reutilizables (tabla de jornada, partido, escudo) y pipes
├── inicio/          # cada módulo tiene components/, models/ y services/
├── equipos/
├── jugadores/
├── grupos/
├── jornadas/
├── partidos/
├── estadisticas/
├── llaves/
├── noticias/
├── avisos/
├── catalogos/
└── admin/           # login y dashboard del panel
```

- `models/` tiene las interfaces (`IEquipo`, `IPartido`, ...) con la misma forma
  que el JSON de la API.
- `services/` hace las peticiones HTTP; los componentes nunca llaman a
  `HttpClient` directamente.
- `components/` son standalone y usan signals para su estado.

## Panel de administración

Entrar en `/admin` con una cuenta de organizadora (en los datos de ejemplo:
`organizadora@dcea.ugto.mx` / `admin123`). Secciones:

- **Jornadas:** generar la jornada de la semana, ajustar partidos en la
  tabla-calendario, publicar y descargar la hoja para árbitros (PDF).
- **Captura de partido:** marcador, goles y tarjetas, pase de lista y pago de arbitraje.
- **Pendientes:** reprogramar partidos suspendidos en un horario libre.
- **Disponibilidad:** horarios en que puede jugar cada equipo por semana.
- **Llaves:** generar cuartos, semifinales y final (eligiendo ganador si hubo empate).
- **Equipos, jugadores y grupos**, **pagos de cancha**, **arbitrajes**,
  **noticias**, **objetos perdidos** y **canchas y árbitros**.

## Correr en local

Primero levantar la API (ver `torneos-api/README.md`), luego:

```bash
npm install
ng serve
```

Abrir `http://localhost:4200`. El panel de administración está en `/admin`.

La URL de la API se configura en `src/environments/environment.development.ts`
(local) y `src/environments/environment.ts` (producción).

## Build de producción

```bash
ng build
```

El resultado queda en `dist/torneos-app/browser`.
