from flask import Blueprint, jsonify, request

from app.schemas.administracion_schema import PagoCanchaGuardarSchema, PagoCanchaSchema
from app.services import administracion_service, equipos_service
from app.utils.auth import requiere_staff

pagos_cancha_bp = Blueprint("pagos_cancha", __name__, url_prefix="/api/pagos-cancha")


@pagos_cancha_bp.get("")
@requiere_staff
def obtener_pagos():
    return jsonify(PagoCanchaSchema(many=True).dump(administracion_service.listar_pagos_cancha())), 200


@pagos_cancha_bp.put("/<int:equipo_id>")
@requiere_staff
def actualizar_pagos(equipo_id):
    equipo = equipos_service.obtener_o_404(equipo_id)
    datos = PagoCanchaGuardarSchema().load(request.get_json(silent=True) or {})
    pago = administracion_service.actualizar_pago_cancha(equipo, datos)
    return jsonify(PagoCanchaSchema().dump(pago)), 200
