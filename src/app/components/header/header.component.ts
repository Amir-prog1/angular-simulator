import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { Observable } from 'rxjs';

import { AuthService } from '../../features/auth/services/auth.service';
import { IAuthUser } from '../../features/auth/models/auth.interface';
import { ThemeService } from '../../services/theme.service';

interface NavLink {
  id: string;
  title: string;
  route: string;
}

type ThemeName = 'Aura' | 'Nora' | 'Lara';

interface ThemeOption {
  label: string;
  value: ThemeName;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    AsyncPipe,
    DatePipe,
    FormsModule,
    RouterLink,
    RouterLinkActive,
    FontAwesomeModule,
    SelectButtonModule,
    ToggleSwitchModule,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {

  themeService: ThemeService = inject(ThemeService);

  private authService: AuthService = inject(AuthService);
  private router: Router = inject(Router);

  currentUser$: Observable<IAuthUser | null> = this.authService.currentUser$;

  companyName: string = 'РУМТИБЕТ';
  currentDate: Date = new Date();

  navLinks: NavLink[] = [
    { id: 'home-nav-link', title: 'Главная', route: '/' },
    { id: 'users-nav-link', title: 'Пользователи', route: '/users' },
  ];

  themeOptions: ThemeOption[] = [
    { label: 'Aura', value: 'Aura' },
    { label: 'Nora', value: 'Nora' },
    { label: 'Lara', value: 'Lara' },
  ];

  faSun: IconDefinition = faSun;
  faMoon: IconDefinition = faMoon;

  onColorModeChange(isDark: boolean): void {
    this.themeService.setColorMode(isDark ? 'dark' : 'light');
  }

  onThemeChange(theme: ThemeName | null): void {
    if (theme) {
      this.themeService.setTheme(theme);
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

}