import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-terms',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="terms-container">
      <div class="terms-header">
        <h1>Conditions d'utilisation</h1>
        <p>Dernière mise à jour : 1er janvier 2024</p>
      </div>
      
      <div class="terms-content">
        <div class="terms-section">
          <h2>1. Acceptation des conditions</h2>
          <p>En utilisant notre service, vous acceptez de vous conformer aux présentes conditions d'utilisation.</p>
          <p>Si vous n'êtes pas d'accord avec ces conditions, veuillez ne pas utiliser notre service.</p>
        </div>
        
        <div class="terms-section">
          <h2>2. Description du service</h2>
          <p>Notre plateforme de gestion des réseaux sociaux permet aux utilisateurs de gérer efficacement leurs comptes sur différentes plateformes.</p>
          <p>Nous offrons des fonctionnalités de planification, d'analyse et de personnalisation pour optimiser votre présence en ligne.</p>
        </div>
        
        <div class="terms-section">
          <h2>3. Compte et inscription</h2>
          <p>Vous devez créer un compte pour accéder à nos services.</p>
          <p>Vous êtes responsable de la confidentialité de vos identifiants de connexion.</p>
          <p>Nous nous réservons le droit de suspendre ou de résilier tout compte qui viole nos conditions.</p>
        </div>
        
        <div class="terms-section">
          <h2>4. Utilisation du service</h2>
          <p>Vous vous engagez à utiliser notre service de manière conforme aux lois applicables.</p>
          <p>Toute utilisation abusive, frauduleuse ou non autorisée est strictement interdite.</p>
          <p>Vous êtes responsable de toutes les activités effectuées depuis votre compte.</p>
        </div>
        
        <div class="terms-section">
          <h2>5. Propriété intellectuelle</h2>
          <p>Le contenu et la fonctionnalité de notre service sont protégés par les lois sur la propriété intellectuelle.</p>
          <p>Vous ne pouvez pas copier, modifier ou distribuer notre contenu sans autorisation expresse.</p>
        </div>
        
        <div class="terms-section">
          <h2>6. Confidentialité</h2>
          <p>Nous collectons et traitons vos données conformément à notre politique de confidentialité.</p>
          <p>Nous ne vendons pas vos données à des tiers sans votre consentement.</p>
          <p>Vous avez le droit de consulter, modifier ou supprimer vos informations personnelles.</p>
        </div>
        
        <div class="terms-section">
          <h2>7. Limitation de responsabilité</h2>
          <p>Notre service est fourni "tel quel". Nous ne sommes pas responsables des pertes directes ou indirectes résultant de son utilisation.</p>
          <p>Nous ne garantissons pas la disponibilité continue du service ni l'absence d'erreurs.</p>
        </div>
        
        <div class="terms-section">
          <h2>8. Modifications des conditions</h2>
          <p>Nous nous réservons le droit de modifier ces conditions à tout moment.</p>
          <p>Les modifications vous seront notifiées par email ou via notre interface.</p>
          <p>Votre utilisation continue du service après modification constitue acceptation des nouvelles conditions.</p>
        </div>
        
        <div class="terms-section">
          <h2>9. Résiliation</h2>
          <p>Vous pouvez résilier votre compte à tout moment depuis votre espace utilisateur.</p>
          <p>La résiliation prend effet immédiatement et vous perdrez l'accès à toutes les fonctionnalités.</p>
          <p>Les données personnelles seront supprimées conformément à notre politique de confidentialité.</p>
        </div>
        
        <div class="terms-section">
          <h2>10. Contact</h2>
          <p>Pour toute question concernant ces conditions d'utilisation, vous pouvez nous contacter :</p>
          <div class="contact-info">
            <p><strong>Email :</strong> support@example.com</p>
            <p><strong>Téléphone :</strong> +33 1 23 45 67 89</p>
          </div>
        </div>
        
        <div class="terms-footer">
          <p class="last-updated">Dernière mise à jour : 1er janvier 2024</p>
          <p class="acceptance">En continuant à utiliser notre service, vous acceptez les conditions ci-dessus.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .terms-container {
      padding: 40px 20px;
      max-width: 900px;
      margin: 0 auto;
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      min-height: 100vh;
    }
    
    .terms-header {
      text-align: center;
      margin-bottom: 40px;
      padding: 30px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }
    
    .terms-header h1 {
      color: #2c3e50;
      font-size: 2rem;
      margin-bottom: 10px;
      font-weight: 700;
    }
    
    .terms-header p {
      color: #6c757d;
      font-size: 1.1rem;
      margin: 0;
    }
    
    .terms-content {
      background: white;
      padding: 40px;
      border-radius: 12px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
      max-height: 70vh;
      overflow-y: auto;
    }
    
    .terms-section {
      margin-bottom: 30px;
      padding-bottom: 30px;
      border-bottom: 1px solid #e9ecef;
    }
    
    .terms-section:last-child {
      border-bottom: none;
    }
    
    .terms-section h2 {
      color: #2c3e50;
      font-size: 1.4rem;
      margin-bottom: 15px;
      font-weight: 600;
    }
    
    .terms-section p {
      color: #495057;
      line-height: 1.7;
      margin-bottom: 15px;
      font-size: 1rem;
    }
    
    .terms-section strong {
      color: #2c3e50;
      font-weight: 600;
    }
    
    .contact-info {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 8px;
      margin-top: 20px;
    }
    
    .contact-info p {
      margin: 5px 0;
    }
    
    .terms-footer {
      margin-top: 40px;
      padding-top: 30px;
      border-top: 2px solid #e9ecef;
      text-align: center;
    }
    
    .last-updated {
      color: #6c757d;
      font-size: 0.9rem;
      margin-bottom: 10px;
    }
    
    .acceptance {
      color: #495057;
      font-style: italic;
      font-size: 0.95rem;
    }
    
    @media (max-width: 768px) {
      .terms-container {
        padding: 20px 15px;
      }
      
      .terms-content {
        padding: 25px;
      }
      
      .terms-section {
        margin-bottom: 20px;
        padding-bottom: 20px;
      }
    }
  `]
})
export class TermsComponent {}
