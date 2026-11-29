"""Comandos de consola del proyecto.

    flask seed                  -> borra los datos y carga el torneo de ejemplo
    flask init-produccion       -> crea el torneo real vacio + cuenta de la organizadora
    flask cambiar-password      -> cambia la contrasena de una cuenta del panel
    flask enviar-recordatorios  -> manda los recordatorios de partido (para cron)
"""
import click
from flask.cli import with_appcontext

from app.services import notificacion_service


@click.command("seed")
@click.option("--si", is_flag=True, help="No pedir confirmación.")
@with_appcontext
def seed(si):
    """Borra TODOS los datos y carga el torneo de ejemplo."""
    if not si:
        click.confirm("Esto borra todos los datos de la base. ¿Continuar?", abort=True)
    from app.data.seed import cargar_datos_ejemplo
    cargar_datos_ejemplo()
    click.echo("Datos de ejemplo cargados.")
    click.echo("Organizadora -> organizadora@dcea.ugto.mx / admin123")


@click.command("init-produccion")
@with_appcontext
def init_produccion():
    """Crea la organizacion, torneo, temporada, grupos A/B, cancha, arbitro y
    la cuenta de la organizadora, sin equipos ni partidos de prueba."""
    from app.data.seed import crear_torneo_vacio
    from app.models import Organizacion

    if Organizacion.query.first():
        click.echo("La base ya tiene datos, no se modificó nada.")
        return

    datos = {
        "organizacion": click.prompt("Nombre de la organización", default="DCEA - Universidad de Guanajuato"),
        "torneo": click.prompt("Nombre del torneo", default="Torneo Interno DCEA"),
        "temporada": click.prompt("Temporada", default="2026-A"),
        "categoria": click.prompt("Categoría", default="Varonil libre"),
        "cancha": click.prompt("Cancha", default="Cancha Central - Campus Marfil"),
        "arbitro": click.prompt("Árbitro", default="Por asignar"),
        "admin_nombre": click.prompt("Nombre de la organizadora", default="Organizadora"),
        "admin_email": click.prompt("Correo de la organizadora"),
        "admin_password": click.prompt("Contraseña", hide_input=True, confirmation_prompt=True),
    }
    if len(datos["admin_password"]) < 6:
        raise click.BadParameter("La contraseña debe tener al menos 6 caracteres.")
    crear_torneo_vacio(datos)
    click.echo(f"Listo. Ya puedes entrar al panel con {datos['admin_email']}.")


@click.command("cambiar-password")
@click.argument("email")
@with_appcontext
def cambiar_password(email):
    """Cambia la contrasena de una cuenta del panel (la del seed es publica en el repo)."""
    from app.data.database import db
    from app.models import Usuario

    usuario = Usuario.query.filter_by(email=email.strip().lower()).first()
    if not usuario:
        raise click.ClickException(f"No existe una cuenta con el correo {email}.")
    password = click.prompt("Nueva contraseña", hide_input=True, confirmation_prompt=True)
    if len(password) < 8:
        raise click.ClickException("La contraseña debe tener al menos 8 caracteres.")
    usuario.set_password(password)
    db.session.commit()
    click.echo(f"Contraseña actualizada para {usuario.email}.")


@click.command("enviar-recordatorios")
@with_appcontext
def enviar_recordatorios():
    """Recordatorios de 'un dia antes' y 'una hora antes'. Se puede correr
    varias veces, cada partido guarda bandera de que ya se envio."""
    dia_antes, hora_antes = notificacion_service.ejecutar_recordatorios()
    click.echo(f"Recordatorios enviados: {dia_antes} de un día antes, {hora_antes} de una hora antes.")


def registrar_comandos_cli(app):
    app.cli.add_command(seed)
    app.cli.add_command(init_produccion)
    app.cli.add_command(cambiar_password)
    app.cli.add_command(enviar_recordatorios)
