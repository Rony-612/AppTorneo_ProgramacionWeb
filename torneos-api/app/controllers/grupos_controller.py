from flask import Blueprint, abort, jsonify, request

from app.data.database import db
from app.models import Grupo, Inscripcion
from app.schemas.grupo_schema import AgregarEquipoGrupoSchema, GrupoSchema, TablaGrupoSchema
from app.services import equipos_service, torneo_service
from app.utils.auth import requiere_staff

grupos_bp = Blueprint("grupos", __name__, url_prefix="/api/grupos")


def _grupo_o_404(id):
    grupo = db.session.get(Grupo, id)
    if not grupo:
        abort(404, description="Grupo no encontrado.")
    return grupo


def _grupos_fase_actual():
    fase = torneo_service.fase_actual()
    return Grupo.query.filter_by(fase_id=fase.id).order_by(Grupo.nombre).all() if fase else []


def _tabla(grupo):
    return {"grupo_id": grupo.id, "grupo": grupo.nombre, "posiciones": grupo.tabla_posiciones()}


@grupos_bp.get("")
def obtener_grupos():
    return jsonify(GrupoSchema(many=True).dump(_grupos_fase_actual())), 200


@grupos_bp.get("/posiciones")
def obtener_tablas_posiciones():
    tablas = [_tabla(g) for g in _grupos_fase_actual()]
    return jsonify(TablaGrupoSchema(many=True).dump(tablas)), 200


@grupos_bp.get("/<int:id>/posiciones")
def obtener_tabla_posiciones(id):
    return jsonify(TablaGrupoSchema().dump(_tabla(_grupo_o_404(id)))), 200


@grupos_bp.post("/<int:id>/equipos")
@requiere_staff
def agregar_equipo(id):
    grupo = _grupo_o_404(id)
    datos = AgregarEquipoGrupoSchema().load(request.get_json(silent=True) or {})
    equipo = equipos_service.obtener_o_404(datos["equipo_id"])

    activa = Inscripcion.query.filter_by(equipo_id=equipo.id, estado="activo").first()
    if activa:
        abort(409, description=f"{equipo.nombre} ya está en el grupo {activa.grupo.nombre}.")

    equipos_service.cambiar_grupo(equipo, grupo.id)
    return jsonify(GrupoSchema().dump(grupo)), 200


@grupos_bp.delete("/<int:id>/equipos/<int:equipo_id>")
@requiere_staff
def quitar_equipo(id, equipo_id):
    grupo = _grupo_o_404(id)
    inscripcion = Inscripcion.query.filter_by(grupo_id=grupo.id, equipo_id=equipo_id, estado="activo").first()
    if not inscripcion:
        abort(404, description="El equipo no está en este grupo.")
    # no se borra la inscripcion para no perder el historial de partidos
    inscripcion.estado = "retirado"
    db.session.commit()
    return "", 204
