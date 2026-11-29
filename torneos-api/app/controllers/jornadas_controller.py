from flask import Blueprint, abort, jsonify, request, send_file, url_for

from app.schemas.jornada_schema import (
    GenerarJornadaSchema, JornadaConGridSchema, JornadaGuardarSchema, slots_libres,
)
from app.services import jornada_service, torneo_service
from app.services.jornada_grid import construir_grid
from app.services.pdf_service import generar_pdf_jornada
from app.utils.auth import es_staff, requiere_staff, usuario_actual, vista_admin

jornadas_bp = Blueprint("jornadas", __name__, url_prefix="/api/jornadas")


def _jornada_visible_o_404(id):
    jornada = jornada_service.obtener_o_404(id)
    # las jornadas en borrador no existen para el publico
    if jornada.estado != "publicada" and not es_staff():
        abort(404, description="Jornada no encontrada.")
    return jornada


def _respuesta_creada(jornada, extra=None):
    cuerpo = JornadaConGridSchema().dump(jornada)
    cuerpo.update(extra or {})
    respuesta = jsonify(cuerpo)
    respuesta.headers["Location"] = url_for("jornadas.obtener_jornada_por_id", id=jornada.id)
    return respuesta, 201


@jornadas_bp.get("")
def obtener_jornadas():
    # publico: jornadas publicadas de la fase de grupos; ?admin=true (panel): todas, incluidas las de llaves
    jornadas = jornada_service.listar(solo_publicadas=not vista_admin())
    return jsonify(JornadaConGridSchema(many=True).dump(jornadas)), 200


@jornadas_bp.get("/<int:id>")
def obtener_jornada_por_id(id):
    return jsonify(JornadaConGridSchema().dump(_jornada_visible_o_404(id))), 200


@jornadas_bp.get("/<int:id>/horarios-libres")
@requiere_staff
def obtener_horarios_libres(id):
    """Celdas vacias del grid, para reprogramar un pendiente en esta jornada."""
    jornada = jornada_service.obtener_o_404(id)
    excluir = request.args.get("excluirPartidoId", type=int)
    return jsonify(slots_libres(construir_grid(jornada, excluir_partido_id=excluir))), 200


@jornadas_bp.get("/<int:id>/pdf")
@requiere_staff
def descargar_pdf(id):
    """Hoja para el arbitro: calendario de la jornada y roster de cada equipo."""
    jornada = jornada_service.obtener_o_404(id)
    temporada = torneo_service.temporada_actual()
    buffer = generar_pdf_jornada(jornada, construir_grid(jornada), temporada.id if temporada else None)
    return send_file(
        buffer, mimetype="application/pdf", as_attachment=True,
        download_name=f"jornada_{jornada.numero}_arbitros.pdf",
    )


@jornadas_bp.post("")
@requiere_staff
def crear_jornada():
    datos = JornadaGuardarSchema().load(request.get_json(silent=True) or {})
    return _respuesta_creada(jornada_service.crear_siguiente(datos.get("fecha_referencia")))


@jornadas_bp.post("/generar")
@requiere_staff
def generar_jornada():
    """Arma la jornada de la semana con los enfrentamientos que faltan. Si ya
    hay un borrador, le agrega los partidos en vez de crear otra jornada."""
    datos = GenerarJornadaSchema().load(request.get_json(silent=True) or {})
    jornada, partidos, usando_pendientes = jornada_service.generar(datos.get("semana"))
    return _respuesta_creada(jornada, {"partidosAgregados": len(partidos), "usandoPendientes": usando_pendientes})


@jornadas_bp.put("/<int:id>")
@requiere_staff
def actualizar_jornada(id):
    jornada = jornada_service.obtener_o_404(id)
    datos = JornadaGuardarSchema().load(request.get_json(silent=True) or {})
    return jsonify(JornadaConGridSchema().dump(jornada_service.actualizar(jornada, datos))), 200


@jornadas_bp.post("/<int:id>/publicar")
@requiere_staff
def publicar_jornada(id):
    jornada = jornada_service.publicar_jornada(id, usuario_actual())
    return jsonify(JornadaConGridSchema().dump(jornada)), 200


@jornadas_bp.delete("/<int:id>")
@requiere_staff
def eliminar_jornada(id):
    jornada_service.eliminar(jornada_service.obtener_o_404(id))
    return "", 204
