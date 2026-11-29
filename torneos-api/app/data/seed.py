"""Datos iniciales del Torneo Interno de Futbol DCEA."""
from datetime import date, datetime, time, timedelta

from app.data.database import db
from app.models import (
    Arbitro, Cancha, Categoria, Deporte, Disponibilidad, Equipo, EventoPartido, Fase, Grupo,
    Inscripcion, Jornada, Jugador, Noticia, Organizacion, PagoCancha, Partido, Roster,
    Temporada, Torneo, Usuario,
)

EQUIPOS_A = ["Contadores FC", "Mercadotecnia United", "Finanzas FC", "Economía Real", "Gestión Deportivo", "Negocios United"]
EQUIPOS_B = ["Aduanas FC", "Recursos Humanos", "Impuestos United", "Comercio Real", "Innovación FC", "Emprende United"]
LICENCIATURAS = ["LCI", "LRI", "LMKT", "LCF", "LNI", "LAE", "LTUR", "LGE"]
CAPITANES = [
    "Luis Hernández", "Diego Ramírez", "Andrés Torres", "Jorge Méndez", "Carlos Ruiz", "Iván Navarro",
    "Mario Castillo", "Raúl Ortega", "Emilio Vargas", "Sergio Luna", "Pablo Rojas", "Héctor Salinas",
]


def _vaciar_tablas():
    tablas = db.metadata.sorted_tables
    if db.engine.dialect.name == "postgresql":
        # RESTART IDENTITY para que los ids vuelvan a empezar en 1
        nombres = ", ".join(f'"{t.name}"' for t in tablas)
        db.session.execute(db.text(f"TRUNCATE {nombres} RESTART IDENTITY CASCADE"))
    else:
        # en orden inverso para no romper llaves foraneas
        for tabla in reversed(tablas):
            db.session.execute(tabla.delete())
    db.session.commit()


def _estructura_torneo(nombre_org, nombre_torneo, nombre_temporada, nombre_categoria):
    org = Organizacion(nombre=nombre_org)
    db.session.add(org)
    db.session.flush()

    deporte = Deporte(nombre="Fútbol", reglas={"duracion_min": 60, "eventos": ["gol", "asistencia", "tarjeta_amarilla", "tarjeta_roja"]})
    db.session.add(deporte)
    db.session.flush()

    torneo = Torneo(organizacion_id=org.id, deporte_id=deporte.id, nombre=nombre_torneo, formato="grupos")
    db.session.add(torneo)
    db.session.flush()

    temporada = Temporada(torneo_id=torneo.id, nombre=nombre_temporada, fecha_inicio=date.today(), estado="en_curso")
    db.session.add(temporada)
    db.session.flush()

    categoria = Categoria(temporada_id=temporada.id, nombre=nombre_categoria)
    db.session.add(categoria)
    db.session.flush()

    fase = Fase(categoria_id=categoria.id, tipo="grupos", nombre="Fase de grupos", orden=1)
    db.session.add(fase)
    db.session.flush()

    grupo_a = Grupo(fase_id=fase.id, nombre="A")
    grupo_b = Grupo(fase_id=fase.id, nombre="B")
    db.session.add_all([grupo_a, grupo_b])
    db.session.flush()
    return org, temporada, fase, grupo_a, grupo_b


def crear_torneo_vacio(datos):
    org, *_ = _estructura_torneo(datos["organizacion"], datos["torneo"], datos["temporada"], datos["categoria"])
    db.session.add(Cancha(organizacion_id=org.id, nombre=datos["cancha"]))
    db.session.add(Arbitro(organizacion_id=org.id, nombre=datos["arbitro"]))
    admin = Usuario(nombre=datos["admin_nombre"], email=datos["admin_email"].strip().lower(), rol="organizador")
    admin.set_password(datos["admin_password"])
    db.session.add(admin)
    db.session.commit()


