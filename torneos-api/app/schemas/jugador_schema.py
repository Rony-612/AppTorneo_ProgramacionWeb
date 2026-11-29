from marshmallow import fields, validate

from app.schemas.base import CamelSchema
from app.schemas.equipo_schema import EquipoResumenSchema


class JugadorSchema(CamelSchema):
    """Se serializa desde el Roster de la temporada: junta los datos del
    jugador con los que dependen del equipo (playera, posicion, documentos)."""

    id = fields.Integer(attribute="jugador_id", dump_only=True)
    nombre = fields.String(attribute="jugador.nombre")
    foto_url = fields.String(attribute="jugador.foto_url", allow_none=True)
    equipo = fields.Nested(EquipoResumenSchema)
    numero_playera = fields.Integer(allow_none=True)
    posicion = fields.String(allow_none=True)
    licenciatura = fields.String(allow_none=True)
    # Solo admin
    nua = fields.String(allow_none=True)
    inscripcion_pagada = fields.Boolean()
    seguro_pagado = fields.Boolean()


CAMPOS_PRIVADOS_JUGADOR = ("nua", "inscripcion_pagada", "seguro_pagado")


class EstadisticasJugadorSchema(CamelSchema):
    goles = fields.Integer()
    asistencias = fields.Integer()
    amarillas = fields.Integer()
    rojas = fields.Integer()
    partidos_jugados = fields.Integer()


class JugadorGuardarSchema(CamelSchema):
    nombre = fields.String(required=True, validate=validate.Length(min=1, max=120))
    equipo_id = fields.Integer(required=True)
    numero_playera = fields.Integer(allow_none=True, load_default=None, validate=validate.Range(min=0, max=99))
    posicion = fields.String(allow_none=True, load_default=None, validate=validate.Length(max=50))
    nua = fields.String(allow_none=True, load_default=None, validate=validate.Length(max=20))
    licenciatura = fields.String(allow_none=True, load_default=None, validate=validate.Length(max=80))


class DocumentosJugadorSchema(CamelSchema):
    inscripcion_pagada = fields.Boolean(required=True)
    seguro_pagado = fields.Boolean(required=True)
