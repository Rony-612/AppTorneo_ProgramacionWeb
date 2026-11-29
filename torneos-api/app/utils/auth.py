from functools import wraps

from flask import abort, request
from flask_jwt_extended import get_jwt, get_jwt_identity, verify_jwt_in_request

from app.data.database import db
from app.models import Usuario

ROLES_STAFF = ("organizador", "ayudante")


def requiere_rol(*roles):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            verify_jwt_in_request()
            if get_jwt().get("rol") not in roles:
                abort(403, description="No tienes permisos para esta acción.")
            return fn(*args, **kwargs)
        return wrapper
    return decorator


# Atajo para los endpoints del panel de administracion
requiere_staff = requiere_rol(*ROLES_STAFF)


def es_staff():
    """Para endpoints publicos que muestran mas datos si quien consulta es
    del staff. No falla si no viene token."""
    verify_jwt_in_request(optional=True)
    return get_jwt().get("rol") in ROLES_STAFF if get_jwt_identity() else False


def vista_admin():
    """True cuando el panel pide datos de administracion (?admin=true con token
    de staff). Sin el parametro, el sitio publico nunca recibe borradores aunque
    la organizadora tenga la sesion abierta en el navegador."""
    return request.args.get("admin", "false").lower() == "true" and es_staff()


def usuario_actual():
    usuario = db.session.get(Usuario, int(get_jwt_identity()))
    if not usuario:
        abort(401, description="La sesión ya no es válida.")
    return usuario
