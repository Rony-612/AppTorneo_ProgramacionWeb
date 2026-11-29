from marshmallow import fields

from app.schemas.base import CamelSchema
from app.schemas.partido_schema import PartidoResumenSchema
from app.services.jornada_grid import DIA_LABEL, construir_grid


class JornadaSchema(CamelSchema):
    id = fields.Integer(dump_only=True)
    numero = fields.Integer()
    estado = fields.String()
    fase = fields.String(attribute="fase.nombre")
    tipo_fase = fields.String(attribute="fase.tipo")
    fecha_referencia = fields.Date(allow_none=True)
    fecha_publicacion = fields.DateTime(allow_none=True)
    total_partidos = fields.Method("_total_partidos")

    def _total_partidos(self, jornada):
        return len(jornada.partidos)


class JornadaConGridSchema(JornadaSchema):
    grid = fields.Method("_grid")

    def _grid(self, jornada):
        return grid_a_json(construir_grid(jornada))


class JornadaGuardarSchema(CamelSchema):
    # cualquier dia de la semana sirve, el grid calcula martes/miercoles/jueves
    fecha_referencia = fields.Date(allow_none=True, load_default=None)


class GenerarJornadaSchema(CamelSchema):
    semana = fields.Date(allow_none=True, load_default=None)


def grid_a_json(grid):
    """construir_grid() regresa un dict con tuplas (dia, hora) como llave,
    eso no se puede mandar como JSON, asi que se aplana a una lista de celdas."""
    partido_schema = PartidoResumenSchema()
    celdas = [
        {"dia": dia, "hora": hora, "partido": partido_schema.dump(partido)}
        for (dia, hora), partido in grid["celdas"].items()
    ]
    return {
        "dias": [
            {"dia": dia, "etiqueta": DIA_LABEL[dia], "fecha": fecha.isoformat()}
            for dia, fecha in grid["dias"]
        ],
        "horas": [{"inicio": inicio, "fin": fin} for inicio, fin in grid["horas"]],
        "celdas": celdas,
        "otros": PartidoResumenSchema(many=True).dump(grid["otros"]),
    }


def slots_libres(grid):
    """Horarios del grid que no tienen partido, para reprogramar pendientes."""
    ocupados = set(grid["celdas"].keys())
    return [
        {"dia": dia, "etiqueta": DIA_LABEL[dia], "fecha": fecha.isoformat(), "hora": inicio}
        for dia, fecha in grid["dias"]
        for inicio, _ in grid["horas"]
        if (dia, inicio) not in ocupados
    ]
