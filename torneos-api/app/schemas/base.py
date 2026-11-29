from marshmallow import EXCLUDE, Schema, fields, validate

# Mensajes de validacion en español (marshmallow los trae en ingles)
fields.Field.default_error_messages.update({
    "required": "Este campo es obligatorio.",
    "null": "Este campo no puede ir vacío.",
})
fields.String.default_error_messages["invalid"] = "Debe ser texto."
fields.Integer.default_error_messages["invalid"] = "Debe ser un número entero."
fields.Boolean.default_error_messages["invalid"] = "Debe ser verdadero o falso."
fields.Email.default_error_messages["invalid"] = "Correo electrónico inválido."
fields.Url.default_error_messages["invalid"] = "URL inválida."
validate.Length.message_min = "Debe tener al menos {min} caracteres."
validate.Length.message_max = "Debe tener máximo {max} caracteres."
validate.Length.message_all = "Debe tener entre {min} y {max} caracteres."
# Range formatea el mensaje dos veces, por eso las llaves dobles
validate.Range.message_all = "Debe estar entre {{min}} y {{max}}."
validate.Range.message_min = "Debe ser mayor o igual a {{min}}."
validate.Range.message_max = "Debe ser menor o igual a {{max}}."


def _a_camel(nombre):
    primera, *resto = nombre.split("_")
    return primera + "".join(p.capitalize() for p in resto)


class CamelSchema(Schema):
    """Esquema base: en Python los campos van en snake_case pero el JSON
    que viaja a Angular se maneja en camelCase (ej. escudo_url -> escudoUrl)."""

    class Meta:
        unknown = EXCLUDE
        ordered = True

    def on_bind_field(self, field_name, field_obj):
        field_obj.data_key = _a_camel(field_obj.data_key or field_name)
