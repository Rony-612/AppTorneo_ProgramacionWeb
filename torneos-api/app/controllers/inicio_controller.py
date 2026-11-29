from flask import Blueprint, jsonify

from app.models import Jornada, Noticia, Partido
from app.schemas.estadistica_schema import GoleadorSchema
from app.schemas.jornada_schema import JornadaSchema
from app.schemas.noticia_schema import NoticiaSchema
from app.schemas.partido_schema import PartidoResumenSchema
from app.services import estadisticas_service, torneo_service

inicio_bp = Blueprint("inicio", __name__, url_prefix="/api/inicio")


@inicio_bp.get("")
def obtener_resumen():
    """Todo lo que necesita la pagina de inicio en una sola peticion."""
    torneo = torneo_service.torneo_actual()
    fase = torneo_service.fase_actual()
    jornada_actual, proximos, ultimos = None, [], []

    if fase:
        publicados = Partido.query.join(Jornada).filter(Jornada.fase_id == fase.id, Jornada.estado == "publicada")
        jornada_actual = (
            Jornada.query.filter_by(fase_id=fase.id, estado="publicada").order_by(Jornada.numero.desc()).first()
        )
        proximos = publicados.filter(Partido.estado == "programado").order_by(Partido.fecha, Partido.hora).limit(5).all()
        ultimos = publicados.filter(Partido.estado == "jugado").order_by(Partido.fecha.desc()).limit(5).all()

    goleadores = estadisticas_service.tabla_goleadores(fase.id if fase else None, limite=5)
    noticias = Noticia.query.order_by(Noticia.fecha_publicacion.desc()).limit(3).all()

    return jsonify({
        "torneo": torneo.nombre if torneo else None,
        "jornadaActual": JornadaSchema().dump(jornada_actual) if jornada_actual else None,
        "proximos": PartidoResumenSchema(many=True).dump(proximos),
        "ultimos": PartidoResumenSchema(many=True).dump(ultimos),
        "goleadores": GoleadorSchema(many=True).dump(goleadores),
        "noticias": NoticiaSchema(many=True).dump(noticias),
    }), 200
