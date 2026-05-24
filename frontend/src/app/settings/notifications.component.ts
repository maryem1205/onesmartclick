import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="notifications-container">
      <div class="back-button-container">
        <button type="button" class="back-button" (click)="goBack()">
          ← Retour aux paramètres
        </button>
      </div>
      
      <div class="notifications-header">
        <h1>Notifications</h1>
        <p>Gérez vos préférences de notification et alertes</p>
      </div>
      
      <div class="notifications-content">
        <div class="notification-section">
          <h2>📧 Notifications par email</h2>
          <div class="notification-group">
            <div class="notification-item">
              <div class="notification-info">
                <h3>Notifications générales</h3>
                <p>Recevez des mises à jour importantes sur votre compte</p>
              </div>
              <label class="switch">
                <input type="checkbox" [(ngModel)]="notifications.email.general" name="general" (change)="onNotificationChange()">
                <span class="slider"></span>
              </label>
            </div>
            
            <div class="notification-item">
              <div class="notification-info">
                <h3>Messages et communications</h3>
                <p>Soyez notifié lorsque vous recevez de nouveaux messages</p>
              </div>
              <label class="switch">
                <input type="checkbox" [(ngModel)]="notifications.email.messages" name="messages" (change)="onNotificationChange()">
                <span class="slider"></span>
              </label>
            </div>
            
            <div class="notification-item">
              <div class="notification-info">
                <h3>Mises à jour de contenu</h3>
                <p>Informations sur les nouvelles fonctionnalités et améliorations</p>
              </div>
              <label class="switch">
                <input type="checkbox" [(ngModel)]="notifications.email.content" name="content" (change)="onNotificationChange()">
                <span class="slider"></span>
              </label>
            </div>
            
            <div class="notification-item">
              <div class="notification-info">
                <h3>Newsletter</h3>
                <p>Recevez notre newsletter mensuelle avec des astuces et actualités</p>
              </div>
              <label class="switch">
                <input type="checkbox" [(ngModel)]="notifications.email.newsletter" name="newsletter" (change)="onNotificationChange()">
                <span class="slider"></span>
              </label>
            </div>
          </div>
        </div>
        
        <div class="notification-section">
          <h2>📱 Notifications push</h2>
          <div class="notification-group">
            <div class="notification-item">
              <div class="notification-info">
                <h3>Alertes en temps réel</h3>
                <p>Recevez des notifications instantanées dans votre navigateur</p>
              </div>
              <label class="switch">
                <input type="checkbox" [(ngModel)]="notifications.push.realTime" name="realTime" (change)="onNotificationChange()">
                <span class="slider"></span>
              </label>
            </div>
            
            <div class="notification-item">
              <div class="notification-info">
                <h3>Rappels de tâches</h3>
                <p>Soyez rappelé de vos tâches et échéances importantes</p>
              </div>
              <label class="switch">
                <input type="checkbox" [(ngModel)]="notifications.push.reminders" name="reminders" (change)="onNotificationChange()">
                <span class="slider"></span>
              </label>
            </div>
            
            <div class="notification-item">
              <div class="notification-info">
                <h3>Activité du compte</h3>
                <p>Notifications sur les connexions et activités importantes</p>
              </div>
              <label class="switch">
                <input type="checkbox" [(ngModel)]="notifications.push.activity" name="activity" (change)="onNotificationChange()">
                <span class="slider"></span>
              </label>
            </div>
          </div>
        </div>
        
        <div class="notification-section">
          <h2>⚙️ Préférences générales</h2>
          <form (ngSubmit)="onSubmit()" class="preferences-form">
            <div class="form-group">
              <label for="frequency">Fréquence des emails</label>
              <select id="frequency" [(ngModel)]="notifications.frequency" name="frequency" (change)="onNotificationChange()">
                <option value="immediate">Immédiate</option>
                <option value="daily">Quotidienne</option>
                <option value="weekly">Hebdomadaire</option>
                <option value="monthly">Mensuelle</option>
              </select>
              <small class="form-hint">Regroupez les notifications pour réduire le nombre d'emails</small>
            </div>
            
            <div class="form-group">
              <label for="quietHours">Heures de silence</label>
              <div class="time-range">
                <input type="time" id="quietHoursStart" [(ngModel)]="notifications.quietHours.start" name="quietHoursStart" (change)="onNotificationChange()">
                <span>à</span>
                <input type="time" id="quietHoursEnd" [(ngModel)]="notifications.quietHours.end" name="quietHoursEnd" (change)="onNotificationChange()">
              </div>
              <small class="form-hint">Ne pas envoyer de notifications pendant ces heures</small>
            </div>
            
            <div class="form-group">
              <label>
                <input type="checkbox" [(ngModel)]="notifications.weekend" name="weekend" (change)="onNotificationChange()">
                Désactiver les notifications le week-end
              </label>
            </div>
          </form>
        </div>
        
        <div class="notification-actions">
          <button type="button" class="btn-secondary" (click)="resetForm()">Réinitialiser</button>
          <button type="submit" class="btn-primary" (click)="onSubmit()">Sauvegarder les préférences</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .notifications-container {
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
    
    .notifications-header {
      text-align: center;
      margin-bottom: 40px;
    }
    
    .notifications-header h1 {
      color: #2c3e50;
      font-size: 2.5rem;
      margin-bottom: 10px;
      font-weight: 700;
    }
    
    .notifications-header p {
      color: #6c757d;
      font-size: 1.1rem;
      margin: 0;
    }
    
    .notifications-content {
      background: white;
      border-radius: 12px;
      padding: 40px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    }
    
    .notification-section {
      margin-bottom: 40px;
    }
    
    .notification-section:last-child {
      margin-bottom: 0;
    }
    
    .notification-section h2 {
      color: #2c3e50;
      font-size: 1.5rem;
      margin-bottom: 25px;
      padding-bottom: 10px;
      border-bottom: 2px solid #e9ecef;
      font-weight: 600;
    }
    
    .notification-group {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    
    .notification-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px;
      border: 1px solid #e9ecef;
      border-radius: 8px;
      background: #f8f9fa;
      transition: background-color 0.2s;
    }
    
    .notification-item:hover {
      background: #e9ecef;
    }
    
    .notification-info {
      flex: 1;
      margin-right: 20px;
    }
    
    .notification-info h3 {
      margin: 0 0 5px 0;
      color: #2c3e50;
      font-size: 1.1rem;
      font-weight: 600;
    }
    
    .notification-info p {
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
    
    .preferences-form {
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
    
    select, input[type="time"] {
      padding: 12px;
      border: 1px solid #ddd;
      border-radius: 6px;
      font-size: 1rem;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    
    select:focus, input[type="time"]:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
    
    .time-range {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    
    .time-range input {
      flex: 1;
    }
    
    .time-range span {
      color: #6c757d;
      font-weight: 500;
    }
    
    .form-hint {
      color: #6c757d;
      font-size: 0.85rem;
      font-style: italic;
    }
    
    .notification-actions {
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
      .notifications-container {
        padding: 20px 15px;
      }
      
      .notifications-header h1 {
        font-size: 2rem;
      }
      
      .notifications-content {
        padding: 25px;
      }
      
      .notification-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 15px;
      }
      
      .notification-info {
        margin-right: 0;
      }
      
      .switch {
        align-self: flex-end;
      }
      
      .notification-actions {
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
export class NotificationsComponent {
  constructor(private router: Router) {}

  notifications = {
    email: {
      general: true,
      messages: true,
      content: false,
      newsletter: false
    },
    push: {
      realTime: true,
      reminders: true,
      activity: false
    },
    frequency: 'immediate',
    quietHours: {
      start: '22:00',
      end: '08:00'
    },
    weekend: false
  };

  originalNotifications = { ...this.notifications };

  onSubmit() {
    console.log('Notifications saved:', this.notifications);
    this.originalNotifications = { ...this.notifications };
    alert('Préférences de notification sauvegardées avec succès !');
  }

  resetForm() {
    this.notifications = { ...this.originalNotifications };
  }

  onNotificationChange() {
    console.log('Notification settings changed:', this.notifications);
  }

  goBack() {
    this.router.navigate(['/settings']);
  }
}
