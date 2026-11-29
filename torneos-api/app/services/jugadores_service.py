from flask import abort

from app.data.database import db
from app.models import Jugador, Roster
from app.services import equipos_service, torneo_service


def roster_actual_o_404(jugador_id):
    """Regresa el roster del jugador en la temporada actual, que es donde
    viven los datos que se muestran y se editan (equipo, nua, documentos)."""
    temporada = torneo_service.temporada_actual()
    roster = Roster.query.filter_by(jugador_id=jugador_id, temporada_id=temporada.id).first() if temporada else None
    if not roster:
        abort(404, description="Jugador no encontrado.")
    return roster


def listar(equipo_id=None):
    temporada = torneo_service.temporada_actual()
    if not temporada:
        return []
    q = Roster.query.join(Jugador).filter(Roster.temporada_id == temporada.id)
    if equipo_id:
        q = q.filter(Roster.equipo_id == equipo_id)
    return q.order_by(Jugador.nombre).all()


def crear(datos):
    equipo = equipos_service.obtener_o_404(datos["equipo_id"])
    temporada = torneo_service.temporada_actual()

    jugador = Jugador(nombre=datos["nombre"])
    db.session.add(jugador)
    db.session.flush()

    roster = Roster(jugador_id=jugador.id, equipo_id=equipo.id, temporada_id=temporada.id)
    _asignar_datos_roster(roster, datos)
    db.session.add(roster)
    db.session.commit()
    return roster


def actualizar(roster, datos):
    roster.jugador.nombre = datos["nombre"]
    if datos["equipo_id"] != roster.equipo_id:
        roster.equipo_id = equipos_service.obtener_o_404(datos["equipo_id"]).id
    _asignar_datos_roster(roster, datos)
    db.session.commit()
    return roster


def actualizar_documentos(roster, datos):
    roster.inscripcion_pagada = datos["inscripcion_pagada"]
    roster.seguro_pagado = datos["seguro_pagado"]
    db.session.commit()
    return roster


def eliminar(roster):
    jugador_id = roster.jugador_id
    db.session.delete(roster)
    db.session.flush()
    equipos_service.borrar_jugador_si_quedo_huerfano(jugador_id)
    db.session.commit()


def _asignar_datos_roster(roster, datos):
    roster.numero_playera = datos.get("numero_playera")
    roster.posicion = datos.get("posicion") or None
    roster.nua = datos.get("nua") or None
    roster.licenciatura = datos.get("licenciatura") or None
