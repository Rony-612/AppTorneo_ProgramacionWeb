"""Esquemas de los modulos de administracion: pagos de cancha,
disponibilidad, catalogos (canchas y arbitros) y avisos."""
from marshmallow import fields, validate

from app.schemas.base import CamelSchema
from app.schemas.equipo_schema import EquipoResumenSchema
from app.services.jornada_grid import DIAS_GRID, HORAS_GRID


class PagoCanchaSchema(CamelSchema):
    id = fields.Integer(dump_only=True)
    equipo = fields.Nested(EquipoResumenSchema)
    pago_1 = fields.Boolean()
    pago_2 = fields.Boolean()
    pago_3 = fields.Boolean()
    pago_4 = fields.Boolean()
    completados = fields.Method("_completados")

    def _completados(self, pago):
        return pago.completados()


class PagoCanchaGuardarSchema(CamelSchema):
    pago_1 = fields.Boolean(required=True)
    pago_2 = fields.Boolean(required=True)
    pago_3 = fields.Boolean(required=True)
    pago_4 = fields.Boolean(required=True)


class SlotSchema(CamelSchema):
    dia = fields.String(required=True, validate=validate.OneOf(DIAS_GRID, error="Día inválido."))
    hora = fields.String(required=True, validate=validate.OneOf(HORAS_GRID, error="Hora fuera del horario del torneo."))


class DisponibilidadGuardarSchema(CamelSchema):
    semana = fields.Date(required=True)
    slots = fields.List(fields.Nested(SlotSchema), required=True)


class CanchaSchema(CamelSchema):
    id = fields.Integer(dump_only=True)
    nombre = fields.String(required=True, validate=validate.Length(min=1, max=100))
    ubicacion = fields.String(allow_none=True, load_default=None, validate=validate.Length(max=200))


class ArbitroSchema(CamelSchema):
    id = fields.Integer(dump_only=True)
    nombre = fields.String(required=True, validate=validate.Length(min=1, max=120))
    contacto = fields.String(allow_none=True, load_default=None, validate=validate.Length(max=120))


class AvisoSchema(CamelSchema):
    id = fields.Integer(dump_only=True)
    titulo = fields.String(required=True, validate=validate.Length(min=1, max=150))
    descripcion = fields.String(allow_none=True, load_default=None, validate=validate.Length(max=400))
    ubicacion = fields.String(allow_none=True, load_default=None, validate=validate.Length(max=100))
    fecha_reporte = fields.DateTime(dump_only=True)
    resuelto = fields.Boolean(dump_only=True)
