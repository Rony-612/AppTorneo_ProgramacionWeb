import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ICancha, IArbitro } from '../../../catalogos/models/ICatalogo';
import { ConfirmacionService } from '../../../core/services/confirmacion.service';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { IEquipo } from '../../../equipos/models/IEquipo';
import { IJornadaConGrid } from '../../../jornadas/models/IJornada';
import { HORAS_TORNEO } from '../../../shared/utils/fechas';
import { IPartido, IPartidoAdmin, IPartidoGuardar } from '../../models/IPartido';
import { PartidosService } from '../../services/partidos.service';

export interface IDatosFormularioPartido {
  jornada: IJornadaConGrid;
  partido?: IPartidoAdmin;
  equipos: IEquipo[];
  canchas: ICancha[];
  arbitros: IArbitro[];
  partidosFase: IPartido[]; // para no ofrecer enfrentamientos repetidos
  // al dar clic en una celda vacia del grid
  fechaSugerida?: string;
  horaSugerida?: string;
}

@Component({
  selector: 'app-formulario-partido',
  imports: [ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, MatIconModule],
  templateUrl: './formulario-partido.html',
})
export class FormularioPartido {
  private readonly form = inject(FormBuilder);
  private readonly partidosService = inject(PartidosService);
  private readonly notificacion = inject(NotificacionService);
  private readonly confirmacion = inject(ConfirmacionService);
  private readonly dialogRef = inject(MatDialogRef<FormularioPartido>);
  protected readonly datos = inject<IDatosFormularioPartido>(MAT_DIALOG_DATA);

  guardando = signal(false);
  readonly esFaseGrupos = this.datos.jornada.tipoFase === 'grupos';

  private readonly p = this.datos.partido;
  formulario = this.form.group({
    equipoLocalId: [this.p?.equipoLocal.id ?? (null as number | null), Validators.required],
    equipoVisitanteId: [this.p?.equipoVisitante.id ?? (null as number | null), Validators.required],
    fecha: [this.p?.fecha ?? this.datos.fechaSugerida ?? this.datos.jornada.grid.dias[0].fecha, Validators.required],
    hora: [this.p?.hora ?? this.datos.horaSugerida ?? HORAS_TORNEO[0], Validators.required],
    canchaId: [this.p?.canchaId ?? this.datos.canchas[0]?.id ?? (null as number | null)],
    arbitroId: [this.p?.arbitroId ?? this.datos.arbitros[0]?.id ?? (null as number | null)],
    nota: [this.p?.nota ?? ''],
  });

  // si el partido esta fuera de los dias/horas del grid tambien se ofrece su valor actual
  readonly dias = [
    ...this.datos.jornada.grid.dias.map((d) => ({ valor: d.fecha, etiqueta: `${d.etiqueta} ${d.fecha.slice(8)}` })),
    ...(this.p && !this.datos.jornada.grid.dias.some((d) => d.fecha === this.p!.fecha) ? [{ valor: this.p.fecha, etiqueta: this.p.fecha }] : []),
  ];
  readonly horas = this.p && !HORAS_TORNEO.includes(this.p.hora) ? [...HORAS_TORNEO, this.p.hora] : HORAS_TORNEO;

  private readonly localId = toSignal(this.formulario.controls.equipoLocalId.valueChanges, {
    initialValue: this.formulario.controls.equipoLocalId.value,
  });

  // en fase de grupos el rival debe ser del mismo grupo y no haberse enfrentado ya
  rivales = computed(() => {
    const localId = this.localId();
    const local = this.datos.equipos.find((e) => e.id === localId);
    if (!local || !this.esFaseGrupos) {
      return this.datos.equipos.filter((e) => e.id !== localId);
    }
    const yaJugaron = new Set(
      this.datos.partidosFase
        .filter((x) => x.id !== this.p?.id && (x.equipoLocal.id === local.id || x.equipoVisitante.id === local.id))
        .map((x) => (x.equipoLocal.id === local.id ? x.equipoVisitante.id : x.equipoLocal.id)),
    );
    return this.datos.equipos.filter((e) => e.id !== local.id && e.grupoId === local.grupoId && !yaJugaron.has(e.id));
  });

  guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const v = this.formulario.getRawValue();
    const partido: IPartidoGuardar = {
      jornadaId: this.datos.jornada.id,
      equipoLocalId: Number(v.equipoLocalId),
      equipoVisitanteId: Number(v.equipoVisitanteId),
      fecha: v.fecha!,
      hora: v.hora!,
      canchaId: v.canchaId ?? null,
      arbitroId: v.arbitroId ?? null,
      nota: v.nota?.trim() || null,
    };
    this.guardando.set(true);
    const peticion = this.p ? this.partidosService.actualizarPartido(this.p.id, partido) : this.partidosService.crearPartido(partido);
    peticion.subscribe({
      next: (guardado) => {
        this.notificacion.exito(this.p ? 'Partido actualizado.' : 'Partido agregado.');
        this.dialogRef.close(guardado);
      },
      error: (err) => {
        this.notificacion.error(err);
        this.guardando.set(false);
      },
    });
  }

  eliminar(): void {
    if (!this.p) return;
    this.confirmacion
      .confirmar({
        titulo: 'Eliminar partido',
        mensaje: `${this.p.equipoLocal.nombre} vs ${this.p.equipoVisitante.nombre}. También se borran sus goles y tarjetas.`,
        textoAceptar: 'Eliminar',
        peligroso: true,
      })
      .subscribe(() =>
        this.partidosService.eliminarPartido(this.p!.id).subscribe({
          next: () => {
            this.notificacion.exito('Partido eliminado.');
            this.dialogRef.close(true);
          },
          error: (err) => this.notificacion.error(err),
        }),
      );
  }
}
