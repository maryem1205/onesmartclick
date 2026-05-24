import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-privacy-policy',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="privacy-container">
      <div class="privacy-header">
        <h1>Politique de confidentialité</h1>
        <p>Dernière mise à jour : 1er janvier 2024</p>
      </div>
      
      <div class="privacy-content">
        <div class="privacy-section">
          <h2>🔒 Collecte des données</h2>
          <p>Nous collectons uniquement les données nécessaires pour fournir nos services.</p>
          <p>Les données collectées sont utilisées exclusivement pour améliorer votre expérience utilisateur.</p>
        </div>
        
        <div class="privacy-section">
          <h2>📊 Types de données collectées</h2>
          <div class="data-types">
            <div class="data-type">
              <h3>Informations personnelles</h3>
              <ul>
                <li>Nom, prénom, email</li>
                <li>Photo de profil</li>
                <li>Préférences utilisateur</li>
              </ul>
            </div>
            
            <div class="data-type">
              <h3>Données d'utilisation</h3>
              <ul>
                <li>Pages visitées</li>
                <li>Fonctionnalités utilisées</li>
                <li>Statistiques d'engagement</li>
              </ul>
            </div>
            
            <div class="data-type">
              <h3>Données techniques</h3>
              <ul>
                <li>Type de navigateur</li>
                <li>Adresse IP</li>
                <li>Informations système</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div class="privacy-section">
          <h2>🔐 Utilisation des données</h2>
          <p>Vos données sont utilisées pour :</p>
          <ul>
            <li>Fournir et améliorer nos services</li>
            <li>Personnaliser votre expérience</li>
            <li>Analyser les tendances et optimiser nos fonctionnalités</li>
            <li>Assurer la sécurité et la fiabilité du service</li>
          </ul>
        </div>
        
        <div class="privacy-section">
          <h2>🛡️ Sécurité des données</h2>
          <p>Nous mettons en œuvre des mesures de sécurité pour protéger vos données :</p>
          <ul>
            <li>Chiffrement SSL/TLS pour toutes les communications</li>
            <li>Contrôle d'accès régulier</li>
            <li>Sauvegardes chiffrées des données sensibles</li>
            <li>Tests de sécurité réguliers</li>
            <li>Formation continue de notre équipe sur la sécurité</li>
          </ul>
        </div>
        
        <div class="privacy-section">
          <h2>🤝 Partage des données</h2>
          <p>Nous ne vendons ni ne partageons vos données personnelles avec des tiers sans votre consentement explicite.</p>
          <ul>
            <li>Les données ne sont partagées qu'avec votre autorisation</li>
            <li>Vous contrôlez ce qui est partagé et avec qui</li>
            <li>Vous pouvez retirer votre consentement à tout moment</li>
            <li>Les données sont anonymisées avant analyse</li>
          </ul>
        </div>
        
        <div class="privacy-section">
          <h2>👤 Vos droits</h2>
          <p>Vous disposez des droits suivants concernant vos données personnelles :</p>
          <ul>
            <li>Accès à vos données personnelles</li>
            <li>Modification de vos informations</li>
            <li>Suppression de votre compte et de vos données</li>
            <li>Portabilité de vos données</li>
            <li>Information sur les finalités du traitement</li>
          </ul>
        </div>
        
        <div class="privacy-section">
          <h2>📧 Contactez-nous</h2>
          <p>Pour toute question concernant cette politique de confidentialité :</p>
          <div class="contact-info">
            <p><strong>Email confidentialité :</strong> privacy@example.com</p>
            <p><strong>Téléphone :</strong> +33 1 23 45 67 89</p>
          </div>
        </div>
        
        <div class="privacy-footer">
          <p class="last-updated">Dernière mise à jour : 1er janvier 2024</p>
          <p class="acceptance">Cette politique s'applique à tous les utilisateurs de notre service.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .privacy-container {
      padding: 40px 20px;
      max-width: 900px;
      margin: 0 auto;
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      min-height: 100vh;
    }
    
    .privacy-header {
      text-align: center;
      margin-bottom: 40px;
      padding: 30px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }
    
    .privacy-header h1 {
      color: #2c3e50;
      font-size: 2rem;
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
      padding: 40px;
      border-radius: 12px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
      max-height: 70vh;
      overflow-y: auto;
    }
    
    .privacy-section {
      margin-bottom: 30px;
      padding-bottom: 30px;
      border-bottom: 1px solid #e9ecef;
    }
    
    .privacy-section:last-child {
      border-bottom: none;
    }
    
    .privacy-section h2 {
      color: #2c3e50;
      font-size: 1.4rem;
      margin-bottom: 20px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    
    .privacy-section p {
      color: #495057;
      line-height: 1.7;
      margin-bottom: 15px;
      font-size: 1rem;
    }
    
    .privacy-section ul {
      margin: 0;
      padding-left: 20px;
    }
    
    .privacy-section li {
      margin-bottom: 10px;
      color: #495057;
    }
    
    .data-types {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 20px;
    }
    
    .data-type h3 {
      color: #2c3e50;
      font-size: 1.2rem;
      margin-bottom: 15px;
      font-weight: 600;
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
    
    .privacy-footer {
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
      .privacy-container {
        padding: 20px 15px;
      }
      
      .privacy-content {
        padding: 25px;
      }
      
      .data-types {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class PrivacyPolicyComponent {}
