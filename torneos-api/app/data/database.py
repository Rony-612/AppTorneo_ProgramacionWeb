from flask_migrate import Migrate
from flask_sqlalchemy import SQLAlchemy

# Contexto de base de datos compartido por modelos, servicios y controladores
db = SQLAlchemy()
migrate = Migrate()
