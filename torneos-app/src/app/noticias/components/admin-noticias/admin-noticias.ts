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
import { INoticia } from '../../models/INoticia';
import { NoticiasService } from '../../services/noticias.service';
import { FormularioNoticia } from '../formulario-noticia/formulario-noticia';

@Component({
  selector: 'app-admin-noticias',
  imports: [DatePipe, MatButtonModule, MatIconModule, MatTooltipModule, Cargando],
  template: `
    <div class="pagina">
      <header class="encabezado-pagina">
        <h1>Noticias</h1>
        <button matButton="filled" (click)="abrirFormulario()"><mat-icon>add</mat-icon> Nueva noticia</button>
      </header>
      @if (error()) {
        <p class="error-carga">{{ error() }}</p>
      } @else if (!noticias()) {
        <app-cargando />
      } @else {
        <div class="tabla-contenedor">
          <table class="tabla">
            <thead><tr><th>Título</th><th>Publicada</th><th>Autor</th><th></th></tr></thead>
            <tbody>
              @for (n of noticias(); track n.id) {
                <tr>
                  <td class="envolver">{{ n.titulo }}</td>
                  <td>{{ n.fechaPublicacion | date: 'd MMM y, HH:mm' }}</td>
                  <td class="texto-secundario">{{ n.autor }}</td>
                  <td class="acciones-celda">
                    <button matIconButton matTooltip="Editar" (click)="abrirFormulario(n)"><mat-icon>edit</mat-icon></button>
                    <button matIconButton matTooltip="Eliminar" (click)="eliminar(n)"><mat-icon>delete</mat-icon></button>
                  </td>
                </tr>
              } @empty {
                <tr><td colspan="4" class="vacio">No hay noticias.</td></tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
})
export class AdminNoticias implements OnInit {
  private readonly noticiasService = inject(NoticiasService);
  private readonly dialog = inject(MatDialog);
  private readonly confirmacion = inject(ConfirmacionService);
  private readonly notificacion = inject(NotificacionService);

  noticias = signal<INoticia[] | null>(null);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.cargar();
  }

  private cargar(): void {
    this.noticiasService.obtenerNoticias().subscribe({
      next: (noticias) => this.noticias.set(noticias),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }

  abrirFormulario(noticia?: INoticia): void {
    this.dialog
      .open(FormularioNoticia, { data: noticia ?? null, width: '640px' })
      .afterClosed()
      .subscribe((guardada) => guardada && this.cargar());
  }

  eliminar(noticia: INoticia): void {
    this.confirmacion
      .confirmar({ titulo: 'Eliminar noticia', mensaje: noticia.titulo, textoAceptar: 'Eliminar', peligroso: true })
      .pipe(switchMap(() => this.noticiasService.eliminarNoticia(noticia.id)))
      .subscribe({
        next: () => {
          this.notificacion.exito('Noticia eliminada.');
          this.cargar();
        },
        error: (err) => this.notificacion.error(err),
      });
  }
}
