from flask import Blueprint, abort, jsonify, request, url_for

from app.data.database import db
from app.models import ObjetoPerdido
from app.schemas.administracion_schema import AvisoSchema
from app.services import torneo_service
from app.utils.auth import requiere_staff, vista_admin

# Avisos de objetos perdidos
avisos_bp = Blueprint("avisos", __name__, url_prefix="/api/avisos")


def _aviso_o_404(id):
    aviso = db.session.get(ObjetoPerdido, id)
    if not aviso:
        abort(404, description="Aviso no encontrado.")
    return aviso


@avisos_bp.get("")
def obtener_avisos():
    # ?admin=true (panel) incluye los ya resueltos
    q = ObjetoPerdido.query
    if not vista_admin():
        q = q.filter_by(resuelto=False)
    avisos = q.order_by(ObjetoPerdido.fecha_reporte.desc()).all()
    return jsonify(AvisoSchema(many=True).dump(avisos)), 200


@avisos_bp.get("/<int:id>")
def obtener_aviso_por_id(id):
    return jsonify(AvisoSchema().dump(_aviso_o_404(id))), 200


@avisos_bp.post("")
@requiere_staff
def crear_aviso():
    datos = AvisoSchema().load(request.get_json(silent=True) or {})
    aviso = ObjetoPerdido(organizacion_id=torneo_service.organizacion_actual().id, **datos)
    db.session.add(aviso)
    db.session.commit()
    respuesta = jsonify(AvisoSchema().dump(aviso))
    respuesta.headers["Location"] = url_for("avisos.obtener_aviso_por_id", id=aviso.id)
    return respuesta, 201


@avisos_bp.put("/<int:id>")
@requiere_staff
def actualizar_aviso(id):
    aviso = _aviso_o_404(id)
    datos = AvisoSchema().load(request.get_json(silent=True) or {})
    for campo, valor in datos.items():
        setattr(aviso, campo, valor)
    db.session.commit()
    return jsonify(AvisoSchema().dump(aviso)), 200


@avisos_bp.patch("/<int:id>/resolver")
@requiere_staff
def resolver_aviso(id):
    aviso = _aviso_o_404(id)
    aviso.resuelto = True
    db.session.commit()
    return jsonify(AvisoSchema().dump(aviso)), 200


@avisos_bp.delete("/<int:id>")
@requiere_staff
def eliminar_aviso(id):
    db.session.delete(_aviso_o_404(id))
    db.session.commit()
    return "", 204
