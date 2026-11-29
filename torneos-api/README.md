# Torneos API

API REST del sistema de gestión del Torneo Interno de Fútbol DCEA.
Flask + SQLAlchemy + PostgreSQL. El frontend (Angular) consume esta API.

## Estructura

```
torneos-api/
├── app/
│   ├── __init__.py          # create_app(): configuración, CORS, JWT, registro de controladores
│   ├── controllers/         # un Blueprint por recurso (/api/equipos, /api/jugadores, ...)
│   ├── models/              # modelos SQLAlchemy (tablas)
│   ├── schemas/             # validación de entrada y formato de salida (JSON en camelCase)
│   ├── services/            # lógica de negocio (calendario, llaves, estadísticas, correos)
│   ├── data/                # instancia de la base de datos y datos de ejemplo
│   ├── utils/               # autenticación por rol y manejo de errores
│   └── cli.py               # comandos flask seed / init-produccion / enviar-recordatorios
├── migrations/              # migraciones de Alembic (Flask-Migrate)
├── config.py                # lee las variables de .env
├── wsgi.py                  # punto de entrada
├── frontend/                # build de Angular que Flask entrega en producción
├── docker-compose.yml       # PostgreSQL local
└── torneos-api.http         # peticiones de ejemplo
```

Capas: `controllers` recibe la petición y valida con `schemas`, `services`
aplica las reglas del torneo y `models` habla con la base de datos.

## Flujo del torneo

1. Registrar equipos (con nombre y correo del capitán) y sus jugadores.
2. Capturar la disponibilidad de cada equipo en la semana.
3. Generar la jornada: el sistema arma los enfrentamientos que faltan y los
   acomoda en los horarios fijos (martes a jueves, 10:00 a 16:00, una sola
   cancha), primero donde ambos equipos pueden.
4. Revisar, ajustar y publicar la jornada. Al publicar se avisa por correo a
   los capitanes.
5. Registrar resultados, goles, tarjetas y pase de lista. Los partidos que no
   se juegan se suspenden y luego se reprograman.
6. Al terminar la fase de grupos se generan cuartos, semifinales y final.

Los correos se mandan con Brevo o SMTP según las variables de entorno; si no
hay ninguna configurada se guardan en `correos_enviados.log`.

## Correr en local

Requisitos: Python 3.12+, Docker (o un PostgreSQL propio).

```bash
cp .env.example .env            # llenar POSTGRES_PASSWORD, SECRET_KEY y JWT_SECRET_KEY
docker compose up -d            # levanta PostgreSQL en el puerto 5433
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
flask db upgrade                # crea las tablas
flask seed                      # carga el torneo de ejemplo
flask run --port 5001
```

Usuario de ejemplo: `organizadora@dcea.ugto.mx` / `admin123`

Si cambias un modelo:

```bash
flask db migrate -m "descripcion del cambio"
flask db upgrade
```

## Autenticación

`POST /api/auth/login` regresa un JWT. Los endpoints de administración lo
piden en el header `Authorization: Bearer <token>` y solo aceptan usuarios
con rol `organizador` o `ayudante`.

## Endpoints

Público = sin token. Admin = requiere token de staff. Algunos GET públicos
aceptan `?admin=true`: con token de staff regresan también borradores y datos
internos (se indica). Sin ese parámetro el sitio público nunca ve borradores.

### Sesión y resumen

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| POST | /api/auth/login | Público | Inicia sesión, regresa token |
| GET | /api/auth/perfil | Token | Usuario de la sesión |
| GET | /api/inicio | Público | Resumen para la página de inicio |
| GET | /api/resumen | Admin | Datos del dashboard del panel |

