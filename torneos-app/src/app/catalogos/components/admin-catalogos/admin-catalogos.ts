import { Component, inject, OnInit, signal } from '@angular/core';
import { forkJoin, Observable, switchMap } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ConfirmacionService } from '../../../core/services/confirmacion.service';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { IArbitro, ICancha } from '../../models/ICatalogo';
import { CatalogosService } from '../../services/catalogos.service';

type Tipo = 'canchas' | 'arbitros';

interface IRegistro {
  id: number;
  nombre: string;
  extra: string | null; // ubicacion de la cancha o contacto del arbitro
}

/** Canchas y arbitros: dos catalogos chicos con la misma forma, se editan en linea. */
@Component({
  selector: 'app-admin-catalogos',
  imports: [FormsModule, MatCardModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, MatTooltipModule, Cargando],
  templateUrl: './admin-catalogos.html',
  styles: `
    .catalogos { display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 20px; }
    ul { list-style: none; margin: 0 0 12px; padding: 0; }
    li { display: flex; align-items: center; gap: 8px; padding: 6px 0; border-bottom: 1px solid var(--mat-sys-outline-variant); }
    li .datos { flex: 1; }
    li small { display: block; }
    .edicion { display: flex; flex-wrap: wrap; gap: 8px; align-items: baseline; }
    .edicion mat-form-field { flex: 1 1 140px; }
  `,
})
export class AdminCatalogos implements OnInit {
  private readonly catalogosService = inject(CatalogosService);
  private readonly confirmacion = inject(ConfirmacionService);
  private readonly notificacion = inject(NotificacionService);

  readonly secciones: { tipo: Tipo; titulo: string; etiquetaExtra: string }[] = [
    { tipo: 'canchas', titulo: 'Canchas', etiquetaExtra: 'Ubicación' },
    { tipo: 'arbitros', titulo: 'Árbitros', etiquetaExtra: 'Contacto' },
  ];

  registros = signal<Record<Tipo, IRegistro[]> | null>(null);
  error = signal<string | null>(null);
  // formulario en linea de cada catalogo; id null = alta
  edicion: Record<Tipo, { id: number | null; nombre: string; extra: string }> = {
    canchas: { id: null, nombre: '', extra: '' },
    arbitros: { id: null, nombre: '', extra: '' },
  };

  ngOnInit(): void {
    this.cargar();
  }

  private cargar(): void {
    forkJoin({ canchas: this.catalogosService.obtenerCanchas(), arbitros: this.catalogosService.obtenerArbitros() }).subscribe({
      next: ({ canchas, arbitros }) =>
        this.registros.set({
          canchas: canchas.map((c: ICancha) => ({ id: c.id, nombre: c.nombre, extra: c.ubicacion })),
          arbitros: arbitros.map((a: IArbitro) => ({ id: a.id, nombre: a.nombre, extra: a.contacto })),
        }),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }

  editar(tipo: Tipo, registro: IRegistro): void {
    this.edicion[tipo] = { id: registro.id, nombre: registro.nombre, extra: registro.extra ?? '' };
  }

  cancelar(tipo: Tipo): void {
    this.edicion[tipo] = { id: null, nombre: '', extra: '' };
  }

  guardar(tipo: Tipo): void {
    const { id, nombre, extra } = this.edicion[tipo];
    if (!nombre.trim()) return;
    const valorExtra = extra.trim() || null;
    const peticion: Observable<unknown> =
      tipo === 'canchas'
        ? this.catalogosService.guardarCancha({ nombre: nombre.trim(), ubicacion: valorExtra }, id ?? undefined)
        : this.catalogosService.guardarArbitro({ nombre: nombre.trim(), contacto: valorExtra }, id ?? undefined);
    peticion.subscribe({
      next: () => {
        this.notificacion.exito('Guardado.');
        this.cancelar(tipo);
        this.cargar();
      },
      error: (err) => this.notificacion.error(err),
    });
  }

  eliminar(tipo: Tipo, registro: IRegistro): void {
    this.confirmacion
      .confirmar({ titulo: `Eliminar ${registro.nombre}`, mensaje: 'Solo se puede si no tiene partidos asignados.', textoAceptar: 'Eliminar', peligroso: true })
      .pipe(switchMap(() => (tipo === 'canchas' ? this.catalogosService.eliminarCancha(registro.id) : this.catalogosService.eliminarArbitro(registro.id))))
      .subscribe({
        next: () => this.cargar(),
        error: (err) => this.notificacion.error(err),
      });
  }
}
