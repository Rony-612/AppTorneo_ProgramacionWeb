import os

from flask import Blueprint, abort, jsonify, request

from app.services import notificacion_service

tareas_bp = Blueprint("tareas", __name__, url_prefix="/api/tareas")


@tareas_bp.post("/recordatorios")
def enviar_recordatorios():
    """Lo llama un cron externo (ej. cron-job.org) cada 30 min para mandar
    los recordatorios de partido. Se protege con CRON_SECRET en el header
    X-Cron-Token; si la variable no existe el endpoint queda apagado."""
    secreto = os.environ.get("CRON_SECRET")
    if not secreto:
        abort(404)
    if request.headers.get("X-Cron-Token") != secreto:
        abort(403)
    dia_antes, hora_antes = notificacion_service.ejecutar_recordatorios()
    return jsonify({"recordatoriosDiaAntes": dia_antes, "recordatoriosHoraAntes": hora_antes}), 200
