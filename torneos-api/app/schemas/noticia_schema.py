from marshmallow import fields, validate

from app.schemas.base import CamelSchema


class NoticiaSchema(CamelSchema):
    id = fields.Integer(dump_only=True)
    titulo = fields.String()
    contenido = fields.String()
    fecha_publicacion = fields.DateTime()
    autor = fields.Method("_autor")

    def _autor(self, noticia):
        from app.data.database import db
        from app.models import Usuario
        if not noticia.autor_id:
            return None
        autor = db.session.get(Usuario, noticia.autor_id)
        return autor.nombre if autor else None


class NoticiaGuardarSchema(CamelSchema):
    titulo = fields.String(required=True, validate=validate.Length(min=1, max=200))
    contenido = fields.String(required=True, validate=validate.Length(min=1))
