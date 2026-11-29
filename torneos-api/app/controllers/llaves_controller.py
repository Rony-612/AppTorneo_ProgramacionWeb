from flask import Blueprint, abort, jsonify, request

from app.schemas.equipo_schema import EquipoResumenSchema
from app.schemas.jornada_schema import JornadaSchema
from app.schemas.partido_schema import PartidoResumenSchema
from app.services import llaves_service
from app.utils.auth import requiere_staff, vista_admin

llaves_bp = Blueprint("llaves", __name__, url_prefix="/api/llaves")

RONDAS_GENERABLES = ("semifinales", "final")


def _equipo(equipo):
    return EquipoResumenSchema().dump(equipo) if equipo else None


def _jornada(jornada):
    return JornadaSchema().dump(jornada) if jornada else None


def _tarjeta_a_json(tarjeta):
    return {
        "num": tarjeta["num"],
        "titulo": tarjeta["titulo"],
        "lado": tarjeta["lado"],
        "partido": PartidoResumenSchema().dump(tarjeta["partido"]),
        "etiquetaLocal": tarjeta["etiqueta_local"],
        "etiquetaVisitante": tarjeta["etiqueta_visitante"],
        "ganador": _equipo(tarjeta["ganador"]),
        "empate": tarjeta["empate"],
    }


def _llaves_a_json(publico):
    llaves = llaves_service.armar_llaves(publico=publico)
    if not llaves:
        return None
    return {
        "jornadaCuartos": _jornada(llaves["jornada"]),
        "jornadaSemis": _jornada(llaves["jornada_semis"]),
        "jornadaFinal": _jornada(llaves["jornada_final"]),
        "cuartos": [_tarjeta_a_json(t) for t in llaves["cuartos"]],
        "semis": [_tarjeta_a_json(t) for t in llaves["semis"]],
        "final": _tarjeta_a_json(llaves["final"]) if llaves["final"] else None,
        "campeon": _equipo(llaves["campeon"]),
    }


def _estado_regular_a_json():
    estado = llaves_service.estado_fase_regular()
    return {
        "listo": estado["listo"],
        "problema": estado["problema"],
        "jugados": estado["jugados"],
        "esperados": estado["esperados"],
        "faltantes": estado["faltantes"],
        "pendientes": PartidoResumenSchema(many=True).dump(estado["pendientes"]),
    }


def _estado_ronda_a_json(clave):
    info = llaves_service.estado_ronda(clave)
    return {
        "clave": info["clave"],
        "nombre": info["nombre"],
        "jornada": _jornada(info["jornada"]),
        "puede": info["puede"],
        "motivo": info["motivo"],
        "faltan": PartidoResumenSchema(many=True).dump(info["faltan"]),
        # empates de la ronda anterior: el admin elige quien avanza
        "empates": [
            {"partido": PartidoResumenSchema().dump(e["partido"]), "preseleccion": e["preseleccion"]}
            for e in info["empates"]
        ],
        "siguienteExiste": info["siguiente_existe"],
    }


def _ganadores_elegidos():
    # body: { "ganadores": { "<partidoId>": <equipoId>, ... } }
    datos = request.get_json(silent=True) or {}
    try:
        return {int(k): int(v) for k, v in (datos.get("ganadores") or {}).items()}
    except (TypeError, ValueError, AttributeError):
        abort(400, description="El formato de ganadores es { partidoId: equipoId }.")


def _validar_ronda(ronda):
    if ronda not in RONDAS_GENERABLES:
        abort(404, description="Ronda no encontrada.")


@llaves_bp.get("")
def obtener_llaves():
    # ?admin=true (panel) tambien trae las rondas que siguen en borrador
    llaves = _llaves_a_json(publico=not vista_admin())
    if not llaves:
        # todavia no se generan los cuartos de final
        return "", 204
    return jsonify(llaves), 200


@llaves_bp.get("/estado")
@requiere_staff
def obtener_estado():
    """Lo que necesita el panel para decidir que boton mostrar."""
    generadas = llaves_service.armar_llaves() is not None
    return jsonify({
        "faseRegular": _estado_regular_a_json(),
        "llavesGeneradas": generadas,
        "rondas": [_estado_ronda_a_json(r) for r in RONDAS_GENERABLES] if generadas else [],
    }), 200


@llaves_bp.post("/cuartos")
@requiere_staff
def generar_cuartos():
    llaves_service.generar_cuartos()
    return jsonify(_llaves_a_json(publico=False)), 201


@llaves_bp.put("/cuartos")
@requiere_staff
def regenerar_cuartos():
    llaves_service.regenerar_cuartos()
    return jsonify(_llaves_a_json(publico=False)), 200


@llaves_bp.post("/<ronda>")
@requiere_staff
def generar_ronda(ronda):
    _validar_ronda(ronda)
    llaves_service.generar_ronda(ronda, _ganadores_elegidos())
    return jsonify(_llaves_a_json(publico=False)), 201


@llaves_bp.put("/<ronda>")
@requiere_staff
def regenerar_ronda(ronda):
    _validar_ronda(ronda)
    llaves_service.regenerar_ronda(ronda, _ganadores_elegidos())
    return jsonify(_llaves_a_json(publico=False)), 200
