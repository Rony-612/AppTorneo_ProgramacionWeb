from marshmallow import fields, validate

from app.schemas.base import CamelSchema


class LoginSchema(CamelSchema):
    email = fields.Email(required=True)
    password = fields.String(required=True, load_only=True, validate=validate.Length(min=1))


class UsuarioSchema(CamelSchema):
    id = fields.Integer(dump_only=True)
    nombre = fields.String()
    email = fields.String()
    rol = fields.String()
