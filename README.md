# Torneo Interno DCEA

Sistema de gestión del Torneo Interno de Fútbol de la DCEA (Universidad de Guanajuato).

| Carpeta | Qué es |
| --- | --- |
| [torneos-api](torneos-api/README.md) | API REST en Flask + SQLAlchemy (PostgreSQL en local, SQLite publicado) |
| [torneos-app](torneos-app/README.md) | Frontend en Angular 22 + Angular Material |

En producción la API entrega también el build de Angular, así que todo vive en
un solo dominio. Para generar ese build:

```bash
cd torneos-app
npm install
npm run build:api
```
