from flask import abort

from app.data.database import db
from app.models import Equipo, EventoPartido, Grupo, Inscripcion, Jugador, PagoCancha, Partido, Roster, Disponibilidad
from app.services import torneo_service
from app.utils.errores import ReglaNegocioError


def obtener_o_404(equipo_id):
    equipo = db.session.get(Equipo, equipo_id)
    if not equipo:
        abort(404, description="Equipo no encontrado.")
    return equipo


def listar(sin_grupo=False):
    equipos = Equipo.query.order_by(Equipo.nombre).all()
    if sin_grupo:
        con_grupo = {i.equipo_id for i in Inscripcion.query.filter_by(estado="activo")}
        equipos = [e for e in equipos if e.id not in con_grupo]
    return equipos


def crear(datos):
    org = torneo_service.organizacion_actual()
    equipo = Equipo(organizacion_id=org.id)
    _asignar_datos(equipo, datos)
    db.session.add(equipo)
    db.session.flush()
    if datos.get("grupo_id"):
        _inscribir(equipo, datos["grupo_id"])
    db.session.commit()
    return equipo


def actualizar(equipo, datos):
    _asignar_datos(equipo, datos)

    grupo_nuevo = datos.get("grupo_id")
    actual = next((i for i in equipo.inscripciones if i.estado == "activo"), None)
    if actual and actual.grupo_id != grupo_nuevo:
        actual.estado = "retirado"
    if grupo_nuevo and (not actual or actual.grupo_id != grupo_nuevo):
        _inscribir(equipo, grupo_nuevo)
    db.session.commit()
    return equipo


def _asignar_datos(equipo, datos):
    equipo.nombre = datos["nombre"]
    equipo.escudo_url = datos.get("escudo_url")
    equipo.capitan = datos.get("capitan") or None
    equipo.correo_contacto = (datos.get("correo_contacto") or "").strip().lower() or None


def cambiar_grupo(equipo, grupo_id):
    actual = next((i for i in equipo.inscripciones if i.estado == "activo"), None)
    if actual:
        actual.estado = "retirado"
    _inscribir(equipo, grupo_id)
    db.session.commit()


def _inscribir(equipo, grupo_id):
    if not db.session.get(Grupo, grupo_id):
        abort(400, description="El grupo indicado no existe.")
    temporada = torneo_service.temporada_actual()
    # si ya estuvo en ese grupo antes, se reactiva la misma inscripcion
    previa = Inscripcion.query.filter_by(equipo_id=equipo.id, grupo_id=grupo_id, temporada_id=temporada.id).first()
    if previa:
        previa.estado = "activo"
    else:
        db.session.add(Inscripcion(equipo_id=equipo.id, grupo_id=grupo_id, temporada_id=temporada.id))


def eliminar(equipo):
    tiene_partidos = Partido.query.filter(
        db.or_(Partido.equipo_local_id == equipo.id, Partido.equipo_visitante_id == equipo.id)
    ).first()
    if tiene_partidos:
        raise ReglaNegocioError(
            f"No se puede eliminar {equipo.nombre}: ya tiene partidos registrados. "
            "Si ya no participa, quítalo del grupo para conservar el historial."
        )

    jugador_ids = [r.jugador_id for r in equipo.rosters]
    Roster.query.filter_by(equipo_id=equipo.id).delete()
    db.session.flush()
    for jugador_id in jugador_ids:
        borrar_jugador_si_quedo_huerfano(jugador_id)

    Inscripcion.query.filter_by(equipo_id=equipo.id).delete()
    PagoCancha.query.filter_by(equipo_id=equipo.id).delete()
    Disponibilidad.query.filter_by(equipo_id=equipo.id).delete()

    db.session.delete(equipo)
    db.session.commit()


def borrar_jugador_si_quedo_huerfano(jugador_id):
    # un jugador sin roster en ninguna temporada ya no tiene razon de existir
    if Roster.query.filter_by(jugador_id=jugador_id).count() == 0:
        EventoPartido.query.filter_by(jugador_id=jugador_id).delete()
        jugador = db.session.get(Jugador, jugador_id)
        if jugador:
            db.session.delete(jugador)


def partidos_publicados(equipo):
    from app.models import Jornada
    return (
        Partido.query.join(Jornada)
        .filter(
            Jornada.estado == "publicada",
            db.or_(Partido.equipo_local_id == equipo.id, Partido.equipo_visitante_id == equipo.id),
        )
        .order_by(Partido.fecha, Partido.hora)
        .all()
    )
