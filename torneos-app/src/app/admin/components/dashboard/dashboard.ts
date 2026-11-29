import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { Cargando } from '../../../shared/components/cargando/cargando';
import { IResumen } from '../../models/IResumen';
import { ResumenService } from '../../services/resumen.service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, DatePipe, MatCardModule, MatIconModule, MatProgressBarModule, Cargando],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  private readonly resumenService = inject(ResumenService);
  protected readonly auth = inject(AuthService);

  resumen = signal<IResumen | null>(null);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.resumenService.obtenerResumen().subscribe({
      next: (resumen) => this.resumen.set(resumen),
      error: (err) => this.error.set(mensajeDeError(err)),
    });
  }

  avance(r: IResumen): number {
    return r.faseRegular.esperados ? Math.round((r.faseRegular.jugados / r.faseRegular.esperados) * 100) : 0;
  }
}
