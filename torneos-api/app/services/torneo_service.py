"""Datos generales del torneo en curso.

Por ahora el sistema maneja un solo torneo/temporada a la vez, asi que se
toma el primer registro de cada tabla. Si despues se manejan varias
temporadas, solo hay que cambiar estas funciones."""
from app.models import Fase, Organizacion, Temporada, Torneo


def organizacion_actual():
    return Organizacion.query.first()


def torneo_actual():
    return Torneo.query.first()


def temporada_actual():
    return Temporada.query.first()


def fase_actual():
    return Fase.query.filter_by(tipo="grupos").first()
