import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private currentTheme = new BehaviorSubject<string>('light');
  private currentLanguage = new BehaviorSubject<string>('fr');

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    const savedTheme = localStorage.getItem('theme');
    const savedLanguage = localStorage.getItem('language');
    
    if (savedTheme) {
      this.currentTheme.next(savedTheme);
      this.applyTheme(savedTheme);
    } else {
      // Apply default theme
      this.applyTheme('light');
    }
    
    if (savedLanguage) {
      this.currentLanguage.next(savedLanguage);
    }
  }

  getTheme(): BehaviorSubject<string> {
    return this.currentTheme;
  }

  getLanguage(): BehaviorSubject<string> {
    return this.currentLanguage;
  }

  setTheme(theme: string): void {
    this.currentTheme.next(theme);
    localStorage.setItem('theme', theme);
    this.applyTheme(theme);
  }

  setLanguage(language: string): void {
    this.currentLanguage.next(language);
    localStorage.setItem('language', language);
    this.applyLanguage(language);
  }

  private applyTheme(theme: string): void {
    const body = document.body;
    body.classList.remove('theme-light', 'theme-dark', 'theme-auto', 'dark-mode', 'light-mode');
    
    body.classList.add(`theme-${theme}`);

    let activeTheme = theme;
    if (theme === 'auto') {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        activeTheme = 'dark';
      } else {
        activeTheme = 'light';
      }
    }

    if (activeTheme === 'dark') {
      body.classList.add('dark-mode', 'theme-dark');
    } else {
      body.classList.add('light-mode', 'theme-light');
    }
    
    // Force reflow to ensure theme is applied
    body.style.display = 'none';
    body.offsetHeight; // Trigger reflow
    body.style.display = '';
  }

  private applyLanguage(language: string): void {
    // Mettre à jour les attributs HTML pour l'accessibilité
    document.documentElement.lang = language;
    
    // Mettre à jour les textes de l'interface si nécessaire
    this.updateUITexts(language);
  }

  private updateUITexts(language: string): void {
    // Logique pour mettre à jour les textes selon la langue
    // Pour l'instant, on garde les textes en français
    // Vous pouvez étendre cette fonctionnalité plus tard
  }

  toggleTheme(): void {
    const current = this.currentTheme.value;
    const newTheme = current === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }

  isDarkMode(): boolean {
    return this.currentTheme.value === 'dark';
  }
}
