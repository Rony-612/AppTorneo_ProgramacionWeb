from datetime import date

from flask import Blueprint, abort, jsonify, request

from app.schemas.administracion_schema import DisponibilidadGuardarSchema
from app.services import administracion_service, equipos_service
from app.services.jornada_grid import DIA_LABEL, DIAS_GRID, HORAS_GRID, fechas_semana, hora_fin
from app.utils.auth import requiere_staff

disponibilidad_bp = Blueprint("disponibilidad", __name__, url_prefix="/api/disponibilidad")


def _semana_de_query():
    texto = request.args.get("semana")
    try:
        fecha = date.fromisoformat(texto) if texto else date.today()
    except ValueError:
        abort(400, description="La semana debe ir como AAAA-MM-DD.")
    return administracion_service.lunes_de(fecha)


@disponibilidad_bp.get("")
@requiere_staff
def obtener_disponibilidad():
    """?semana=AAAA-MM-DD (cualquier dia de esa semana)."""
    semana = _semana_de_query()
    fechas = fechas_semana(semana)
    return jsonify({
        "semana": semana.isoformat(),
        "dias": [{"dia": d, "etiqueta": DIA_LABEL[d], "fecha": fechas[d].isoformat()} for d in DIAS_GRID],
        "horas": [{"inicio": h, "fin": hora_fin(h)} for h in HORAS_GRID],
        "equipos": administracion_service.disponibilidad_semana(semana),
    }), 200


@disponibilidad_bp.put("/<int:equipo_id>")
@requiere_staff
def guardar_disponibilidad(equipo_id):
    equipo = equipos_service.obtener_o_404(equipo_id)
    datos = DisponibilidadGuardarSchema().load(request.get_json(silent=True) or {})
    semana = administracion_service.lunes_de(datos["semana"])
    administracion_service.guardar_disponibilidad(equipo, semana, datos["slots"])
    fila = next(f for f in administracion_service.disponibilidad_semana(semana) if f["equipo"]["id"] == equipo.id)
    return jsonify({"semana": semana.isoformat(), **fila}), 200
