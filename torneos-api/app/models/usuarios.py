from werkzeug.security import generate_password_hash, check_password_hash
from app.data.database import db


class Usuario(db.Model):
    """Cuentas del panel de administracion."""
    __tablename__ = "usuarios"
    id = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(150), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    rol = db.Column(db.String(30), nullable=False)  # organizador, ayudante

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    def es_staff(self):
        return self.rol in ("organizador", "ayudante")
