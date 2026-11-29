import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { map } from 'rxjs/operators';
import { AuthService } from '../../core/services/auth.service';
import { MENU_ADMIN } from '../menus';

/** Layout del panel de administracion, mismo patron que el navigation-bar del semestre. */
@Component({
  selector: 'app-admin-navigation',
  templateUrl: './admin-navigation.html',
  styleUrl: './admin-navigation.scss',
  imports: [
    MatToolbarModule, MatButtonModule, MatSidenavModule, MatListModule, MatIconModule, MatMenuModule, MatDividerModule,
    RouterOutlet, RouterLink, RouterLinkActive,
  ],
})
export class AdminNavigation {
  private readonly breakpointObserver = inject(BreakpointObserver);
  protected readonly auth = inject(AuthService);
  protected readonly menu = MENU_ADMIN;

  readonly isHandset = toSignal(
    this.breakpointObserver.observe(Breakpoints.Handset).pipe(map((result) => result.matches)),
    { initialValue: false },
  );
}
