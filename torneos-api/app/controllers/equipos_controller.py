from flask import Blueprint, jsonify, request, url_for

from app.schemas.equipo_schema import CAMPOS_PRIVADOS_EQUIPO, EquipoGuardarSchema, EquipoSchema
from app.schemas.jugador_schema import CAMPOS_PRIVADOS_JUGADOR, JugadorSchema
from app.schemas.partido_schema import PartidoResumenSchema
from app.services import equipos_service, jugadores_service
from app.utils.auth import es_staff, requiere_staff

equipos_bp = Blueprint("equipos", __name__, url_prefix="/api/equipos")


def _schema(**kwargs):
    # el correo del capitan solo lo ve el staff
    return EquipoSchema(exclude=() if es_staff() else CAMPOS_PRIVADOS_EQUIPO, **kwargs)


@equipos_bp.get("")
def obtener_equipos():
    # ?sinGrupo=true lo usa el admin para llenar el select de "agregar a grupo"
    sin_grupo = request.args.get("sinGrupo", "false").lower() == "true"
    equipos = equipos_service.listar(sin_grupo=sin_grupo)
    return jsonify(_schema(many=True).dump(equipos)), 200


@equipos_bp.get("/<int:id>")
def obtener_equipo_por_id(id):
    equipo = equipos_service.obtener_o_404(id)
    partidos = equipos_service.partidos_publicados(equipo)

    respuesta = _schema().dump(equipo)
    respuesta["jugadores"] = JugadorSchema(many=True, exclude=CAMPOS_PRIVADOS_JUGADOR + ("equipo",)).dump(
        jugadores_service.listar(equipo_id=equipo.id)
    )
    respuesta["proximos"] = PartidoResumenSchema(many=True).dump([p for p in partidos if p.estado in ("programado", "reprogramado")])
    respuesta["jugados"] = PartidoResumenSchema(many=True).dump([p for p in partidos if p.estado == "jugado"])
    return jsonify(respuesta), 200


@equipos_bp.post("")
@requiere_staff
def crear_equipo():
    datos = EquipoGuardarSchema().load(request.get_json(silent=True) or {})
    equipo = equipos_service.crear(datos)
    respuesta = jsonify(EquipoSchema().dump(equipo))
    respuesta.headers["Location"] = url_for("equipos.obtener_equipo_por_id", id=equipo.id)
    return respuesta, 201


@equipos_bp.put("/<int:id>")
@requiere_staff
def actualizar_equipo(id):
    equipo = equipos_service.obtener_o_404(id)
    datos = EquipoGuardarSchema().load(request.get_json(silent=True) or {})
    equipo = equipos_service.actualizar(equipo, datos)
    return jsonify(EquipoSchema().dump(equipo)), 200


@equipos_bp.delete("/<int:id>")
@requiere_staff
def eliminar_equipo(id):
    equipo = equipos_service.obtener_o_404(id)
    equipos_service.eliminar(equipo)
    return "", 204
