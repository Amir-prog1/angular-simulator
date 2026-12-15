import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { LocalStorageService } from './local-storage.service';

import Aura from '@primeuix/themes/aura';
import Lara from '@primeuix/themes/lara';
import Nora from '@primeuix/themes/nora';
import { usePreset } from '@primeuix/themes';

type ThemeName = 'Aura' | 'Nora' | 'Lara';
type ColorMode = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {

  private localStorageService: LocalStorageService = inject(LocalStorageService);
  private document: Document = inject(DOCUMENT);

  private defaultTheme: ThemeName = 'Aura';
  private defaultColorMode: ColorMode = 'light';

  private themeStorageKey: string = 'app-theme';
  private colorModeStorageKey: string = 'app-color-mode';

  private themeSubject: BehaviorSubject<ThemeName> = new BehaviorSubject<ThemeName>(
    this.getInitialTheme(),
  );
  theme$: Observable<ThemeName> = this.themeSubject.asObservable();

  private colorModeSubject: BehaviorSubject<ColorMode> = new BehaviorSubject<ColorMode>(
    this.getInitialColorMode(),
  );
  colorMode$: Observable<ColorMode> = this.colorModeSubject.asObservable();

  constructor() {
    this.setTheme(this.themeSubject.value);
    this.setColorMode(this.colorModeSubject.value);
  }

  setTheme(theme: ThemeName): void {
    switch (theme) {
      case 'Aura':
        usePreset(Aura);
        break;
      case 'Nora':
        usePreset(Nora);
        break;
      case 'Lara':
        usePreset(Lara);
        break;
    }

    this.themeSubject.next(theme);
    this.localStorageService.setItem(this.themeStorageKey, theme);
  }

  setColorMode(colorMode: ColorMode): void {
    const htmlElement: HTMLElement = this.document.documentElement;

    htmlElement.classList.toggle('app-dark', colorMode === 'dark');

    this.colorModeSubject.next(colorMode);
    this.localStorageService.setItem(this.colorModeStorageKey, colorMode);
  }

  private getInitialTheme(): ThemeName {
    const savedTheme: string | null = this.localStorageService.getItem<string>(
      this.themeStorageKey,
    );

    if (
      savedTheme === 'Aura' ||
      savedTheme === 'Nora' ||
      savedTheme === 'Lara'
    ) {
      return savedTheme;
    }

    return this.defaultTheme;
  }

  private getInitialColorMode(): ColorMode {
    const savedColorMode: string | null = this.localStorageService.getItem<string>(
      this.colorModeStorageKey,
    );

    if (savedColorMode === 'light' || savedColorMode === 'dark') {
      return savedColorMode;
    }

    return this.defaultColorMode;
  }

}