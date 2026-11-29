import os
from datetime import timedelta

from dotenv import load_dotenv

BASE_DIR = os.path.abspath(os.path.dirname(__file__))
load_dotenv(os.path.join(BASE_DIR, ".env"))


def _normalizar_database_url(url):
    # Render y Heroku entregan la URL como postgres://, SQLAlchemy necesita
    # postgresql:// y ademas le indicamos que use el driver psycopg (v3).
    if not url:
        return url
    if url.startswith("postgres://"):
        url = url.replace("postgres://", "postgresql://", 1)
    if url.startswith("postgresql://"):
        url = url.replace("postgresql://", "postgresql+psycopg://", 1)
    return url


class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY", "dev-secret-cambiar-en-produccion")

    # Sin DATABASE_URL se usa SQLite en la carpeta del proyecto (asi corre en
    # PythonAnywhere gratis). En local se usa PostgreSQL desde el .env.
    SQLALCHEMY_DATABASE_URI = _normalizar_database_url(os.environ.get("DATABASE_URL")) or (
        "sqlite:///" + os.path.join(BASE_DIR, "torneos.db")
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ENGINE_OPTIONS = {"pool_pre_ping": True}

    JWT_SECRET_KEY = os.environ.get("JWT_SECRET_KEY", "dev-jwt-cambiar-en-produccion")
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=int(os.environ.get("JWT_HORAS", 8)))

    # Origenes separados por coma. Solo importa cuando Angular corre en otro
    # dominio (ng serve); publicado, Flask sirve el front en el mismo dominio.
    CORS_ORIGINS = [o.strip() for o in os.environ.get("CORS_ORIGINS", "http://localhost:4200").split(",") if o.strip()]

    # Build de Angular (ng build) que Flask entrega en las rutas que no son /api
    FRONTEND_DIR = os.environ.get("FRONTEND_DIR", os.path.join(BASE_DIR, "frontend"))
