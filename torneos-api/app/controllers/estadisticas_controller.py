from flask import Blueprint, jsonify, request

from app.schemas.estadistica_schema import DisciplinaSchema, GoleadorSchema
from app.services import estadisticas_service, torneo_service

estadisticas_bp = Blueprint("estadisticas", __name__, url_prefix="/api/estadisticas")


def _fase_id():
    fase = torneo_service.fase_actual()
    return fase.id if fase else None


@estadisticas_bp.get("/goleadores")
def obtener_goleadores():
    limite = request.args.get("limite", default=30, type=int)
    tabla = estadisticas_service.tabla_goleadores(_fase_id(), limite=limite)
    return jsonify(GoleadorSchema(many=True).dump(tabla)), 200


@estadisticas_bp.get("/disciplina")
def obtener_tabla_disciplinaria():
    limite = request.args.get("limite", default=30, type=int)
    tabla = estadisticas_service.tabla_disciplinaria(_fase_id(), limite=limite)
    return jsonify(DisciplinaSchema(many=True).dump(tabla)), 200
