import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { switchMap } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ConfirmacionService } from '../../../core/services/confirmacion.service';
import { NotificacionService } from '../../../core/services/notificacion.service';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { IAviso } from '../../models/IAviso';
import { AvisosService } from '../../services/avisos.service';
import { FormularioAviso } from '../formulario-aviso/formulario-aviso';

@Component({
  selector: 'app-admin-avisos',
  imports: [DatePipe, MatButtonModule, MatIconModule, MatTooltipModule, Cargando],
  template: `
    <div class="pagina">
      <header class="encabezado-pagina">
        <div>
          <h1>Objetos perdidos</h1>
          <p>Los avisos sin entregar se muestran en el sitio público.</p>
        </div>
        <button matButton="filled" (click)="abrirFormulario()"><mat-icon>add</mat-icon> Nuevo aviso</button>
      </header>
      @if (error()) {
        <p class="error-carga">{{ error() }}</p>
      } @else if (!avisos()) {
        <app-cargando />
      } @else {
        <div class="tabla-contenedor">
          <table class="tabla">
            <thead><tr><th>Objeto</th><th>Dónde</th><th>Reportado</th><th>Estado</th><th></th></tr></thead>
            <tbody>
              @for (a of avisos(); track a.id) {
                <tr>
                  <td class="envolver">{{ a.titulo }} @if (a.descripcion) { <br /><small class="texto-secundario">{{ a.descripcion }}</small> }</td>
                  <td>{{ a.ubicacion }}</td>
                  <td>{{ a.fechaReporte | date: 'd MMM' }}</td>
                  <td><span class="chip" [class.publicada]="a.resuelto">{{ a.resuelto ? 'Entregado' : 'Sin entregar' }}</span></td>
                  <td class="acciones-celda">
                    @if (!a.resuelto) {
                      <button matIconButton matTooltip="Marcar como entregado" (click)="resolver(a)"><mat-icon>task_alt</mat-icon></button>
                    }
                    <button matIconButton matTooltip="Editar" (click)="abrirFormulario(a)"><mat-icon>edit</mat-icon></button>
                    <button matIconButton matTooltip="Eliminar" (click)="eliminar(a)"><mat-icon>delete</mat-icon></button>
                  </td>
                </tr>
              } @empty {
                <tr><td colspan="5" class="vacio">No hay avisos.</td></tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
})
export class AdminAvisos implements OnInit {
  private readonly avisosService = inject(AvisosService);
  private readonly dialog = inject(MatDialog);
  private readonly confirmacion = inject(ConfirmacionService);
  private readonly notificacion = inject(NotificacionService);

  avisos = signal<IAviso[] | null>(null);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.cargar();
  }

  private cargar(): void {
    this.avisosService.obtenerAvisos(true).subscribe({
      next: (avisos) => this.avisos.set(avisos),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }

  abrirFormulario(aviso?: IAviso): void {
    this.dialog
      .open(FormularioAviso, { data: aviso ?? null, width: '520px' })
      .afterClosed()
      .subscribe((guardado) => guardado && this.cargar());
  }

  resolver(aviso: IAviso): void {
    this.avisosService.resolverAviso(aviso.id).subscribe({
      next: () => this.cargar(),
      error: (err) => this.notificacion.error(err),
    });
  }

  eliminar(aviso: IAviso): void {
    this.confirmacion
      .confirmar({ titulo: 'Eliminar aviso', mensaje: aviso.titulo, textoAceptar: 'Eliminar', peligroso: true })
      .pipe(switchMap(() => this.avisosService.eliminarAviso(aviso.id)))
      .subscribe({
        next: () => this.cargar(),
        error: (err) => this.notificacion.error(err),
      });
  }
}
