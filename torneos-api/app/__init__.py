import os

from flask import Flask, abort, jsonify, send_from_directory

from config import Config
from app.data.database import db, migrate
from app.extensions import cors, jwt


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)
    app.json.sort_keys = False
    app.json.ensure_ascii = False

    db.init_app(app)
    # render_as_batch: SQLite no soporta ALTER TABLE completo, Alembic recrea la tabla
    migrate.init_app(app, db, render_as_batch=True)
    jwt.init_app(app)
    cors.init_app(app, resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}})

    _configurar_respuestas_jwt()

    # se importan aqui para que Flask-Migrate detecte todas las tablas
    from app import models  # noqa: F401
    from app.controllers import CONTROLADORES
    for controlador in CONTROLADORES:
        app.register_blueprint(controlador)

    from app.utils.errores import registrar_manejadores
    registrar_manejadores(app)

    from app.cli import registrar_comandos_cli
    registrar_comandos_cli(app)

    @app.get("/api/salud")
    def salud():
        return jsonify({"estado": "ok"}), 200

    _servir_frontend(app)
    return app


def _servir_frontend(app):
    """Entrega la app de Angular desde el mismo dominio que la API. Cualquier
    ruta que no sea un archivo del build regresa index.html para que el router
    de Angular la resuelva (ej. /equipos/3 al recargar la pagina)."""
    carpeta = app.config["FRONTEND_DIR"]
    if not os.path.isdir(carpeta):
        return

    @app.get("/", defaults={"ruta": ""})
    @app.get("/<path:ruta>")
    def frontend(ruta):
        if ruta.startswith("api/"):
            abort(404)
        if ruta and os.path.isfile(os.path.join(carpeta, ruta)):
            return send_from_directory(carpeta, ruta)
        return send_from_directory(carpeta, "index.html")


def _configurar_respuestas_jwt():
    # Mismo formato { "mensaje": ... } que el resto de los errores de la API

    @jwt.unauthorized_loader
    def _sin_token(motivo):
        return jsonify({"mensaje": "Necesitas iniciar sesión."}), 401

    @jwt.invalid_token_loader
    def _token_invalido(motivo):
        return jsonify({"mensaje": "Token inválido."}), 401

    @jwt.expired_token_loader
    def _token_expirado(header, payload):
        return jsonify({"mensaje": "Tu sesión expiró, vuelve a iniciar sesión."}), 401
