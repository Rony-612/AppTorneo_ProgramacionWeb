"""Pagos de cancha, arbitrajes y disponibilidad de los equipos."""
from datetime import datetime, timedelta

from app.data.database import db
from app.models import Disponibilidad, Equipo, PagoCancha, Partido
from app.services import torneo_service
from app.services.jornada_grid import DIAS_GRID, HORAS_GRID, hora_fin


# ---------- Pagos de cancha ----------

def pago_cancha_de(equipo):
    """Cada equipo tiene un registro con sus 4 pagos; se crea la primera vez que se consulta."""
    temporada = torneo_service.temporada_actual()
    pago = PagoCancha.query.filter_by(equipo_id=equipo.id, temporada_id=temporada.id).first()
    if not pago:
        pago = PagoCancha(equipo_id=equipo.id, temporada_id=temporada.id)
        db.session.add(pago)
        db.session.flush()
    return pago


def listar_pagos_cancha():
    pagos = [pago_cancha_de(e) for e in Equipo.query.order_by(Equipo.nombre).all()]
    db.session.commit()
    return pagos


def actualizar_pago_cancha(equipo, datos):
    pago = pago_cancha_de(equipo)
    for campo in ("pago_1", "pago_2", "pago_3", "pago_4"):
        setattr(pago, campo, datos[campo])
    db.session.commit()
    return pago


# ---------- Arbitrajes ----------

def resumen_arbitrajes(equipo_id=None):
    """Cada partido genera dos cobros de arbitraje (uno por equipo)."""
    partidos = Partido.query.all()
    pagados = sum(p.arbitraje_pagado_local for p in partidos) + sum(p.arbitraje_pagado_visitante for p in partidos)
    filtrados = partidos
    if equipo_id:
        filtrados = [p for p in partidos if equipo_id in (p.equipo_local_id, p.equipo_visitante_id)]
    return {
        "total_cobros": len(partidos) * 2,
        "pagados": pagados,
        "partidos": sorted(filtrados, key=lambda p: (p.fecha, p.hora)),
    }


# ---------- Disponibilidad ----------

def lunes_de(fecha):
    return fecha - timedelta(days=fecha.weekday())


def disponibilidad_semana(semana):
    temporada = torneo_service.temporada_actual()
    filas = Disponibilidad.query.filter_by(temporada_id=temporada.id, semana=semana).all()
    por_equipo = {}
    for d in filas:
        por_equipo.setdefault(d.equipo_id, []).append({"dia": d.dia_semana, "hora": d.hora_inicio.strftime("%H:%M")})

    orden = {(dia, hora): i for i, (dia, hora) in enumerate((d, h) for d in DIAS_GRID for h in HORAS_GRID)}
    return [
        {
            "equipo": {"id": e.id, "nombre": e.nombre},
            "slots": sorted(por_equipo.get(e.id, []), key=lambda s: orden.get((s["dia"], s["hora"]), 99)),
        }
        for e in Equipo.query.order_by(Equipo.nombre).all()
    ]


def guardar_disponibilidad(equipo, semana, slots):
    """Reemplaza la disponibilidad del equipo en esa semana."""
    temporada = torneo_service.temporada_actual()
    Disponibilidad.query.filter_by(equipo_id=equipo.id, temporada_id=temporada.id, semana=semana).delete()
    unicos = {(s["dia"], s["hora"]) for s in slots}
    db.session.add_all([
        Disponibilidad(
            equipo_id=equipo.id, temporada_id=temporada.id, semana=semana, dia_semana=dia,
            hora_inicio=datetime.strptime(hora, "%H:%M").time(),
            hora_fin=datetime.strptime(hora_fin(hora), "%H:%M").time(),
        )
        for dia, hora in unicos
    ])
    db.session.commit()
