import { BreakpointObserver } from '@angular/cdk/layout';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { map } from 'rxjs/operators';
import { AuthService } from '../../core/services/auth.service';
import { MENU_PUBLICO } from '../menus';

/** Layout del sitio publico: menu en la barra en escritorio y lateral en celular. */
@Component({
  selector: 'app-navigation-bar',
  templateUrl: './navigation-bar.component.html',
  styleUrl: './navigation-bar.component.scss',
  imports: [
    MatToolbarModule, MatButtonModule, MatSidenavModule, MatIconModule,
    RouterOutlet, RouterLink, RouterLinkActive,
  ],
})
export class NavigationBarComponent {
  private readonly breakpointObserver = inject(BreakpointObserver);
  protected readonly auth = inject(AuthService);
  protected readonly menu = MENU_PUBLICO;

  // por debajo de 1100px los 9 enlaces ya no caben en la barra
  readonly esCompacto = toSignal(
    this.breakpointObserver.observe('(max-width: 1099.98px)').pipe(map((r) => r.matches)),
    { initialValue: false },
  );
}
