"""Notificaciones por correo electrónico.

Soporta dos formas de mandar correos de verdad, y elige sola cuál usar según
qué variables de entorno estén configuradas:

1. **Brevo (API por HTTPS)** — si existe BREVO_API_KEY. Se manda por
   internet normal (puerto 443), así que funciona en hostings como Render
   que bloquean los puertos de SMTP (25/465/587) para evitar spam.
   Requiere que el remitente (MAIL_FROM) esté verificado en Brevo, y —desde
   que Gmail/Yahoo/Microsoft lo exigen (feb. 2024)— que sea de un dominio
   propio autenticado (no un @gmail.com/@hotmail.com/@yahoo.com), o los
   correos hacia esos proveedores se van a rechazar por seguridad.

2. **SMTP clásico** — si existe MAIL_SERVER (y no hay BREVO_API_KEY). Sirve
   en hostings que sí dejan salir por esos puertos (por ejemplo PythonAnywhere
   con Gmail).

Si no hay ninguna de las dos configuradas, no se pierde nada: se registra en
`correos_enviados.log` en la raíz del proyecto, con fecha, destinatarios,
asunto y cuerpo completo, para poder revisar qué se hubiera mandado.

Si el envío falla (credenciales mal puestas, remitente no verificado, etc.),
el error se imprime a la consola (visible en el "Logs" de Render/PythonAnywhere)
Y se guarda en el log local, para poder diagnosticar sin perder el aviso.
"""
import os
import json
import smtplib
import urllib.request
import urllib.error
from datetime import datetime
from email.mime.text import MIMEText

from app.utils.fechas import ahora_utc

_PROYECTO_ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LOG_PATH = os.path.join(_PROYECTO_ROOT, "correos_enviados.log")


def _registrar_en_log(destinatarios, asunto, cuerpo):
    try:
        with open(LOG_PATH, "a", encoding="utf-8") as f:
            f.write(f"\n{'=' * 72}\n")
            f.write(f"Fecha:     {ahora_utc().isoformat(timespec='seconds')} UTC\n")
            f.write(f"Para:      {', '.join(destinatarios)}\n")
            f.write(f"Asunto:    {asunto}\n\n{cuerpo}\n")
    except OSError:
        pass  # nunca debe tronar el flujo principal por un problema de log


def _remitente_nombre_y_correo():
    remitente = os.environ.get("MAIL_FROM") or os.environ.get("MAIL_USERNAME") or "torneo@dcea.ugto.mx"
    if "<" in remitente and ">" in remitente:
        nombre = remitente.split("<")[0].strip() or "Torneo"
        correo = remitente.split("<")[-1].replace(">", "").strip()
    else:
        nombre, correo = "Torneo", remitente
    return nombre, correo


def _enviar_brevo(destinatarios, asunto, cuerpo):
    """Manda el correo usando la API HTTP de Brevo (no SMTP, así que no lo
    bloquean los hostings que cierran los puertos de correo)."""
    api_key = os.environ["BREVO_API_KEY"]
    nombre_remitente, correo_remitente = _remitente_nombre_y_correo()

    payload = {
        "sender": {"name": nombre_remitente, "email": correo_remitente},
        "to": [{"email": d} for d in destinatarios],
        "subject": asunto,
        "textContent": cuerpo,
    }
    req = urllib.request.Request(
        "https://api.brevo.com/v3/smtp/email",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "api-key": api_key,
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            if response.status not in (200, 201, 202):
                raise RuntimeError(f"Brevo respondió con status {response.status}")
    except urllib.error.HTTPError as e:
        cuerpo_error = e.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"Brevo rechazó el envío (HTTP {e.code}): {cuerpo_error}") from None


def _enviar_smtp(destinatarios, asunto, cuerpo):
    """Manda el correo por SMTP clásico. Solo funciona en hostings que no
    bloqueen los puertos de correo saliente (Render sí los bloquea)."""
    servidor = os.environ["MAIL_SERVER"]
    usuario = os.environ.get("MAIL_USERNAME")
    _, correo_remitente = _remitente_nombre_y_correo()

    msg = MIMEText(cuerpo, "plain", "utf-8")
    msg["Subject"] = asunto
    msg["From"] = correo_remitente
    msg["To"] = ", ".join(destinatarios)

    puerto = int(os.environ.get("MAIL_PORT", "587"))
    with smtplib.SMTP(servidor, puerto, timeout=10) as s:
        if os.environ.get("MAIL_USE_TLS", "1") == "1":
            s.starttls()
        password = os.environ.get("MAIL_PASSWORD")
        if usuario and password:
            s.login(usuario, password)
        s.sendmail(correo_remitente, destinatarios, msg.as_string())


