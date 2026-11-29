from flask import Blueprint, jsonify, request, url_for

from app.schemas.jugador_schema import (
    CAMPOS_PRIVADOS_JUGADOR, DocumentosJugadorSchema, EstadisticasJugadorSchema,
    JugadorGuardarSchema, JugadorSchema,
)
from app.services import jugadores_service
from app.utils.auth import es_staff, requiere_staff

jugadores_bp = Blueprint("jugadores", __name__, url_prefix="/api/jugadores")


def _schema(**kwargs):
    # El NUA y los pagos solo se le muestran al staff
    excluir = () if es_staff() else CAMPOS_PRIVADOS_JUGADOR
    return JugadorSchema(exclude=excluir, **kwargs)


@jugadores_bp.get("")
def obtener_jugadores():
    equipo_id = request.args.get("equipoId", type=int)
    return jsonify(_schema(many=True).dump(jugadores_service.listar(equipo_id))), 200


@jugadores_bp.get("/<int:id>")
def obtener_jugador_por_id(id):
    roster = jugadores_service.roster_actual_o_404(id)
    respuesta = _schema().dump(roster)
    respuesta["estadisticas"] = EstadisticasJugadorSchema().dump(roster.jugador.estadisticas())
    return jsonify(respuesta), 200


@jugadores_bp.post("")
@requiere_staff
def crear_jugador():
    datos = JugadorGuardarSchema().load(request.get_json(silent=True) or {})
    roster = jugadores_service.crear(datos)
    respuesta = jsonify(JugadorSchema().dump(roster))
    respuesta.headers["Location"] = url_for("jugadores.obtener_jugador_por_id", id=roster.jugador_id)
    return respuesta, 201


@jugadores_bp.put("/<int:id>")
@requiere_staff
def actualizar_jugador(id):
    roster = jugadores_service.roster_actual_o_404(id)
    datos = JugadorGuardarSchema().load(request.get_json(silent=True) or {})
    return jsonify(JugadorSchema().dump(jugadores_service.actualizar(roster, datos))), 200


@jugadores_bp.patch("/<int:id>/documentos")
@requiere_staff
def actualizar_documentos(id):
    roster = jugadores_service.roster_actual_o_404(id)
    datos = DocumentosJugadorSchema().load(request.get_json(silent=True) or {})
    return jsonify(JugadorSchema().dump(jugadores_service.actualizar_documentos(roster, datos))), 200


@jugadores_bp.delete("/<int:id>")
@requiere_staff
def eliminar_jugador(id):
    jugadores_service.eliminar(jugadores_service.roster_actual_o_404(id))
    return "", 204