### Equipos, jugadores y grupos

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | /api/equipos | Público | Lista (`?sinGrupo=true`); correo del capitán solo con token |
| GET | /api/equipos/{id} | Público | Equipo con jugadores y partidos |
| POST | /api/equipos | Admin | Crear equipo (nombre, capitán, correo, grupo) |
| PUT | /api/equipos/{id} | Admin | Editar equipo / cambiar de grupo |
| DELETE | /api/equipos/{id} | Admin | Eliminar (solo si no tiene partidos) |
| GET | /api/jugadores | Público | Lista (`?equipoId=`); NUA y pagos solo con token |
| GET | /api/jugadores/{id} | Público | Jugador con estadísticas |
| POST | /api/jugadores | Admin | Crear jugador en un equipo |
| PUT | /api/jugadores/{id} | Admin | Editar jugador |
| PATCH | /api/jugadores/{id}/documentos | Admin | Inscripción y seguro pagados |
| DELETE | /api/jugadores/{id} | Admin | Eliminar jugador |
| GET | /api/grupos | Público | Grupos con sus equipos |
| GET | /api/grupos/posiciones | Público | Tabla de posiciones de todos los grupos |
| GET | /api/grupos/{id}/posiciones | Público | Tabla de un grupo |
| POST | /api/grupos/{id}/equipos | Admin | Agregar equipo al grupo |
| DELETE | /api/grupos/{id}/equipos/{equipoId} | Admin | Quitar equipo del grupo |

### Jornadas

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | /api/jornadas | Público | Jornadas publicadas con su tabla-calendario; `?admin=true`: todas (borradores y llaves) |
| GET | /api/jornadas/{id} | Público | Una jornada (borradores solo con token) |
| POST | /api/jornadas | Admin | Crear la siguiente jornada vacía en borrador |
| POST | /api/jornadas/generar | Admin | Armar la jornada de la semana automáticamente (`{ "semana": "AAAA-MM-DD" }`) |
| PUT | /api/jornadas/{id} | Admin | Cambiar la semana de referencia |
| POST | /api/jornadas/{id}/publicar | Admin | Publicar (manda correos a los capitanes) |
| DELETE | /api/jornadas/{id} | Admin | Eliminar (solo borradores) |
| GET | /api/jornadas/{id}/horarios-libres | Admin | Celdas vacías (`?excluirPartidoId=`) |
| GET | /api/jornadas/{id}/pdf | Admin | Hoja de asistencia para árbitros |

### Partidos

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | /api/partidos | Público | Filtros `?estado=&jornadaId=&equipoId=&limite=`; `?admin=true`: borradores y datos de arbitraje |
| GET | /api/partidos/{id} | Público | Detalle con goles y tarjetas |
| POST | /api/partidos | Admin | Crear partido |
| PUT | /api/partidos/{id} | Admin | Editar partido |
| DELETE | /api/partidos/{id} | Admin | Eliminar partido |
| PUT | /api/partidos/{id}/resultado | Admin | Registrar marcador (queda como jugado) |
| POST | /api/partidos/{id}/suspender | Admin | Mandar a pendientes |
| POST | /api/partidos/{id}/reprogramar | Admin | Mover un pendiente a un horario libre |
| PATCH | /api/partidos/{id}/arbitraje | Admin | Pago de arbitraje de cada equipo |
| GET | /api/partidos/{id}/eventos | Admin | Goles, asistencias y tarjetas |
| POST | /api/partidos/{id}/eventos | Admin | Registrar evento (`cantidad` para varios goles) |
| DELETE | /api/partidos/{id}/eventos/{eventoId} | Admin | Borrar evento |
| GET | /api/partidos/{id}/pase-de-lista | Admin | Jugadores de ambos equipos y quién asistió |
| PUT | /api/partidos/{id}/pase-de-lista | Admin | Guardar asistencia (`{ "jugadorIds": [...] }`) |

Reglas que valida la API al crear o editar un partido (responde `409`):
los dos equipos deben ser del mismo grupo, no pueden haberse enfrentado ya
en la fase y no puede haber otro partido el mismo día a la misma hora (solo
hay una cancha).

### Fase final (llaves)

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | /api/llaves | Público | Cuadro de eliminación (`204` si aún no hay); `?admin=true`: rondas en borrador |
| GET | /api/llaves/estado | Admin | Si la fase regular terminó y qué ronda se puede generar |
| POST | /api/llaves/cuartos | Admin | Generar cuartos con la tabla actual |
| PUT | /api/llaves/cuartos | Admin | Regenerar cuartos (solo en borrador) |
| POST | /api/llaves/{semifinales\|final} | Admin | Generar la ronda (`{ "ganadores": { "<partidoId>": equipoId } }` para empates) |
| PUT | /api/llaves/{semifinales\|final} | Admin | Regenerar la ronda |

