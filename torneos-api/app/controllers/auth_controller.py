from flask import Blueprint, abort, jsonify, request
from flask_jwt_extended import create_access_token, jwt_required

from app.models import Usuario
from app.schemas.auth_schema import LoginSchema, UsuarioSchema
from app.utils.auth import ROLES_STAFF, usuario_actual

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")


@auth_bp.post("/login")
def login():
    datos = LoginSchema().load(request.get_json(silent=True) or {})
    usuario = Usuario.query.filter_by(email=datos["email"].strip().lower()).first()

    # Mismo mensaje para correo inexistente y password incorrecto
    if not usuario or not usuario.check_password(datos["password"]):
        abort(401, description="Correo o contraseña incorrectos.")
    if usuario.rol not in ROLES_STAFF:
        abort(403, description="Esta cuenta no tiene acceso al panel de administración.")

    token = create_access_token(identity=str(usuario.id), additional_claims={"rol": usuario.rol})
    return jsonify({"token": token, "usuario": UsuarioSchema().dump(usuario)}), 200


@auth_bp.get("/perfil")
@jwt_required()
def perfil():
    return jsonify(UsuarioSchema().dump(usuario_actual())), 200