def enviar_correo(destinatarios, asunto, cuerpo):
    """Punto de entrada único. destinatarios puede traer None/duplicados/
    vacíos sin problema, aquí se limpian. Elige sola el método de envío
    según las variables de entorno que encuentre configuradas."""
    destinatarios = sorted({d for d in destinatarios if d})
    if not destinatarios:
        return
    try:
        if os.environ.get("BREVO_API_KEY"):
            _enviar_brevo(destinatarios, asunto, cuerpo)
        elif os.environ.get("MAIL_SERVER"):
            _enviar_smtp(destinatarios, asunto, cuerpo)
        else:
            _registrar_en_log(destinatarios, asunto, cuerpo)
    except Exception as e:
        # una falla de correo nunca debe tumbar la accion principal
        # (publicar jornada, registrar resultado, etc.) — pero el error se
        # imprime a consola (Logs de Render/PythonAnywhere) y se guarda,
        # para poder diagnosticar qué pasó.
        print(f"[correo] ERROR AL ENVIAR: {e}", flush=True)
        _registrar_en_log(destinatarios, f"[ERROR AL ENVIAR] {asunto}", f"{cuerpo}\n\nError: {e}")


def _correos_organizacion():
    from app.models import Usuario
    return [u.email for u in Usuario.query.filter(Usuario.rol.in_(["organizador", "ayudante"])).all()]


def _correo_capitan(equipo):
    return equipo.correo_contacto if equipo and equipo.correo_contacto else None


def _jornada_publicada(partido):
    """Ningún correo relacionado a un partido debe salir mientras la
    jornada a la que pertenece siga en borrador — la organizadora es quien
    decide cuándo se vuelve oficial, y hasta entonces nada se comunica
    (misma regla que ya aplica para la página pública)."""
    return bool(partido and partido.jornada and partido.jornada.estado == "publicada")


# ---------- Publicación de jornada ----------

def notificar_publicacion_jornada(jornada):
    for partido in jornada.partidos:
        destinatarios = [_correo_capitan(partido.equipo_local), _correo_capitan(partido.equipo_visitante)]
        asunto = f"Jornada {jornada.numero} publicada: {partido.equipo_local.nombre} vs {partido.equipo_visitante.nombre}"
        cuerpo = (
            f"Se publicó la Jornada {jornada.numero} del torneo.\n\n"
            f"Tu partido: {partido.equipo_local.nombre} vs {partido.equipo_visitante.nombre}\n"
            f"Fecha: {partido.fecha.strftime('%d/%m/%Y')}\n"
            f"Hora: {partido.hora.strftime('%H:%M')}\n"
            f"Cancha: {partido.cancha.nombre if partido.cancha else 'por confirmar'}\n"
            f"Árbitro: {partido.arbitro.nombre if partido.arbitro else 'por confirmar'}\n"
        )
        enviar_correo(destinatarios, asunto, cuerpo)


# ---------- Resultados y suspensiones ----------

def notificar_resultado(partido):
    if not _jornada_publicada(partido):
        return  # la jornada sigue en borrador: no se comunica nada todavia
    destinatarios = [_correo_capitan(partido.equipo_local), _correo_capitan(partido.equipo_visitante)]
    asunto = f"Resultado publicado: {partido.equipo_local.nombre} {partido.resultado_local}-{partido.resultado_visitante} {partido.equipo_visitante.nombre}"
    cuerpo = (
        f"Quedó registrado el resultado del partido:\n\n"
        f"{partido.equipo_local.nombre} {partido.resultado_local} - {partido.resultado_visitante} {partido.equipo_visitante.nombre}\n"
        f"Fecha: {partido.fecha.strftime('%d/%m/%Y')}"
    )
    enviar_correo(destinatarios, asunto, cuerpo)


def notificar_suspension(partido):
    if not _jornada_publicada(partido):
        return  # la jornada sigue en borrador: no se comunica nada todavia
    destinatarios = [_correo_capitan(partido.equipo_local), _correo_capitan(partido.equipo_visitante)]
    asunto = f"Partido suspendido: {partido.equipo_local.nombre} vs {partido.equipo_visitante.nombre}"
    cuerpo = (
        f"Se marcó como suspendido el partido {partido.equipo_local.nombre} vs {partido.equipo_visitante.nombre} "
        f"que estaba programado el {partido.fecha.strftime('%d/%m/%Y')} a las {partido.hora.strftime('%H:%M')}.\n"
        f"{('Motivo: ' + partido.nota) if partido.nota else ''}\n\n"
        "Quedó en la lista de pendientes; se les avisará por correo en cuanto se reprograme."
    )
    enviar_correo(destinatarios, asunto, cuerpo)


