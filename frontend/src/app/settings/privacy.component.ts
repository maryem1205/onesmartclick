import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="privacy-container">
      <div class="back-button-container">
        <button type="button" class="back-button" (click)="goBack()">
          ← Retour aux paramètres
        </button>
      </div>
      
      <div class="privacy-header">
        <h1>Confidentialité</h1>
        <p>Contrôlez la visibilité de vos données et paramètres de sécurité</p>
      </div>
      
      <div class="privacy-content">
        <div class="privacy-section">
          <h2>👤 Visibilité du profil</h2>
          <div class="privacy-group">
            <div class="privacy-item">
              <div class="privacy-info">
                <h3>Profil public</h3>
                <p>Rendez votre profil visible par tout le monde</p>
              </div>
              <label class="switch">
                <input type="checkbox" [(ngModel)]="privacy.profilePublic" name="profilePublic" (change)="onPrivacyChange()">
                <span class="slider"></span>
              </label>
            </div>
            
            <div class="privacy-item">
              <div class="privacy-info">
                <h3>Afficher l'email publiquement</h3>
                <p>Permettez aux autres utilisateurs de voir votre adresse email</p>
              </div>
              <label class="switch">
                <input type="checkbox" [(ngModel)]="privacy.showEmail" name="showEmail" (change)="onPrivacyChange()">
                <span class="slider"></span>
              </label>
            </div>
            
            <div class="privacy-item">
              <div class="privacy-info">
                <h3>Permettre la recherche par nom</h3>
                <p>Les autres peuvent vous trouver en recherchant votre nom</p>
              </div>
              <label class="switch">
                <input type="checkbox" [(ngModel)]="privacy.allowSearch" name="allowSearch" (change)="onPrivacyChange()">
                <span class="slider"></span>
              </label>
            </div>
            
            <div class="privacy-item">
              <div class="privacy-info">
                <h3>Afficher le statut en ligne</h3>
                <p>Les autres peuvent voir quand vous êtes en ligne</p>
              </div>
              <label class="switch">
                <input type="checkbox" [(ngModel)]="privacy.showOnlineStatus" name="showOnlineStatus" (change)="onPrivacyChange()">
                <span class="slider"></span>
              </label>
            </div>
          </div>
        </div>
        
        <div class="privacy-section">
          <h2>🔒 Sécurité</h2>
          <form (ngSubmit)="onSubmit()" class="security-form">
            <div class="form-group">
              <label for="twoFactor">Authentification à deux facteurs</label>
              <select id="twoFactor" [(ngModel)]="privacy.twoFactor" name="twoFactor" (change)="onPrivacyChange()">
                <option value="disabled">Désactivée</option>
                <option value="sms">Par SMS</option>
                <option value="app">Application d'authentification</option>
                <option value="email">Par email</option>
              </select>
              <small class="form-hint">Ajoutez une couche de sécurité supplémentaire à votre compte</small>
            </div>
            
            <div class="form-group">
              <label>
                <input type="checkbox" [(ngModel)]="privacy.sessionAlert" name="sessionAlert" (change)="onPrivacyChange()">
                Recevoir des alertes pour les nouvelles connexions
              </label>
            </div>
            
            <div class="form-group">
              <label for="sessionTimeout">Déconnexion automatique (minutes)</label>
              <input type="number" id="sessionTimeout" [(ngModel)]="privacy.sessionTimeout" name="sessionTimeout" min="5" max="120" (change)="onPrivacyChange()">
              <small class="form-hint">Déconnexion automatique après inactivité</small>
            </div>
          </form>
        </div>
        
        <div class="privacy-section">
          <h2>📊 Données et analytics</h2>
          <div class="privacy-group">
            <div class="privacy-item">
              <div class="privacy-info">
                <h3>Partager les données d'utilisation anonymes</h3>
                <p>Aidez-nous à améliorer le service en partageant des statistiques anonymes</p>
              </div>
              <label class="switch">
                <input type="checkbox" [(ngModel)]="privacy.dataSharing" name="dataSharing" (change)="onPrivacyChange()">
                <span class="slider"></span>
              </label>
            </div>
            
            <div class="privacy-item">
              <div class="privacy-info">
                <h3>Cookies de suivi</h3>
                <p>Permettez le suivi pour une meilleure expérience personnalisée</p>
              </div>
              <label class="switch">
                <input type="checkbox" [(ngModel)]="privacy.cookies" name="cookies" (change)="onPrivacyChange()">
                <span class="slider"></span>
              </label>
            </div>
          </div>
        </div>
        
        <div class="privacy-actions">
          <button type="button" class="btn-secondary" (click)="resetForm()">Réinitialiser</button>
          <button type="submit" class="btn-primary" (click)="onSubmit()">Sauvegarder les paramètres</button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `.privacy-container {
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
    
    .privacy-header {
      text-align: center;
      margin-bottom: 40px;
    }
    
    .privacy-header h1 {
      color: #2c3e50;
      font-size: 2.5rem;
      margin-bottom: 10px;
      font-weight: 700;
    }
    
    .privacy-header p {
      color: #6c757d;
      font-size: 1.1rem;
      margin: 0;
    }
    
    .privacy-content {
      background: white;
      border-radius: 12px;
      padding: 40px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    }
    
    .privacy-section {
      margin-bottom: 40px;
    }
    
    .privacy-section:last-child {
      margin-bottom: 0;
    }
    
    .privacy-section h2 {
      color: #2c3e50;
      font-size: 1.5rem;
      margin-bottom: 25px;
      padding-bottom: 10px;
      border-bottom: 2px solid #e9ecef;
      font-weight: 600;
    }
    
    .privacy-group {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    
    .privacy-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px;
      border: 1px solid #e9ecef;
      border-radius: 8px;
      background: #f8f9fa;
      transition: background-color 0.2s;
    }
    
    .privacy-item:hover {
      background: #e9ecef;
    }
    
    .privacy-info {
      flex: 1;
      margin-right: 20px;
    }
    
    .privacy-info h3 {
      margin: 0 0 5px 0;
      color: #2c3e50;
      font-size: 1.1rem;
      font-weight: 600;
    }
    
    .privacy-info p {
      margin: 0;
      color: #6c757d;
      font-size: 0.9rem;
      line-height: 1.4;
    }
    
    .switch {
      position: relative;
      display: inline-block;
      width: 60px;
      height: 34px;
    }
    
    .switch input {
      opacity: 0;
      width: 0;
      height: 0;
    }
    
    .slider {
      position: absolute;
      cursor: pointer;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: #ccc;
      transition: .4s;
      border-radius: 34px;
    }
    
    .slider:before {
      position: absolute;
      content: "";
      height: 26px;
      width: 26px;
      left: 4px;
      bottom: 4px;
      background-color: white;
      transition: .4s;
      border-radius: 50%;
    }
    
    input:checked + .slider {
      background-color: var(--primary-color);
    }
    
    input:checked + .slider:before {
      transform: translateX(26px);
    }
    
    .security-form {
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
      border-color: var(--primary-color);
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
    
    .form-hint {
      color: #6c757d;
      font-size: 0.85rem;
      font-style: italic;
    }
    
    .privacy-actions {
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
      background-color: var(--primary-color);
      color: white;
    }
    
    .btn-primary:hover {
      background-color: var(--secondary-color);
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
      .privacy-container {
        padding: 20px 15px;
      }
      
      .privacy-header h1 {
        font-size: 2rem;
      }
      
      .privacy-content {
        padding: 25px;
      }
      
      .privacy-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 15px;
      }
      
      .privacy-info {
        margin-right: 0;
      }
      
      .switch {
        align-self: flex-end;
      }
      
      .privacy-actions {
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
export class PrivacyComponent {
  constructor(private router: Router) {}

  privacy = {
    profilePublic: false,
    showEmail: false,
    allowSearch: true,
    showOnlineStatus: true,
    twoFactor: 'disabled',
    sessionAlert: true,
    sessionTimeout: 30,
    dataSharing: false,
    cookies: true
  };

  originalPrivacy = { ...this.privacy };

  onSubmit() {
    console.log('Privacy settings saved:', this.privacy);
    this.originalPrivacy = { ...this.privacy };
    alert('Paramètres de confidentialité sauvegardés avec succès !');
  }

  resetForm() {
    this.privacy = { ...this.originalPrivacy };
  }

  onPrivacyChange() {
    console.log('Privacy settings changed:', this.privacy);
  }

  goBack() {
    this.router.navigate(['/settings']);
  }
}