### Administración

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | /api/disponibilidad | Admin | Disponibilidad de todos los equipos (`?semana=AAAA-MM-DD`) |
| PUT | /api/disponibilidad/{equipoId} | Admin | Guardar horarios de un equipo en la semana |
| GET | /api/pagos-cancha | Admin | Los 4 pagos de cancha de cada equipo |
| PUT | /api/pagos-cancha/{equipoId} | Admin | Actualizar pagos de un equipo |
| GET | /api/arbitrajes | Admin | Resumen de cobros de arbitraje (`?equipoId=`) |
| GET | /api/catalogos/{canchas\|arbitros} | Público | Catálogo |
| GET | /api/catalogos/{canchas\|arbitros}/{id} | Público | Un registro |
| POST | /api/catalogos/{canchas\|arbitros} | Admin | Crear |
| PUT | /api/catalogos/{canchas\|arbitros}/{id} | Admin | Editar |
| DELETE | /api/catalogos/{canchas\|arbitros}/{id} | Admin | Eliminar (si no tiene partidos) |

### Contenido

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | /api/noticias | Público | Noticias (`?limite=`) |
| GET | /api/noticias/{id} | Público | Una noticia |
| POST | /api/noticias | Admin | Publicar noticia |
| PUT | /api/noticias/{id} | Admin | Editar noticia |
| DELETE | /api/noticias/{id} | Admin | Eliminar noticia |
| GET | /api/avisos | Público | Objetos perdidos sin resolver; `?admin=true`: también los entregados |
| GET | /api/avisos/{id} | Público | Un aviso |
| POST | /api/avisos | Admin | Publicar aviso |
| PUT | /api/avisos/{id} | Admin | Editar aviso |
| PATCH | /api/avisos/{id}/resolver | Admin | Marcar como entregado |
| DELETE | /api/avisos/{id} | Admin | Eliminar aviso |
| POST | /api/tareas/recordatorios | Cron | Recordatorios de partido (header `X-Cron-Token`) |

### Respuestas

- `200` OK, `201` creado (con header `Location`), `204` sin contenido.
- Errores siempre con el formato `{ "mensaje": "..." }`.
- `400` de validación incluye el detalle por campo:
  `{ "mensaje": "Datos inválidos.", "errores": { "nombre": ["Este campo es obligatorio."] } }`
- `401` sin token o token vencido, `403` sin permisos, `404` no existe,
  `409` la operación rompe una regla del torneo.

## Publicar en PythonAnywhere

En producción Flask entrega también el frontend: `npm run build:api` (en
`torneos-app`) compila Angular y copia el resultado a `torneos-api/frontend`,
que se sube al repositorio. La base de datos es SQLite (`torneos.db`), que se
usa automáticamente cuando no hay `DATABASE_URL`.

1. Consola Bash de PythonAnywhere:

   ```bash
   git clone https://github.com/<usuario>/<repo>.git
   cd <repo>/torneos-api
   python3.12 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   nano .env        # SECRET_KEY, JWT_SECRET_KEY, FLASK_APP=wsgi.py y los MAIL_*
   flask db upgrade
   flask seed --si  # o flask init-produccion para un torneo vacío
   flask cambiar-password organizadora@dcea.ugto.mx
   ```

2. Pestaña Web: Python 3.12, *Source code* y *Working directory* =
   `/home/<usuario>/<repo>/torneos-api`, *Virtualenv* =
   `/home/<usuario>/<repo>/torneos-api/venv`, y el archivo WSGI con:

   ```python
   import sys
   ruta = "/home/<usuario>/<repo>/torneos-api"
   if ruta not in sys.path:
       sys.path.insert(0, ruta)
   from wsgi import app as application
   ```

3. Botón *Reload*.

Para actualizar: `git pull` en la consola, `flask db upgrade` si hubo cambios
en modelos, y *Reload*.

## Variables de entorno

Ver `.env.example`. En PythonAnywhere basta con `SECRET_KEY`, `JWT_SECRET_KEY`,
`FLASK_APP=wsgi.py` y, para mandar correos, `MAIL_SERVER`, `MAIL_PORT`,
`MAIL_USERNAME`, `MAIL_PASSWORD` y `MAIL_FROM`. Sin datos de correo los avisos
se guardan en `correos_enviados.log`.
