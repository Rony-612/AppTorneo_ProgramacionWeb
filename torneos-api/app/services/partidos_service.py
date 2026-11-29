from datetime import datetime

from flask import abort

from app.data.database import db
from app.models import (
    Arbitro, Asistencia, Cancha, Equipo, EventoPartido, Inscripcion, Jornada, Partido, Roster,
)
from app.services import jornada_service, notificacion_service, torneo_service
from app.services.jornada_grid import fechas_semana
from app.utils.errores import ReglaNegocioError


def obtener_o_404(partido_id):
    partido = db.session.get(Partido, partido_id)
    if not partido:
        abort(404, description="Partido no encontrado.")
    return partido


def listar(solo_publicados=True, estado=None, jornada_id=None, equipo_id=None, limite=None):
    q = Partido.query.join(Jornada)
    if solo_publicados:
        q = q.filter(Jornada.estado == "publicada")
        fase = torneo_service.fase_actual()
        if fase:
            q = q.filter(Jornada.fase_id == fase.id)
    if estado:
        q = q.filter(Partido.estado == estado)
    if jornada_id:
        q = q.filter(Partido.jornada_id == jornada_id)
    if equipo_id:
        q = q.filter(db.or_(Partido.equipo_local_id == equipo_id, Partido.equipo_visitante_id == equipo_id))

    if estado == "jugado":
        q = q.order_by(Partido.fecha.desc(), Partido.hora.desc())
    else:
        q = q.order_by(Partido.fecha, Partido.hora)
    if limite:
        q = q.limit(limite)
    return q.all()


# ---------- Alta / edicion ----------

def crear(datos):
    jornada = jornada_service.obtener_o_404(datos["jornada_id"])
    partido = Partido(jornada_id=jornada.id, estado="programado")
    _asignar_datos(partido, jornada, datos)
    db.session.add(partido)
    db.session.commit()
    return partido


def actualizar(partido, datos):
    jornada = jornada_service.obtener_o_404(datos["jornada_id"])
    _asignar_datos(partido, jornada, datos)
    db.session.commit()
    return partido


def _asignar_datos(partido, jornada, datos):
    # primero que existan las referencias (400) y despues las reglas del torneo (409)
    local = _equipo_o_400(datos["equipo_local_id"])
    visitante = _equipo_o_400(datos["equipo_visitante_id"])
    cancha_id = _catalogo_id(Cancha, datos.get("cancha_id"), "La cancha indicada no existe.")
    arbitro_id = _catalogo_id(Arbitro, datos.get("arbitro_id"), "El árbitro indicado no existe.")

    if jornada.fase.tipo == "grupos":
        _validar_mismo_grupo(local, visitante)
        _validar_no_repetido(jornada.fase_id, local, visitante, partido.id)
    _validar_horario_libre(datos["fecha"], datos["hora"], partido.id)

    partido.jornada_id = jornada.id
    partido.equipo_local_id = local.id
    partido.equipo_visitante_id = visitante.id
    partido.fecha = datos["fecha"]
    partido.hora = datos["hora"]
    partido.cancha_id = cancha_id
    partido.arbitro_id = arbitro_id
    partido.nota = datos.get("nota") or None


def _equipo_o_400(equipo_id):
    equipo = db.session.get(Equipo, equipo_id)
    if not equipo:
        abort(400, description=f"El equipo {equipo_id} no existe.")
    return equipo


def _catalogo_id(modelo, valor, mensaje_no_existe):
    # si no se manda, se usa el primero registrado (el torneo solo tiene una cancha y un arbitro)
    if valor is None:
        primero = modelo.query.first()
        return primero.id if primero else None
    if not db.session.get(modelo, valor):
        abort(400, description=mensaje_no_existe)
    return valor


def _grupo_activo(equipo):
    inscripcion = Inscripcion.query.filter_by(equipo_id=equipo.id, estado="activo").first()
    return inscripcion.grupo_id if inscripcion else None


def _validar_mismo_grupo(local, visitante):
    grupo_local = _grupo_activo(local)
    if grupo_local is None or grupo_local != _grupo_activo(visitante):
        raise ReglaNegocioError(f"{local.nombre} y {visitante.nombre} no están en el mismo grupo.")


def _validar_no_repetido(fase_id, local, visitante, partido_id):
    repetido = (
        Partido.query.join(Jornada)
        .filter(
            Jornada.fase_id == fase_id,
            Partido.id != partido_id,
            db.or_(
                db.and_(Partido.equipo_local_id == local.id, Partido.equipo_visitante_id == visitante.id),
                db.and_(Partido.equipo_local_id == visitante.id, Partido.equipo_visitante_id == local.id),
            ),
        )
        .first()
    )
    if repetido:
        raise ReglaNegocioError(
            f"{local.nombre} y {visitante.nombre} ya se enfrentaron en esta fase (Jornada {repetido.jornada.numero})."
        )


def _validar_horario_libre(fecha, hora, partido_id):
    # una sola cancha: no puede haber dos partidos a la misma hora
    ocupado = Partido.query.filter(
        Partido.fecha == fecha, Partido.hora == hora,
        Partido.estado != "suspendido", Partido.id != partido_id,
    ).first()
    if ocupado:
        raise ReglaNegocioError(
            f"Ya hay un partido ese día a esa hora: {ocupado.equipo_local.nombre} vs {ocupado.equipo_visitante.nombre}."
        )