def cargar_datos_ejemplo():
    _vaciar_tablas()

    org, temporada, fase, grupo_a, grupo_b = _estructura_torneo(
        "DCEA - Universidad de Guanajuato", "Torneo Interno DCEA 2026", "2026-A", "Varonil libre"
    )
    temporada.fecha_inicio = date(2026, 8, 1)
    temporada.fecha_fin = date(2026, 12, 1)

    # Solo hay una cancha y un arbitro: los partidos se juegan martes,
    # miercoles y jueves de 10:00 a 16:00, uno a la vez.
    cancha = Cancha(organizacion_id=org.id, nombre="Cancha Central - Campus Marfil", ubicacion="Marfil")
    arbitro = Arbitro(organizacion_id=org.id, nombre="Juan Pérez", contacto="juan.perez@example.com")
    db.session.add_all([cancha, arbitro])

    organizadora = Usuario(nombre="Organizadora DCEA", email="organizadora@dcea.ugto.mx", rol="organizador")
    organizadora.set_password("admin123")
    db.session.add(organizadora)
    db.session.flush()

    def crear_equipo(nombre, grupo, idx):
        equipo = Equipo(
            organizacion_id=org.id, nombre=nombre,
            capitan=CAPITANES[idx - 1], correo_contacto=f"capitan{idx}@dcea.ugto.mx",
        )
        db.session.add(equipo)
        db.session.flush()
        db.session.add(Inscripcion(equipo_id=equipo.id, grupo_id=grupo.id, temporada_id=temporada.id))
        for i in range(1, 9):
            jugador = Jugador(nombre=f"Jugador {idx}-{i}")
            db.session.add(jugador)
            db.session.flush()
            db.session.add(Roster(
                jugador_id=jugador.id, equipo_id=equipo.id, temporada_id=temporada.id,
                numero_playera=i, nua=f"{idx}{i:02d}{idx}45",
                licenciatura=LICENCIATURAS[(idx + i) % len(LICENCIATURAS)],
            ))
        return equipo

    equipos_a = [crear_equipo(n, grupo_a, i + 1) for i, n in enumerate(EQUIPOS_A)]
    equipos_b = [crear_equipo(n, grupo_b, i + 7) for i, n in enumerate(EQUIPOS_B)]
    db.session.flush()

    # Jornada 1 publicada: todos jugaron menos un partido que quedo suspendido
    lunes = date(2026, 8, 10)
    martes, miercoles, jueves = (lunes + timedelta(days=d) for d in (1, 2, 3))

    jornada1 = Jornada(
        fase_id=fase.id, numero=1, fecha_referencia=lunes, estado="publicada",
        publicada_por_id=organizadora.id, fecha_publicacion=datetime(2026, 8, 9, 18, 0),
    )
    db.session.add(jornada1)
    db.session.flush()

    def partido(local, visitante, fecha, hora, **extra):
        return Partido(
            jornada_id=jornada1.id, equipo_local_id=local.id, equipo_visitante_id=visitante.id,
            cancha_id=cancha.id, arbitro_id=arbitro.id, fecha=fecha, hora=time(hora, 0), **extra,
        )

    partidos = [
        partido(equipos_a[0], equipos_a[1], martes, 10, estado="jugado", resultado_local=3, resultado_visitante=1),
        partido(equipos_a[2], equipos_a[3], miercoles, 10, estado="jugado", resultado_local=1, resultado_visitante=1),
        partido(equipos_a[4], equipos_a[5], jueves, 10, estado="suspendido", nota="Suspendido por lluvia, pendiente de reprogramar"),
        partido(equipos_b[0], equipos_b[1], martes, 11, estado="jugado", resultado_local=2, resultado_visitante=0),
        partido(equipos_b[2], equipos_b[3], miercoles, 11, estado="jugado", resultado_local=2, resultado_visitante=1),
        partido(equipos_b[4], equipos_b[5], jueves, 11, estado="jugado", resultado_local=0, resultado_visitante=0),
    ]
    db.session.add_all(partidos)
    db.session.flush()
    p_a1, p_a2, _, p_b1, p_b2, _ = partidos

    def jugadores_de(equipo):
        return Jugador.query.join(Roster).filter(Roster.equipo_id == equipo.id).order_by(Jugador.id).all()

    j = {e.id: jugadores_de(e) for e in equipos_a[:4] + equipos_b[:4]}

    def evento(p, equipo, n_jugador, tipo, minuto):
        return EventoPartido(partido_id=p.id, jugador_id=j[equipo.id][n_jugador].id, equipo_id=equipo.id, tipo_evento=tipo, minuto=minuto)

    db.session.add_all([
        # Contadores 3-1 Mercadotecnia
        evento(p_a1, equipos_a[0], 0, "gol", 12),
        evento(p_a1, equipos_a[0], 0, "gol", 34),
        evento(p_a1, equipos_a[0], 1, "gol", 50),
        evento(p_a1, equipos_a[1], 0, "gol", 40),
        evento(p_a1, equipos_a[1], 2, "tarjeta_amarilla", 45),
        # Finanzas 1-1 Economia
        evento(p_a2, equipos_a[2], 3, "gol", 22),
        evento(p_a2, equipos_a[3], 1, "gol", 58),
        # Aduanas 2-0 RRHH
        evento(p_b1, equipos_b[0], 0, "gol", 15),
        evento(p_b1, equipos_b[0], 0, "gol", 61),
        evento(p_b1, equipos_b[1], 4, "tarjeta_roja", 70),
        # Impuestos 2-1 Comercio
        evento(p_b2, equipos_b[2], 2, "gol", 18),
        evento(p_b2, equipos_b[2], 2, "gol", 44),
        evento(p_b2, equipos_b[3], 0, "gol", 80),
    ])

    # Disponibilidad de la semana siguiente para probar la generacion de calendario
    semana = lunes + timedelta(days=7)
    disponibles = [
        (equipos_a[0], "martes", 10), (equipos_a[0], "jueves", 11),
        (equipos_a[1], "martes", 10), (equipos_a[1], "jueves", 11),
        (equipos_a[2], "miercoles", 10), (equipos_a[3], "miercoles", 10),
        (equipos_a[4], "martes", 12), (equipos_a[5], "martes", 12),
        (equipos_b[0], "jueves", 10), (equipos_b[1], "jueves", 10),
        (equipos_b[2], "miercoles", 11), (equipos_b[3], "miercoles", 11),
    ]
    db.session.add_all([
        Disponibilidad(equipo_id=e.id, temporada_id=temporada.id, semana=semana, dia_semana=dia,
                       hora_inicio=time(h, 0), hora_fin=time(h + 1, 0))
        for e, dia, h in disponibles
    ])

    db.session.add_all([
        PagoCancha(equipo_id=equipos_a[0].id, temporada_id=temporada.id, pago_1=True, pago_2=True, pago_3=True, pago_4=True),
        PagoCancha(equipo_id=equipos_a[1].id, temporada_id=temporada.id, pago_1=True, pago_2=True),
        PagoCancha(equipo_id=equipos_a[2].id, temporada_id=temporada.id, pago_1=True),
        PagoCancha(equipo_id=equipos_b[0].id, temporada_id=temporada.id, pago_1=True, pago_2=True, pago_3=True),
    ])

    db.session.add(Noticia(
        organizacion_id=org.id, autor_id=organizadora.id, titulo="Inicia el Torneo Interno DCEA 2026",
        contenido="Arrancamos la temporada 2026-A con 12 equipos divididos en dos grupos. ¡Mucho éxito a todos los participantes!",
    ))
    db.session.commit()
