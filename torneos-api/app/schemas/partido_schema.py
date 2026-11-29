from marshmallow import ValidationError, fields, validate, validates_schema

from app.schemas.base import CamelSchema
from app.schemas.equipo_schema import EquipoResumenSchema
from app.services.jornada_grid import DIAS_GRID, HORAS_GRID


class PartidoResumenSchema(CamelSchema):
    id = fields.Integer(dump_only=True)
    jornada_id = fields.Integer()
    jornada = fields.Integer(attribute="jornada.numero")
    fecha = fields.Date()
    hora = fields.Time(format="%H:%M")
    estado = fields.String()
    equipo_local = fields.Nested(EquipoResumenSchema)
    equipo_visitante = fields.Nested(EquipoResumenSchema)
    resultado_local = fields.Integer(allow_none=True)
    resultado_visitante = fields.Integer(allow_none=True)
    cancha = fields.String(attribute="cancha.nombre", allow_none=True)
    nota = fields.String(allow_none=True)


class EventoPartidoSchema(CamelSchema):
    id = fields.Integer(dump_only=True)
    tipo_evento = fields.String()
    minuto = fields.Integer(allow_none=True)
    jugador_id = fields.Integer()
    jugador = fields.String(attribute="jugador.nombre")
    equipo_id = fields.Integer()


class PartidoDetalleSchema(PartidoResumenSchema):
    arbitro = fields.String(attribute="arbitro.nombre", allow_none=True)
    goles = fields.Method("_goles")
    tarjetas = fields.Method("_tarjetas")

    def _goles(self, partido):
        return EventoPartidoSchema(many=True).dump(sorted(partido.goleadores(), key=_por_minuto))

    def _tarjetas(self, partido):
        return EventoPartidoSchema(many=True).dump(sorted(partido.tarjetas(), key=_por_minuto))


def _por_minuto(evento):
    return evento.minuto if evento.minuto is not None else 999


TIPOS_EVENTO = ("gol", "asistencia", "tarjeta_amarilla", "tarjeta_roja")


class PartidoAdminSchema(PartidoDetalleSchema):
    """Detalle con los campos que solo maneja el staff."""
    jornada_estado = fields.String(attribute="jornada.estado")
    fase = fields.String(attribute="jornada.fase.tipo")
    cancha_id = fields.Integer(allow_none=True)
    arbitro_id = fields.Integer(allow_none=True)
    costo_arbitraje = fields.Integer(allow_none=True)
    arbitraje_pagado_local = fields.Boolean()
    arbitraje_pagado_visitante = fields.Boolean()
    # "asistencia" de gol (evento) no es lo mismo que el pase de lista
    asistencias_gol = fields.Method("_asistencias_gol")
    jugadores_presentes = fields.Method("_jugadores_presentes")

    def _asistencias_gol(self, partido):
        return EventoPartidoSchema(many=True).dump(
            sorted((e for e in partido.eventos if e.tipo_evento == "asistencia"), key=_por_minuto)
        )

    def _jugadores_presentes(self, partido):
        return len(partido.asistencias)


class PartidoGuardarSchema(CamelSchema):
    jornada_id = fields.Integer(required=True)
    equipo_local_id = fields.Integer(required=True)
    equipo_visitante_id = fields.Integer(required=True)
    fecha = fields.Date(required=True)
    hora = fields.Time(required=True, format="%H:%M")
    cancha_id = fields.Integer(allow_none=True, load_default=None)
    arbitro_id = fields.Integer(allow_none=True, load_default=None)
    nota = fields.String(allow_none=True, load_default=None, validate=validate.Length(max=300))

    @validates_schema
    def _equipos_distintos(self, datos, **kwargs):
        if datos.get("equipo_local_id") == datos.get("equipo_visitante_id"):
            raise ValidationError("Un equipo no puede jugar contra sí mismo.", "equipoVisitanteId")


class ResultadoSchema(CamelSchema):
    resultado_local = fields.Integer(required=True, validate=validate.Range(min=0, max=99))
    resultado_visitante = fields.Integer(required=True, validate=validate.Range(min=0, max=99))


class SuspenderSchema(CamelSchema):
    nota = fields.String(allow_none=True, load_default=None, validate=validate.Length(max=300))


class ReprogramarSchema(CamelSchema):
    jornada_id = fields.Integer(required=True)
    dia = fields.String(required=True, validate=validate.OneOf(DIAS_GRID, error="Día inválido."))
    hora = fields.String(required=True, validate=validate.OneOf(HORAS_GRID, error="Hora fuera del horario del torneo."))


class EventoGuardarSchema(CamelSchema):
    jugador_id = fields.Integer(required=True)
    tipo_evento = fields.String(required=True, validate=validate.OneOf(TIPOS_EVENTO, error="Tipo de evento inválido."))
    minuto = fields.Integer(allow_none=True, load_default=None, validate=validate.Range(min=0, max=130))
    # para registrar varios goles del mismo jugador de una vez
    cantidad = fields.Integer(load_default=1, validate=validate.Range(min=1, max=20))


class AsistenciaGuardarSchema(CamelSchema):
    jugador_ids = fields.List(fields.Integer(), required=True)


class ArbitrajeSchema(CamelSchema):
    arbitraje_pagado_local = fields.Boolean(required=True)
    arbitraje_pagado_visitante = fields.Boolean(required=True)
    costo_arbitraje = fields.Integer(allow_none=True, load_default=None, validate=validate.Range(min=0))