def notificar_reprogramacion(partido):
    if not _jornada_publicada(partido):
        return  # la jornada sigue en borrador: no se comunica nada todavia
    destinatarios = [_correo_capitan(partido.equipo_local), _correo_capitan(partido.equipo_visitante)]
    asunto = f"Partido reprogramado: {partido.equipo_local.nombre} vs {partido.equipo_visitante.nombre}"
    cuerpo = (
        f"El partido {partido.equipo_local.nombre} vs {partido.equipo_visitante.nombre}, que estaba pendiente, "
        f"ya tiene nuevo horario:\n\n"
        f"Fecha: {partido.fecha.strftime('%d/%m/%Y')}\n"
        f"Hora: {partido.hora.strftime('%H:%M')}\n"
        f"Jornada: {partido.jornada.numero}"
    )
    enviar_correo(destinatarios, asunto, cuerpo)


# ---------- Recordatorios (requieren un disparador por tiempo) ----------

def notificar_recordatorio_dia_antes(partido):
    if not _jornada_publicada(partido):
        return  # la jornada sigue en borrador: no se comunica nada todavia
    destinatarios = [_correo_capitan(partido.equipo_local), _correo_capitan(partido.equipo_visitante)]
    asunto = f"Mañana juegas: {partido.equipo_local.nombre} vs {partido.equipo_visitante.nombre}"
    cuerpo = (
        f"Recordatorio: mañana {partido.fecha.strftime('%d/%m/%Y')} a las {partido.hora.strftime('%H:%M')} "
        f"juegan {partido.equipo_local.nombre} vs {partido.equipo_visitante.nombre}"
        f"{' en ' + partido.cancha.nombre if partido.cancha else ''}."
    )
    enviar_correo(destinatarios, asunto, cuerpo)


def notificar_recordatorio_hora_antes(partido):
    if not _jornada_publicada(partido):
        return  # la jornada sigue en borrador: no se comunica nada todavia
    destinatarios = [_correo_capitan(partido.equipo_local), _correo_capitan(partido.equipo_visitante)]
    asunto = f"En una hora juegas: {partido.equipo_local.nombre} vs {partido.equipo_visitante.nombre}"
    cuerpo = (
        f"Recordatorio: en aproximadamente una hora ({partido.hora.strftime('%H:%M')}) juegan "
        f"{partido.equipo_local.nombre} vs {partido.equipo_visitante.nombre}"
        f"{' en ' + partido.cancha.nombre if partido.cancha else ''}. ¡No lleguen tarde!"
    )
    enviar_correo(destinatarios, asunto, cuerpo)


def ejecutar_recordatorios():
    """Revisa los partidos programados y manda el recordatorio de 'un dia
    antes' y el de 'una hora antes' a los que les toca, marcando cada uno
    para no duplicarlo. La llaman tanto el comando de consola
    (`flask enviar-recordatorios`) como el endpoint HTTP protegido por token.
    Regresa (enviados_dia, enviados_hora)."""
    from datetime import datetime, timedelta
    from app.data.database import db
    from app.models import Partido, Jornada

    ahora = datetime.now()
    hoy = ahora.date()
    manana = hoy + timedelta(days=1)

    candidatos = (
        Partido.query.join(Jornada)
        .filter(Jornada.estado == "publicada", Partido.estado.in_(["programado", "reprogramado"]))
        .all()
    )

    enviados_dia, enviados_hora = 0, 0
    for partido in candidatos:
        if partido.fecha == manana and not partido.recordatorio_dia_antes_enviado:
            notificar_recordatorio_dia_antes(partido)
            partido.recordatorio_dia_antes_enviado = True
            enviados_dia += 1

        if partido.fecha == hoy and not partido.recordatorio_hora_antes_enviado:
            inicio_partido = datetime.combine(partido.fecha, partido.hora)
            minutos_restantes = (inicio_partido - ahora).total_seconds() / 60
            if 0 <= minutos_restantes <= 90:
                notificar_recordatorio_hora_antes(partido)
                partido.recordatorio_hora_antes_enviado = True
                enviados_hora += 1

    db.session.commit()
    return enviados_dia, enviados_hora
