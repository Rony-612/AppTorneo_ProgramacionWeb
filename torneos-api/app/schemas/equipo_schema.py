from marshmallow import fields, validate

from app.schemas.base import CamelSchema


class EquipoResumenSchema(CamelSchema):
    id = fields.Integer(dump_only=True)
    nombre = fields.String()
    escudo_url = fields.String(allow_none=True)


class EquipoSchema(EquipoResumenSchema):
    capitan = fields.String(allow_none=True)
    # Solo admin
    correo_contacto = fields.String(allow_none=True)
    grupo_id = fields.Method("_grupo_id")
    grupo = fields.Method("_grupo")
    total_jugadores = fields.Method("_total_jugadores")

    def _grupo_id(self, equipo):
        inscripcion = _inscripcion_activa(equipo)
        return inscripcion.grupo_id if inscripcion else None

    def _grupo(self, equipo):
        inscripcion = _inscripcion_activa(equipo)
        return inscripcion.grupo.nombre if inscripcion else None

    def _total_jugadores(self, equipo):
        from app.services import torneo_service
        temporada = torneo_service.temporada_actual()
        return len(equipo.jugadores_temporada(temporada.id)) if temporada else 0


CAMPOS_PRIVADOS_EQUIPO = ("correo_contacto",)


def _inscripcion_activa(equipo):
    return next((i for i in equipo.inscripciones if i.estado == "activo"), None)


class EquipoGuardarSchema(CamelSchema):
    nombre = fields.String(required=True, validate=validate.Length(min=1, max=120))
    escudo_url = fields.Url(allow_none=True, load_default=None, validate=validate.Length(max=300))
    capitan = fields.String(allow_none=True, load_default=None, validate=validate.Length(max=120))
    correo_contacto = fields.Email(allow_none=True, load_default=None, validate=validate.Length(max=150))
    grupo_id = fields.Integer(allow_none=True, load_default=None)
