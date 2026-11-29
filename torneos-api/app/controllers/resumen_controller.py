from flask import Blueprint, jsonify

from app.models import Equipo, Jornada, Jugador, ObjetoPerdido, Partido
from app.schemas.jornada_schema import JornadaSchema
from app.services import administracion_service, llaves_service, torneo_service
from app.utils.auth import requiere_staff

resumen_bp = Blueprint("resumen", __name__, url_prefix="/api/resumen")


@resumen_bp.get("")
@requiere_staff
def obtener_resumen():
    """Datos del dashboard del panel de administracion."""
    fase = torneo_service.fase_actual()
    jornadas = Jornada.query.filter_by(fase_id=fase.id).order_by(Jornada.numero).all() if fase else []
    borrador = next((j for j in jornadas if j.estado == "borrador"), None)
    estado_regular = llaves_service.estado_fase_regular()
    arbitrajes = administracion_service.resumen_arbitrajes()
    pagos = administracion_service.listar_pagos_cancha()

    return jsonify({
        "equipos": Equipo.query.count(),
        "jugadores": Jugador.query.count(),
        "partidosJugados": Partido.query.filter_by(estado="jugado").count(),
        "partidosPendientes": Partido.query.filter_by(estado="suspendido").count(),
        "jornadas": JornadaSchema(many=True).dump(jornadas),
        "jornadaBorrador": JornadaSchema().dump(borrador) if borrador else None,
        "faseRegular": {
            "listo": estado_regular["listo"],
            "jugados": estado_regular["jugados"],
            "esperados": estado_regular["esperados"],
            "problema": estado_regular["problema"],
        },
        "llavesGeneradas": llaves_service.armar_llaves() is not None,
        "arbitrajesPendientes": arbitrajes["total_cobros"] - arbitrajes["pagados"],
        "equiposConPagosCanchaIncompletos": sum(1 for p in pagos if p.completados() < 4),
        "avisosAbiertos": ObjetoPerdido.query.filter_by(resuelto=False).count(),
    }), 200
