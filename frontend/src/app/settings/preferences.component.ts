import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ThemeService } from '../services/theme.service';
import { TranslationService } from '../services/translation.service';
import { AuthService } from '../services/auth.service';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'app-preferences',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  template: `
    <div class="preferences-container">
      <div class="back-button-container">
        <button type="button" class="back-button" (click)="goBack()">
          ← {{ 'backToSettings' | translate }}
        </button>
      </div>
      
      <div class="preferences-header">
        <h1>{{ 'preferences' | translate }}</h1>
        <p>{{ 'preferencesDesc' | translate }}</p>
      </div>
      
      <div class="preferences-content">
        <div class="preferences-section">
          <h2>{{ 'langRegion' | translate }}</h2>
          <form (ngSubmit)="onSubmit()" class="preferences-form">
            <div class="form-group">
              <label for="language">{{ 'language' | translate }}</label>
              <select id="language" [(ngModel)]="preferences.language" name="language" (change)="onLanguageChange()">
                <option value="fr">Français</option>
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="de">Deutsch</option>
                <option value="it">Italiano</option>
                <option value="pt">Português</option>
                <option value="ar">العربية (Arabe)</option>
              </select>
              <small class="form-hint">{{ 'interfaceLangDesc' | translate }}</small>
            </div>
            
            <div class="form-group">
              <label for="timezone">{{ 'timezone' | translate }}</label>
              <select id="timezone" [(ngModel)]="preferences.timezone" name="timezone" (change)="onPreferenceChange()">
                <option value="UTC">UTC</option>
                <option value="Europe/Paris">Europe/Paris</option>
                <option value="Europe/London">Europe/London</option>
                <option value="America/New_York">America/New_York</option>
                <option value="America/Los_Angeles">America/Los_Angeles</option>
                <option value="Asia/Tokyo">Asia/Tokyo</option>
                <option value="Asia/Shanghai">Asia/Shanghai</option>
              </select>
              <small class="form-hint">{{ 'timezoneDesc' | translate }}</small>
            </div>
            
            <div class="form-group">
              <label for="dateFormat">{{ 'dateFormat' | translate }}</label>
              <select id="dateFormat" [(ngModel)]="preferences.dateFormat" name="dateFormat" (change)="onPreferenceChange()">
                <option value="DD/MM/YYYY">JJ/MM/AAAA</option>
                <option value="MM/DD/YYYY">MM/JJ/AAAA</option>
                <option value="YYYY-MM-DD">AAAA-MM-JJ</option>
                <option value="DD.MM.YYYY">JJ.MM.AAAA</option>
              </select>
            </div>
            
            <div class="form-group">
              <label for="timeFormat">{{ 'timeFormat' | translate }}</label>
              <select id="timeFormat" [(ngModel)]="preferences.timeFormat" name="timeFormat" (change)="onPreferenceChange()">
                <option value="24h">24 heures</option>
                <option value="12h">12 heures (AM/PM)</option>
              </select>
            </div>
          </form>
        </div>
        
        <div class="preferences-section">
          <h2>{{ 'appearance' | translate }}</h2>
          <form class="appearance-form">
            <div class="form-group">
              <label for="theme">{{ 'theme' | translate }}</label>
              <div class="theme-options">
                <div class="theme-option" 
                     [class.active]="preferences.theme === 'light'" 
                     (click)="setTheme('light')">
                  <div class="theme-preview light-theme"></div>
                  <span>{{ 'light' | translate }}</span>
                </div>
                <div class="theme-option" 
                     [class.active]="preferences.theme === 'dark'" 
                     (click)="setTheme('dark')">
                  <div class="theme-preview dark-theme"></div>
                  <span>{{ 'dark' | translate }}</span>
                </div>
                <div class="theme-option" 
                     [class.active]="preferences.theme === 'auto'" 
                     (click)="setTheme('auto')">
                  <div class="theme-preview auto-theme"></div>
                  <span>{{ 'auto' | translate }}</span>
                </div>
              </div>
              <small class="form-hint">{{ 'autoThemeHint' | translate }}</small>
            </div>
            
            <div class="form-group">
              <label for="fontSize">{{ 'fontSize' | translate }}</label>
              <div class="font-size-controls">
                <button type="button" class="font-btn" (click)="decreaseFontSize()">A-</button>
                <span class="font-size-display">{{ preferences.fontSize }}px</span>
                <button type="button" class="font-btn" (click)="increaseFontSize()">A+</button>
              </div>
            </div>
            
            <div class="form-group">
              <label>
                <input type="checkbox" [(ngModel)]="preferences.animations" name="animations" (change)="onPreferenceChange()">
                {{ 'animations' | translate }}
              </label>
            </div>
            
            <div class="form-group">
              <label>
                <input type="checkbox" [(ngModel)]="preferences.compactMode" name="compactMode" (change)="onPreferenceChange()">
                {{ 'compactMode' | translate }}
              </label>
            </div>
          </form>
        </div>
        
        <div class="preferences-section">
          <h2>{{ 'performance' | translate }}</h2>
          <form class="performance-form">
            <div class="form-group">
              <label>
                <input type="checkbox" [(ngModel)]="preferences.autoSave" name="autoSave" (change)="onPreferenceChange()">
                {{ 'autoSave' | translate }}
              </label>
            </div>
            
            <div class="form-group">
              <label for="autoSaveInterval">{{ 'autoSaveInterval' | translate }}</label>
              <input type="number" id="autoSaveInterval" 
                     [(ngModel)]="preferences.autoSaveInterval" 
                     name="autoSaveInterval" 
                     min="1" max="30" 
                     (change)="onPreferenceChange()"
                     [disabled]="!preferences.autoSave">
            </div>
            
            <div class="form-group">
              <label>
                <input type="checkbox" [(ngModel)]="preferences.cacheData" name="cacheData" (change)="onPreferenceChange()">
                {{ 'cacheData' | translate }}
              </label>
            </div>
          </form>
        </div>
        
        <div class="preferences-actions">
          <button type="button" class="btn-secondary" (click)="resetForm()">{{ 'reset' | translate }}</button>
          <button type="submit" class="btn-primary" (click)="onSubmit()">{{ 'validateChanges' | translate }}</button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `.preferences-container {
      padding: 40px 20px;
      max-width: 100%;
      margin: 0 auto;
      background: #f8f9fa;
      min-height: 100vh;
    }
    
    .back-button-container {
      margin-bottom: 20px;
    }
    
    .back-button {
      background-color: #6c757d;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 500;
      transition: all 0.2s;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    
    .back-button:hover {
      background-color: #5a6268;
      transform: translateY(-1px);
    }
    
    .preferences-header {
      text-align: center;
      margin-bottom: 40px;
    }
    
    .preferences-header h1 {
      color: #2c3e50;
      font-size: 2.5rem;
      margin-bottom: 10px;
      font-weight: 700;
    }
    
    .preferences-header p {
      color: #6c757d;
      font-size: 1.1rem;
      margin: 0;
    }
    
    .preferences-content {
      background: white;
      border-radius: 12px;
      padding: 40px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    }
    
    .preferences-section {
      margin-bottom: 40px;
    }
    
    .preferences-section:last-child {
      margin-bottom: 0;
    }
    
    .preferences-section h2 {
      color: #2c3e50;
      font-size: 1.5rem;
      margin-bottom: 25px;
      padding-bottom: 10px;
      border-bottom: 2px solid #e9ecef;
      font-weight: 600;
    }
    
    .preferences-form, .appearance-form, .performance-form {
      display: flex;
      flex-direction: column;
      gap: 25px;
    }
    
    .form-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .form-group label {
      font-weight: 600;
      color: #2c3e50;
      font-size: 0.95rem;
    }
    
    .form-group input[type="checkbox"] {
      margin-right: 10px;
      width: auto;
    }
    
    .form-group label:has(input[type="checkbox"]) {
      flex-direction: row;
      align-items: center;
    }
    
    select, input[type="number"] {
      padding: 12px;
      border: 1px solid #ddd;
      border-radius: 6px;
      font-size: 1rem;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    
    select:focus, input[type="number"]:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 3px rgba(0,123,255,0.1);
    }
    
    select:disabled, input[type="number"]:disabled {
      background-color: #f8f9fa;
      opacity: 0.6;
      cursor: not-allowed;
    }
    
    .form-hint {
      color: #6c757d;
      font-size: 0.85rem;
      font-style: italic;
    }
    
    .theme-options {
      display: flex;
      gap: 15px;
      margin-top: 10px;
    }
    
    .theme-option {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 15px;
      border: 2px solid #e9ecef;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
      flex: 1;
    }
    
    .theme-option:hover {
      border-color: #007bff;
      background-color: #f8f9fa;
    }
    
    .theme-option.active {
      border-color: #007bff;
      background-color: #e7f3ff;
    }
    
    .theme-preview {
      width: 40px;
      height: 30px;
      border-radius: 4px;
      margin-bottom: 8px;
      border: 1px solid #ddd;
    }
    
    .light-theme {
      background: linear-gradient(135deg, #ffffff 50%, #f8f9fa 50%);
    }
    
    .dark-theme {
      background: linear-gradient(135deg, #2c3e50 50%, #34495e 50%);
    }
    
    .auto-theme {
      background: linear-gradient(135deg, #ffffff 33%, #f8f9fa 33%, #f8f9fa 66%, #2c3e50 66%);
    }
    
    .font-size-controls {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    
    .font-btn {
      background: var(--primary-color);
      color: white;
      border: none;
      border-radius: 4px;
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-weight: bold;
      transition: background-color 0.2s;
    }
    
    .font-btn:hover {
      background: var(--secondary-color);
    }
    
    .font-size-display {
      font-weight: 600;
      color: #2c3e50;
      min-width: 50px;
      text-align: center;
    }
    
    .preferences-actions {
      display: flex;
      justify-content: flex-end;
      gap: 15px;
      padding-top: 30px;
      border-top: 1px solid #e9ecef;
    }
    
    .btn-primary, .btn-secondary {
      padding: 12px 24px;
      border: none;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
      text-decoration: none;
      display: inline-block;
    }
    
    .btn-primary {
      background-color: #007bff;
      color: white;
    }
    
    .btn-primary:hover {
      background-color: #0056b3;
      transform: translateY(-1px);
    }
    
    .btn-secondary {
      background-color: #6c757d;
      color: white;
    }
    
    .btn-secondary:hover {
      background-color: #5a6268;
      transform: translateY(-1px);
    }
    
    @media (max-width: 768px) {
      .preferences-container {
        padding: 20px 15px;
      }
      
      .preferences-header h1 {
        font-size: 2rem;
      }
      
      .preferences-content {
        padding: 25px;
      }
      
      .theme-options {
        flex-direction: column;
      }
      
      .preferences-actions {
        flex-direction: column;
        gap: 10px;
      }
      
      .btn-primary, .btn-secondary {
        width: 100%;
        text-align: center;
      }
    }
  `]
})
export class PreferencesComponent {
  constructor(
    private router: Router, 
    private themeService: ThemeService, 
    private translationService: TranslationService,
    private authService: AuthService
  ) {
    const user = this.authService.currentUserValue as any;
    if (user && user.preferencesJson) {
      try {
        const savedPrefs = JSON.parse(user.preferencesJson);
        this.preferences = { ...this.preferences, ...savedPrefs };
      } catch (e) {
        console.error('Erreur lors du chargement des préférences:', e);
      }
    }
    
    this.preferences.theme = this.themeService.getTheme().value;
    this.preferences.language = this.translationService.getLanguage().value;
    this.originalPreferences = { ...this.preferences };
  }

  preferences = {
    language: 'fr',
    timezone: 'Europe/Paris',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24h',
    theme: 'light',
    fontSize: 16,
    animations: true,
    compactMode: false,
    autoSave: true,
    autoSaveInterval: 5,
    cacheData: true
  };

  originalPreferences = { ...this.preferences };

  onSubmit() {
    this.authService.updatePreferences(this.preferences).subscribe({
      next: () => {
        console.log('Preferences saved:', this.preferences);
        this.originalPreferences = { ...this.preferences };
        this.themeService.setTheme(this.preferences.theme);
        alert('Préférences sauvegardées avec succès dans la base de données !');
      },
      error: (err) => {
        console.error('Erreur de sauvegarde des préférences:', err);
        alert('Erreur lors de la sauvegarde des préférences.');
      }
    });
  }

  resetForm() {
    this.preferences = { ...this.originalPreferences };
    this.themeService.setTheme(this.preferences.theme);
    this.translationService.setLanguage(this.preferences.language);
  }

  onPreferenceChange() {
    console.log('Preferences changed:', this.preferences);
  }

  onLanguageChange() {
    this.translationService.setLanguage(this.preferences.language);
    this.onPreferenceChange();
    
    // Add right-to-left support for Arabic
    if (this.preferences.language === 'ar') {
      document.body.setAttribute('dir', 'rtl');
    } else {
      document.body.removeAttribute('dir');
    }
  }

  setTheme(theme: string) {
    this.preferences.theme = theme;
    this.themeService.setTheme(theme);
    this.onPreferenceChange();
  }

  increaseFontSize() {
    if (this.preferences.fontSize < 24) {
      this.preferences.fontSize += 2;
      this.onPreferenceChange();
    }
  }

  decreaseFontSize() {
    if (this.preferences.fontSize > 12) {
      this.preferences.fontSize -= 2;
      this.onPreferenceChange();
    }
  }

  goBack() {
    this.router.navigate(['/settings']);
  }
}
