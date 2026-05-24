import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-help',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="help-container">
      <div class="back-button-container">
        <button type="button" class="back-button" (click)="goBack()">
          ← Retour aux paramètres
        </button>
      </div>
      
      <div class="help-header">
        <h1>Centre d'aide</h1>
        <p>Bienvenue dans notre centre d'aide</p>
      </div>
      
      <div class="help-content">
        <div class="help-section">
          <h2>📚 Guides de démarrage rapide</h2>
          <div class="help-item">
            <h3>Commencer avec votre profil</h3>
            <p>Apprenez à configurer votre profil, ajouter une photo et personnaliser vos informations.</p>
            <a routerLink="/settings/profile" class="help-link">Voir le guide →</a>
          </div>
          
          <div class="help-item">
            <h3>Configuration des notifications</h3>
            <p>Découvrez comment gérer vos préférences de notification pour rester informé.</p>
            <a routerLink="/settings/notifications" class="help-link">Configurer →</a>
          </div>
          
          <div class="help-item">
            <h3>Paramètres de confidentialité</h3>
            <p>Protégez vos données personnelles et contrôlez la visibilité de votre profil.</p>
            <a routerLink="/settings/privacy" class="help-link">Sécuriser →</a>
          </div>
        </div>
        
        <div class="help-section">
          <h2>🔧 Résolution de problèmes</h2>
          <div class="help-item">
            <h3>Problèmes de connexion</h3>
            <p>Solutions rapides pour les problèmes courants de connexion et d'accès.</p>
            <button class="help-button" (click)="showConnectionHelp()">Afficher les solutions →</button>
          </div>
          
          <div class="help-item">
            <h3>Questions fréquentes</h3>
            <p>Consultez notre FAQ pour trouver des réponses aux questions les plus communes.</p>
            <a routerLink="/faq" class="help-link">Voir la FAQ →</a>
          </div>
        </div>
        
        <div class="help-section">
          <h2>📞 Contactez-nous</h2>
          <div class="contact-info">
            <div class="contact-item">
              <h3>Support par email</h3>
              <p>support@example.com</p>
              <a href="mailto:support@example.com" class="contact-button">Envoyer un email</a>
            </div>
            
            <div class="contact-item">
              <h3>Support par téléphone</h3>
              <p>+33 1 23 45 67 89</p>
              <a href="tel:+33123456789" class="contact-button">Appeler</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .help-container {
      padding: 40px 20px;
      max-width: 1000px;
      margin: 0 auto;
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      min-height: 100vh;
    }
    
    .back-button-container {
      margin-bottom: 30px;
    }
    
    .back-button {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 10px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 600;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    }
    
    .back-button:hover {
      transform: translateY(-2px) scale(1.02);
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
    }
    
    .help-header {
      text-align: center;
      margin-bottom: 40px;
      padding: 30px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }
    
    .help-header h1 {
      color: #2c3e50;
      font-size: 2rem;
      margin-bottom: 10px;
      font-weight: 700;
    }
    
    .help-header p {
      color: #6c757d;
      font-size: 1.1rem;
      margin: 0;
    }
    
    .help-content {
      display: grid;
      gap: 30px;
    }
    
    .help-section {
      background: white;
      padding: 30px;
      border-radius: 12px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    }
    
    .help-section h2 {
      color: #2c3e50;
      font-size: 1.5rem;
      margin-bottom: 20px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    
    .help-item {
      margin-bottom: 25px;
      padding-bottom: 25px;
      border-bottom: 1px solid #e9ecef;
    }
    
    .help-item:last-child {
      border-bottom: none;
      margin-bottom: 0;
    }
    
    .help-item h3 {
      color: #2c3e50;
      font-size: 1.2rem;
      margin-bottom: 10px;
      font-weight: 600;
    }
    
    .help-item p {
      color: #6c757d;
      line-height: 1.6;
      margin-bottom: 15px;
    }
    
    .help-link, .help-button {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      text-decoration: none;
      padding: 10px 20px;
      border-radius: 6px;
      font-weight: 600;
      transition: all 0.3s ease;
      display: inline-block;
    }
    
    .help-link:hover, .help-button:hover {
      background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    }
    
    .contact-info {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 8px;
      margin-top: 20px;
      text-align: center;
    }
    
    .contact-info p {
      margin: 5px 0;
    }
    
    .contact-item p {
      color: #6c757d;
      margin-bottom: 15px;
      font-size: 1.1rem;
    }
    
    .contact-button {
      background: #28a745;
      color: white;
      text-decoration: none;
      padding: 12px 20px;
      border-radius: 6px;
      font-weight: 600;
      transition: all 0.3s ease;
      display: inline-block;
    }
    
    .contact-button:hover {
      background: #218838;
      transform: translateY(-2px);
    }
    
    @media (max-width: 768px) {
      .help-container {
        padding: 20px 15px;
      }
      
      .help-content {
        grid-template-columns: 1fr;
      }
      
      .contact-info {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class HelpComponent {
  constructor(private router: Router) {}

  showConnectionHelp() {
    alert('Voici les solutions pour les problèmes de connexion:\n\n1. Vérifiez votre email et mot de passe\n2. Essayez de réinitialiser votre mot de passe\n3. Videz le cache de votre navigateur\n4. Contactez le support si le problème persiste');
  }

  goBack() {
    this.router.navigate(['/settings']);
  }
}
