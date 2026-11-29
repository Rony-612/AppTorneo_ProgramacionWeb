from flask import Blueprint, abort, jsonify, request, url_for

from app.schemas.partido_schema import (
    ArbitrajeSchema, AsistenciaGuardarSchema, EventoGuardarSchema, EventoPartidoSchema,
    PartidoAdminSchema, PartidoDetalleSchema, PartidoGuardarSchema, PartidoResumenSchema,
    ReprogramarSchema, ResultadoSchema, SuspenderSchema,
)
from app.services import partidos_service
from app.utils.auth import es_staff, requiere_staff, vista_admin

partidos_bp = Blueprint("partidos", __name__, url_prefix="/api/partidos")

ESTADOS_VALIDOS = ("programado", "jugado", "suspendido", "reprogramado")


def _admin(partido):
    return jsonify(PartidoAdminSchema().dump(partido))


@partidos_bp.get("")
def obtener_partidos():
    # ?estado=programado&limite=5  -> proximos partidos
    # ?estado=jugado&limite=5      -> ultimos resultados
    # ?estado=suspendido           -> pendientes por reprogramar (admin)
    # ?jornadaId= / ?equipoId=     -> filtros
    # ?admin=true                  -> panel: incluye borradores y datos de arbitraje
    estado = request.args.get("estado")
    if estado and estado not in ESTADOS_VALIDOS:
        abort(400, description=f"Estado inválido. Usa uno de: {', '.join(ESTADOS_VALIDOS)}.")

    staff = vista_admin()
    partidos = partidos_service.listar(
        solo_publicados=not staff,
        estado=estado,
        jornada_id=request.args.get("jornadaId", type=int),
        equipo_id=request.args.get("equipoId", type=int),
        limite=request.args.get("limite", type=int),
    )
    schema = PartidoAdminSchema if staff else PartidoResumenSchema
    return jsonify(schema(many=True).dump(partidos)), 200


@partidos_bp.get("/<int:id>")
def obtener_partido_por_id(id):
    partido = partidos_service.obtener_o_404(id)
    if es_staff():
        return _admin(partido), 200
    if partido.jornada.estado != "publicada":
        abort(404, description="Partido no encontrado.")
    return jsonify(PartidoDetalleSchema().dump(partido)), 200


@partidos_bp.post("")
@requiere_staff
def crear_partido():
    datos = PartidoGuardarSchema().load(request.get_json(silent=True) or {})
    partido = partidos_service.crear(datos)
    respuesta = _admin(partido)
    respuesta.headers["Location"] = url_for("partidos.obtener_partido_por_id", id=partido.id)
    return respuesta, 201


@partidos_bp.put("/<int:id>")
@requiere_staff
def actualizar_partido(id):
    partido = partidos_service.obtener_o_404(id)
    datos = PartidoGuardarSchema().load(request.get_json(silent=True) or {})
    return _admin(partidos_service.actualizar(partido, datos)), 200


@partidos_bp.delete("/<int:id>")
@requiere_staff
def eliminar_partido(id):
    partidos_service.eliminar(partidos_service.obtener_o_404(id))
    return "", 204


# ---------- Resultado y cambios de estado ----------

@partidos_bp.put("/<int:id>/resultado")
@requiere_staff
def registrar_resultado(id):
    partido = partidos_service.obtener_o_404(id)
    datos = ResultadoSchema().load(request.get_json(silent=True) or {})
    return _admin(partidos_service.registrar_resultado(partido, datos)), 200


@partidos_bp.post("/<int:id>/suspender")
@requiere_staff
def suspender_partido(id):
    partido = partidos_service.obtener_o_404(id)
    datos = SuspenderSchema().load(request.get_json(silent=True) or {})
    return _admin(partidos_service.suspender(partido, datos.get("nota"))), 200


@partidos_bp.post("/<int:id>/reprogramar")
@requiere_staff
def reprogramar_partido(id):
    partido = partidos_service.obtener_o_404(id)
    datos = ReprogramarSchema().load(request.get_json(silent=True) or {})
    return _admin(partidos_service.reprogramar(partido, datos)), 200


@partidos_bp.patch("/<int:id>/arbitraje")
@requiere_staff
def actualizar_arbitraje(id):
    partido = partidos_service.obtener_o_404(id)
    datos = ArbitrajeSchema().load(request.get_json(silent=True) or {})
    return _admin(partidos_service.actualizar_arbitraje(partido, datos)), 200


# ---------- Eventos ----------

@partidos_bp.get("/<int:id>/eventos")
@requiere_staff
def obtener_eventos(id):
    partido = partidos_service.obtener_o_404(id)
    eventos = sorted(partido.eventos, key=lambda e: (e.minuto is None, e.minuto or 0, e.id))
    return jsonify(EventoPartidoSchema(many=True).dump(eventos)), 200


@partidos_bp.post("/<int:id>/eventos")
@requiere_staff
def agregar_evento(id):
    partido = partidos_service.obtener_o_404(id)
    datos = EventoGuardarSchema().load(request.get_json(silent=True) or {})
    eventos = partidos_service.agregar_evento(partido, datos)
    return jsonify(EventoPartidoSchema(many=True).dump(eventos)), 201


@partidos_bp.delete("/<int:id>/eventos/<int:evento_id>")
@requiere_staff
def eliminar_evento(id, evento_id):
    partidos_service.eliminar_evento(partidos_service.obtener_o_404(id), evento_id)
    return "", 204


# ---------- Pase de lista ----------

@partidos_bp.get("/<int:id>/pase-de-lista")
@requiere_staff
def obtener_pase_de_lista(id):
    return jsonify(partidos_service.pase_de_lista(partidos_service.obtener_o_404(id))), 200


@partidos_bp.put("/<int:id>/pase-de-lista")
@requiere_staff
def guardar_pase_de_lista(id):
    partido = partidos_service.obtener_o_404(id)
    datos = AsistenciaGuardarSchema().load(request.get_json(silent=True) or {})
    return jsonify(partidos_service.guardar_pase_de_lista(partido, datos["jugador_ids"])), 200
