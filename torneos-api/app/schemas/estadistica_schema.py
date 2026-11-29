from marshmallow import fields

from app.schemas.base import CamelSchema


class JugadorEstadisticaSchema(CamelSchema):
    id = fields.Integer()
    nombre = fields.String()


class GoleadorSchema(CamelSchema):
    jugador = fields.Nested(JugadorEstadisticaSchema)
    equipo = fields.Method("_equipo")
    goles = fields.Integer()

    def _equipo(self, fila):
        return _equipo_de(fila["jugador"])


class DisciplinaSchema(CamelSchema):
    jugador = fields.Nested(JugadorEstadisticaSchema)
    equipo = fields.Method("_equipo")
    amarillas = fields.Integer()
    rojas = fields.Integer()

    def _equipo(self, fila):
        return _equipo_de(fila["jugador"])


def _equipo_de(jugador):
    from app.services import torneo_service
    temporada = torneo_service.temporada_actual()
    equipo = jugador.equipo_actual(temporada.id) if temporada else None
    return {"id": equipo.id, "nombre": equipo.nombre} if equipo else None
