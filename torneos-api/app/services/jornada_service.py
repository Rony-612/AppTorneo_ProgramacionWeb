from flask import abort

from app.data.database import db
from app.models import Asistencia, EventoPartido, Jornada
from app.services import calendario_service, notificacion_service, torneo_service
from app.utils.errores import ReglaNegocioError


class JornadaYaPublicadaError(ReglaNegocioError):
    pass


def obtener_o_404(jornada_id):
    jornada = db.session.get(Jornada, jornada_id)
    if not jornada:
        abort(404, description="Jornada no encontrada.")
    return jornada


def listar(solo_publicadas=True):
    q = Jornada.query
    if solo_publicadas:
        # el publico solo ve el calendario de la fase de grupos
        fase = torneo_service.fase_actual()
        if not fase:
            return []
        return q.filter_by(fase_id=fase.id, estado="publicada").order_by(Jornada.numero).all()
    from app.models import Fase
    return q.join(Fase).order_by(Fase.orden, Jornada.numero).all()


def crear_siguiente(fecha_referencia=None):
    """Crea la siguiente jornada de la fase de grupos en borrador. Solo puede
    haber un borrador a la vez para no perder la cuenta de los numeros."""
    fase = torneo_service.fase_actual()
    if not fase:
        raise ReglaNegocioError("No hay una fase de grupos configurada.")
    borrador = Jornada.query.filter_by(fase_id=fase.id, estado="borrador").first()
    if borrador:
        raise ReglaNegocioError(f"Ya existe la Jornada {borrador.numero} en borrador; publícala antes de crear otra.")
    ultima = Jornada.query.filter_by(fase_id=fase.id).order_by(Jornada.numero.desc()).first()
    return crear_jornada(fase.id, (ultima.numero + 1) if ultima else 1, fecha_referencia)


def crear_jornada(fase_id, numero, fecha_referencia=None):
    jornada = Jornada(fase_id=fase_id, numero=numero, fecha_referencia=fecha_referencia, estado="borrador")
    db.session.add(jornada)
    db.session.commit()
    return jornada


def actualizar(jornada, datos):
    jornada.fecha_referencia = datos.get("fecha_referencia")
    db.session.commit()
    return jornada


def publicar_jornada(jornada_id, usuario):
    jornada = obtener_o_404(jornada_id)
    if jornada.estado == "publicada":
        raise JornadaYaPublicadaError("Esta jornada ya fue publicada.")
    if not jornada.partidos:
        raise ReglaNegocioError("La jornada no tiene partidos, agrega al menos uno antes de publicarla.")
    jornada.publicar(usuario)
    db.session.commit()
    notificacion_service.notificar_publicacion_jornada(jornada)
    return jornada


def eliminar(jornada):
    if jornada.estado != "borrador":
        raise ReglaNegocioError("Solo se pueden eliminar jornadas en borrador.")
    for partido in list(jornada.partidos):
        EventoPartido.query.filter_by(partido_id=partido.id).delete()
        Asistencia.query.filter_by(partido_id=partido.id).delete()
        db.session.delete(partido)
    db.session.delete(jornada)
    db.session.commit()


def generar(semana=None):
    """Arma automaticamente la jornada de la semana. Regresa (jornada, partidos, usando_pendientes)."""
    fase = torneo_service.fase_actual()
    temporada = torneo_service.temporada_actual()
    if not fase or not temporada:
        raise ReglaNegocioError("No hay fase o temporada configurada.")
    jornada, partidos, usando_pendientes = calendario_service.generar_propuesta_jornada(
        fase.id, temporada.id, fecha_base=semana
    )
    if jornada is None:
        raise ReglaNegocioError("No hay partidos nuevos ni pendientes por programar: la fase de grupos ya está completa.")
    return jornada, partidos, usando_pendientes
