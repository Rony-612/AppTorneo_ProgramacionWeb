from app.controllers.arbitrajes_controller import arbitrajes_bp
from app.controllers.auth_controller import auth_bp
from app.controllers.avisos_controller import avisos_bp
from app.controllers.catalogos_controller import catalogos_bp
from app.controllers.disponibilidad_controller import disponibilidad_bp
from app.controllers.equipos_controller import equipos_bp
from app.controllers.estadisticas_controller import estadisticas_bp
from app.controllers.grupos_controller import grupos_bp
from app.controllers.inicio_controller import inicio_bp
from app.controllers.jornadas_controller import jornadas_bp
from app.controllers.jugadores_controller import jugadores_bp
from app.controllers.llaves_controller import llaves_bp
from app.controllers.noticias_controller import noticias_bp
from app.controllers.pagos_cancha_controller import pagos_cancha_bp
from app.controllers.partidos_controller import partidos_bp
from app.controllers.resumen_controller import resumen_bp
from app.controllers.tareas_controller import tareas_bp

CONTROLADORES = [
    auth_bp, inicio_bp, resumen_bp, equipos_bp, jugadores_bp, grupos_bp, jornadas_bp,
    partidos_bp, estadisticas_bp, llaves_bp, noticias_bp, avisos_bp, catalogos_bp,
    pagos_cancha_bp, arbitrajes_bp, disponibilidad_bp, tareas_bp,
]
