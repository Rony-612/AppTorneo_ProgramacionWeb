import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Router, RouterLink } from '@angular/router';
import { mensajeDeError } from '../../../core/utils/mensaje-error';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule, RouterLink, MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, MatProgressBarModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly form = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  // ?regresar=/admin/... lo pone el guard cuando se intento abrir una pagina sin sesion
  regresar = input<string>();

  enviando = signal(false);
  error = signal<string | null>(null);
  verPassword = signal(false);

  formulario = this.form.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  iniciarSesion(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const { email, password } = this.formulario.getRawValue();
    this.enviando.set(true);
    this.error.set(null);

    this.auth.login(email.trim(), password).subscribe({
      next: () => {
        const destino = this.regresar()?.startsWith('/admin') ? this.regresar()! : '/admin';
        this.router.navigateByUrl(destino);
      },
      error: (err) => {
        this.error.set(mensajeDeError(err, 'No se pudo iniciar sesión.'));
        this.enviando.set(false);
      },
    });
  }
}
