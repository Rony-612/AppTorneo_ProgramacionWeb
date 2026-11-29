from flask import Blueprint, abort, jsonify, request, url_for

from app.data.database import db
from app.models import Noticia
from app.schemas.noticia_schema import NoticiaGuardarSchema, NoticiaSchema
from app.services import torneo_service
from app.utils.auth import requiere_staff, usuario_actual

noticias_bp = Blueprint("noticias", __name__, url_prefix="/api/noticias")


def _noticia_o_404(id):
    noticia = db.session.get(Noticia, id)
    if not noticia:
        abort(404, description="Noticia no encontrada.")
    return noticia


@noticias_bp.get("")
def obtener_noticias():
    q = Noticia.query.order_by(Noticia.fecha_publicacion.desc())
    limite = request.args.get("limite", type=int)
    if limite:
        q = q.limit(limite)
    return jsonify(NoticiaSchema(many=True).dump(q.all())), 200


@noticias_bp.get("/<int:id>")
def obtener_noticia_por_id(id):
    return jsonify(NoticiaSchema().dump(_noticia_o_404(id))), 200


@noticias_bp.post("")
@requiere_staff
def crear_noticia():
    datos = NoticiaGuardarSchema().load(request.get_json(silent=True) or {})
    noticia = Noticia(
        organizacion_id=torneo_service.organizacion_actual().id,
        autor_id=usuario_actual().id,
        **datos,
    )
    db.session.add(noticia)
    db.session.commit()
    respuesta = jsonify(NoticiaSchema().dump(noticia))
    respuesta.headers["Location"] = url_for("noticias.obtener_noticia_por_id", id=noticia.id)
    return respuesta, 201


@noticias_bp.put("/<int:id>")
@requiere_staff
def actualizar_noticia(id):
    noticia = _noticia_o_404(id)
    datos = NoticiaGuardarSchema().load(request.get_json(silent=True) or {})
    noticia.titulo = datos["titulo"]
    noticia.contenido = datos["contenido"]
    db.session.commit()
    return jsonify(NoticiaSchema().dump(noticia)), 200


@noticias_bp.delete("/<int:id>")
@requiere_staff
def eliminar_noticia(id):
    db.session.delete(_noticia_o_404(id))
    db.session.commit()
    return "", 204
