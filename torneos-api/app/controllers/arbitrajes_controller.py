from flask import Blueprint, jsonify, request

from app.schemas.partido_schema import PartidoAdminSchema
from app.services import administracion_service
from app.utils.auth import requiere_staff

arbitrajes_bp = Blueprint("arbitrajes", __name__, url_prefix="/api/arbitrajes")


@arbitrajes_bp.get("")
@requiere_staff
def obtener_arbitrajes():
    # el pago de cada partido se marca con PATCH /api/partidos/{id}/arbitraje
    resumen = administracion_service.resumen_arbitrajes(request.args.get("equipoId", type=int))
    return jsonify({
        "totalCobros": resumen["total_cobros"],
        "pagados": resumen["pagados"],
        "partidos": PartidoAdminSchema(many=True, only=(
            "id", "jornada", "fecha", "hora", "estado", "equipo_local", "equipo_visitante",
            "costo_arbitraje", "arbitraje_pagado_local", "arbitraje_pagado_visitante",
        )).dump(resumen["partidos"]),
    }), 200