def eliminar(partido):
    EventoPartido.query.filter_by(partido_id=partido.id).delete()
    Asistencia.query.filter_by(partido_id=partido.id).delete()
    db.session.delete(partido)
    db.session.commit()


# ---------- Resultado / estado ----------

def registrar_resultado(partido, datos):
    if partido.estado == "suspendido":
        raise ReglaNegocioError("El partido está suspendido; reprográmalo antes de registrar el resultado.")
    partido.resultado_local = datos["resultado_local"]
    partido.resultado_visitante = datos["resultado_visitante"]
    partido.estado = "jugado"
    db.session.commit()
    notificacion_service.notificar_resultado(partido)
    return partido


def suspender(partido, nota=None):
    if partido.estado == "jugado":
        raise ReglaNegocioError("No se puede suspender un partido que ya se jugó.")
    partido.estado = "suspendido"
    partido.resultado_local = None
    partido.resultado_visitante = None
    partido.nota = nota or partido.nota or "Partido suspendido, pendiente de reprogramar."
    db.session.commit()
    notificacion_service.notificar_suspension(partido)
    return partido


def reprogramar(partido, datos):
    """Mueve un partido suspendido a un horario libre de cualquier jornada."""
    if partido.estado != "suspendido":
        raise ReglaNegocioError("Solo se pueden reprogramar partidos suspendidos.")
    jornada = jornada_service.obtener_o_404(datos["jornada_id"])
    referencia = jornada.fecha_referencia or (jornada.partidos[0].fecha if jornada.partidos else None)
    if not referencia:
        raise ReglaNegocioError("La jornada no tiene semana asignada; edítala y ponle fecha de referencia.")

    fecha = fechas_semana(referencia)[datos["dia"]]
    hora = datetime.strptime(datos["hora"], "%H:%M").time()
    _validar_horario_libre(fecha, hora, partido.id)

    partido.jornada_id = jornada.id
    partido.fecha = fecha
    partido.hora = hora
    partido.estado = "programado"
    partido.nota = None
    partido.recordatorio_dia_antes_enviado = False
    partido.recordatorio_hora_antes_enviado = False
    db.session.commit()
    notificacion_service.notificar_reprogramacion(partido)
    return partido


def actualizar_arbitraje(partido, datos):
    partido.arbitraje_pagado_local = datos["arbitraje_pagado_local"]
    partido.arbitraje_pagado_visitante = datos["arbitraje_pagado_visitante"]
    if datos.get("costo_arbitraje") is not None:
        partido.costo_arbitraje = datos["costo_arbitraje"]
    db.session.commit()
    return partido


# ---------- Eventos (goles, tarjetas) y pase de lista ----------

def _equipo_del_jugador(partido, jugador_id):
    """Regresa el id del equipo (local o visitante) al que pertenece el jugador
    en la temporada actual, o lanza 400 si no juega en ninguno de los dos."""
    temporada = torneo_service.temporada_actual()
    roster = Roster.query.filter(
        Roster.jugador_id == jugador_id,
        Roster.temporada_id == temporada.id,
        Roster.equipo_id.in_([partido.equipo_local_id, partido.equipo_visitante_id]),
    ).first()
    if not roster:
        abort(400, description=f"El jugador {jugador_id} no pertenece a ninguno de los dos equipos.")
    return roster.equipo_id


def agregar_evento(partido, datos):
    equipo_id = _equipo_del_jugador(partido, datos["jugador_id"])
    eventos = [
        EventoPartido(
            partido_id=partido.id, jugador_id=datos["jugador_id"], equipo_id=equipo_id,
            tipo_evento=datos["tipo_evento"], minuto=datos.get("minuto"),
        )
        for _ in range(datos["cantidad"])
    ]
    db.session.add_all(eventos)
    db.session.commit()
    return eventos


def eliminar_evento(partido, evento_id):
    evento = EventoPartido.query.filter_by(id=evento_id, partido_id=partido.id).first()
    if not evento:
        abort(404, description="Evento no encontrado.")
    db.session.delete(evento)
    db.session.commit()


def pase_de_lista(partido):
    temporada = torneo_service.temporada_actual()
    presentes = {a.jugador_id for a in partido.asistencias}

    def lado(equipo):
        rosters = Roster.query.filter_by(equipo_id=equipo.id, temporada_id=temporada.id).all()
        return {
            "equipo": {"id": equipo.id, "nombre": equipo.nombre},
            "jugadores": [
                {
                    "id": r.jugador_id, "nombre": r.jugador.nombre, "numeroPlayera": r.numero_playera,
                    "asistio": r.jugador_id in presentes,
                }
                for r in sorted(rosters, key=lambda r: (r.numero_playera is None, r.numero_playera or 0, r.jugador.nombre))
            ],
        }

    return {"local": lado(partido.equipo_local), "visitante": lado(partido.equipo_visitante)}


def guardar_pase_de_lista(partido, jugador_ids):
    # se valida todo antes de borrar lo que ya estaba
    equipos = {jid: _equipo_del_jugador(partido, jid) for jid in set(jugador_ids)}
    Asistencia.query.filter_by(partido_id=partido.id).delete()
    db.session.add_all([
        Asistencia(partido_id=partido.id, jugador_id=jid, equipo_id=equipo_id)
        for jid, equipo_id in equipos.items()
    ])
    db.session.commit()
    return pase_de_lista(partido)
