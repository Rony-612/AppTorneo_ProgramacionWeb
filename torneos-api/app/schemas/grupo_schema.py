from marshmallow import fields

from app.schemas.base import CamelSchema
from app.schemas.equipo_schema import EquipoResumenSchema


class GrupoSchema(CamelSchema):
    id = fields.Integer(dump_only=True)
    nombre = fields.String()
    equipos = fields.Method("_equipos")

    def _equipos(self, grupo):
        return EquipoResumenSchema(many=True).dump(sorted(grupo.equipos(), key=lambda e: e.nombre))


class FilaPosicionSchema(CamelSchema):
    equipo = fields.Nested(EquipoResumenSchema)
    pj = fields.Integer()
    pg = fields.Integer()
    pe = fields.Integer()
    pp = fields.Integer()
    gf = fields.Integer()
    gc = fields.Integer()
    dg = fields.Integer()
    pts = fields.Integer()


class TablaGrupoSchema(CamelSchema):
    grupo_id = fields.Integer()
    grupo = fields.String()
    posiciones = fields.Nested(FilaPosicionSchema, many=True)


class AgregarEquipoGrupoSchema(CamelSchema):
    equipo_id = fields.Integer(required=True)
