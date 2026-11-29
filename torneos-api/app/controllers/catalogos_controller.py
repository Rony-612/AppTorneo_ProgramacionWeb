from flask import Blueprint, abort, jsonify, request, url_for

from app.data.database import db
from app.models import Arbitro, Cancha, Partido
from app.schemas.administracion_schema import ArbitroSchema, CanchaSchema
from app.services import torneo_service
from app.utils.auth import requiere_staff
from app.utils.errores import ReglaNegocioError

catalogos_bp = Blueprint("catalogos", __name__, url_prefix="/api/catalogos")

# Canchas y arbitros comparten exactamente el mismo CRUD, solo cambia el modelo
CATALOGOS = {
    "canchas": {"modelo": Cancha, "schema": CanchaSchema, "fk": Partido.cancha_id, "nombre": "La cancha"},
    "arbitros": {"modelo": Arbitro, "schema": ArbitroSchema, "fk": Partido.arbitro_id, "nombre": "El árbitro"},
}


def _catalogo(tipo):
    if tipo not in CATALOGOS:
        abort(404, description="Catálogo no encontrado.")
    return CATALOGOS[tipo]


def _registro_o_404(cfg, id):
    registro = db.session.get(cfg["modelo"], id)
    if not registro:
        abort(404, description=f"{cfg['nombre']} no existe.")
    return registro


@catalogos_bp.get("/<tipo>")
def obtener_catalogo(tipo):
    cfg = _catalogo(tipo)
    registros = cfg["modelo"].query.order_by(cfg["modelo"].nombre).all()
    return jsonify(cfg["schema"](many=True).dump(registros)), 200


@catalogos_bp.get("/<tipo>/<int:id>")
def obtener_por_id(tipo, id):
    cfg = _catalogo(tipo)
    return jsonify(cfg["schema"]().dump(_registro_o_404(cfg, id))), 200


@catalogos_bp.post("/<tipo>")
@requiere_staff
def crear(tipo):
    cfg = _catalogo(tipo)
    datos = cfg["schema"]().load(request.get_json(silent=True) or {})
    registro = cfg["modelo"](organizacion_id=torneo_service.organizacion_actual().id, **datos)
    db.session.add(registro)
    db.session.commit()
    respuesta = jsonify(cfg["schema"]().dump(registro))
    respuesta.headers["Location"] = url_for("catalogos.obtener_por_id", tipo=tipo, id=registro.id)
    return respuesta, 201


@catalogos_bp.put("/<tipo>/<int:id>")
@requiere_staff
def actualizar(tipo, id):
    cfg = _catalogo(tipo)
    registro = _registro_o_404(cfg, id)
    datos = cfg["schema"]().load(request.get_json(silent=True) or {})
    for campo, valor in datos.items():
        setattr(registro, campo, valor)
    db.session.commit()
    return jsonify(cfg["schema"]().dump(registro)), 200


@catalogos_bp.delete("/<tipo>/<int:id>")
@requiere_staff
def eliminar(tipo, id):
    cfg = _catalogo(tipo)
    registro = _registro_o_404(cfg, id)
    if Partido.query.filter(cfg["fk"] == registro.id).first():
        raise ReglaNegocioError(f"{cfg['nombre']} ya tiene partidos asignados, no se puede eliminar.")
    db.session.delete(registro)
    db.session.commit()
    return "", 204
