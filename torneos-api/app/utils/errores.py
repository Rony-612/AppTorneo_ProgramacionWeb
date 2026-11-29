from flask import jsonify
from marshmallow import ValidationError
from werkzeug.exceptions import HTTPException


MENSAJES_HTTP = {
    400: "Petición inválida.",
    401: "Necesitas iniciar sesión.",
    403: "No tienes permisos para esta acción.",
    404: "Recurso no encontrado.",
    405: "Método no permitido.",
}


class ReglaNegocioError(Exception):
    """Se lanza desde los servicios cuando una operacion no se permite
    (ej. eliminar un equipo que ya jugo partidos)."""

    def __init__(self, mensaje, status=409):
        super().__init__(mensaje)
        self.mensaje = mensaje
        self.status = status


def registrar_manejadores(app):
    # Todas las respuestas de error salen con el mismo formato: { "mensaje": ... }

    @app.errorhandler(ValidationError)
    def _validacion(err):
        return jsonify({"mensaje": "Datos inválidos.", "errores": err.messages}), 400

    @app.errorhandler(ReglaNegocioError)
    def _regla(err):
        return jsonify({"mensaje": err.mensaje}), err.status

    @app.errorhandler(HTTPException)
    def _http(err):
        # si el abort() no trae mensaje propio, se usa uno generico en español
        mensaje = err.description if err.description != type(err).description else MENSAJES_HTTP.get(err.code, err.name)
        return jsonify({"mensaje": mensaje}), err.code

    @app.errorhandler(Exception)
    def _inesperado(err):
        app.logger.exception(err)
        return jsonify({"mensaje": "Error interno del servidor."}), 500
