import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-social-callback',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="callback-wrapper">

      <!-- CHARGEMENT -->
      <div *ngIf="status === 'loading'" class="callback-card">
        <div class="spinner-ring"></div>
        <h2>Connexion en cours...</h2>
        <p class="subtitle">Veuillez patienter pendant la finalisation de la configuration.</p>
      </div>

      <!-- SUCCÈS -->
      <div *ngIf="status === 'success'" class="callback-card success">
        <div class="icon-circle success-circle">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h2>Connexion réussie !</h2>
        <p class="subtitle">
          <span class="platform-badge" [ngClass]="platformClass">{{ platformLabel }}</span>
          est maintenant connecté à votre compte OneClickSmart.
        </p>
        <div class="countdown-bar">
          <div class="countdown-fill" [style.animation-duration]="'4s'"></div>
        </div>
        <p class="redirect-info">Redirection vers le tableau de bord dans quelques secondes...</p>
        <button class="btn-goto-dashboard" (click)="goToDashboard()">
          Aller au tableau de bord →
        </button>
      </div>

      <!-- ERREUR -->
      <div *ngIf="status === 'error'" class="callback-card error">
        <div class="icon-circle error-circle">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </div>
        <h2>Connexion échouée</h2>
        <p class="subtitle">{{ errorMessage }}</p>
        <button class="btn-goto-dashboard" (click)="goToDashboard()">
          Retour au tableau de bord
        </button>
      </div>

    </div>
  `,
  styles: [`
    .callback-wrapper {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
      font-family: 'Inter', 'Segoe UI', sans-serif;
      padding: 20px;
    }

    .callback-card {
      background: rgba(255,255,255,0.07);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 24px;
      padding: 56px 48px;
      text-align: center;
      max-width: 480px;
      width: 100%;
      color: #fff;
      box-shadow: 0 32px 64px rgba(0,0,0,0.4);
      animation: slideUp 0.5s ease;
    }

    @keyframes slideUp {
      from { opacity: 0; transform: translateY(30px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    /* --- Spinner chargement --- */
    .spinner-ring {
      width: 72px;
      height: 72px;
      border: 4px solid rgba(255,255,255,0.15);
      border-top-color: #6c63ff;
      border-radius: 50%;
      animation: spin 0.9s linear infinite;
      margin: 0 auto 28px;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    /* --- Icônes succès / erreur --- */
    .icon-circle {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 28px;
    }
    .icon-circle svg {
      width: 36px;
      height: 36px;
    }
    .success-circle {
      background: linear-gradient(135deg, #00c853, #69f0ae);
      color: #fff;
      box-shadow: 0 0 40px rgba(0,200,83,0.4);
      animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }
    .error-circle {
      background: linear-gradient(135deg, #d32f2f, #ff5252);
      color: #fff;
      box-shadow: 0 0 40px rgba(211,47,47,0.4);
    }
    @keyframes popIn {
      from { transform: scale(0); opacity: 0; }
      to   { transform: scale(1); opacity: 1; }
    }

    h2 {
      font-size: 1.75rem;
      font-weight: 700;
      margin: 0 0 12px;
    }

    .subtitle {
      color: rgba(255,255,255,0.7);
      font-size: 1rem;
      margin-bottom: 24px;
      line-height: 1.6;
    }

    /* --- Badge plateforme --- */
    .platform-badge {
      display: inline-block;
      padding: 4px 14px;
      border-radius: 20px;
      font-weight: 700;
      font-size: 0.9rem;
      margin-right: 4px;
    }
    .platform-facebook  { background: #1877f2; color: #fff; }
    .platform-twitter   { background: #1da1f2; color: #fff; }
    .platform-instagram { background: linear-gradient(135deg,#f09433,#dc2743,#bc1888); color: #fff; }
    .platform-youtube   { background: #ff0000; color: #fff; }

    /* --- Barre de countdown --- */
    .countdown-bar {
      background: rgba(255,255,255,0.12);
      border-radius: 8px;
      height: 6px;
      overflow: hidden;
      margin: 8px 0 16px;
    }
    .countdown-fill {
      height: 100%;
      background: linear-gradient(90deg, #6c63ff, #00c853);
      border-radius: 8px;
      animation: countdown linear forwards;
      width: 100%;
    }
    @keyframes countdown {
      from { width: 100%; }
      to   { width: 0%; }
    }

    .redirect-info {
      color: rgba(255,255,255,0.45);
      font-size: 0.85rem;
      margin-bottom: 24px;
    }

    /* --- Bouton --- */
    .btn-goto-dashboard {
      background: linear-gradient(135deg, #6c63ff, #3b82f6);
      color: #fff;
      border: none;
      padding: 14px 36px;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
      box-shadow: 0 8px 24px rgba(108,99,255,0.35);
    }
    .btn-goto-dashboard:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 32px rgba(108,99,255,0.5);
    }
  `]
})
export class SocialCallbackComponent implements OnInit {
  status: 'loading' | 'success' | 'error' = 'loading';
  platformLabel = '';
  platformClass = '';
  errorMessage = 'Assurez-vous d\'avoir configuré de vrais Client IDs dans le backend.';

  private platformLabels: { [key: string]: string } = {
    facebook:  'Facebook',
    twitter:   'Twitter (X)',
    instagram: 'Instagram',
    youtube:   'YouTube'
  };

  private socialUrls: { [key: string]: string } = {
    facebook:  'https://www.facebook.com',
    twitter:   'https://twitter.com',
    instagram: 'https://www.instagram.com',
    youtube:   'https://www.youtube.com'
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const code  = params['code'];
      // Twitter peut envoyer oauth_token au lieu de code (OAuth 1.0a)
      const oauthToken    = params['oauth_token'];
      const oauthVerifier = params['oauth_verifier'];
      const state = params['state']; // format: platform_userId (ex: twitter_1)

      // Détecter la plateforme depuis le state ou depuis les params
      let platform = '';
      let userId   = 1;

      if (state) {
        // Sécurité : on prend uniquement la première partie avant '_'
        const underscoreIdx = state.indexOf('_');
        if (underscoreIdx !== -1) {
          platform = state.substring(0, underscoreIdx).toLowerCase();
          userId   = parseInt(state.substring(underscoreIdx + 1), 10) || 1;
        } else {
          platform = state.toLowerCase();
        }
      }

      if (!platform) {
        this.status = 'error';
        this.errorMessage = 'Paramètres de connexion manquants.';
        return;
      }

      this.platformLabel = this.platformLabels[platform] || platform;
      this.platformClass = `platform-${platform}`;

      // Support OAuth 1.0a (Twitter) et OAuth 2.0 (autres)
      const isOAuth1 = !!(oauthToken && oauthVerifier);
      const requestBody: any = {
        platform: platform,
        userId:   userId
      };

      if (isOAuth1) {
        requestBody.oauthToken    = oauthToken;
        requestBody.oauthVerifier = oauthVerifier;
      } else if (code) {
        requestBody.code = code;
      } else {
        this.status = 'error';
        this.errorMessage = 'Aucun code d\'autorisation reçu.';
        return;
      }

      this.http.post('http://localhost:5258/api/social/callback', requestBody).subscribe({
        next: () => {
          this.status = 'success';
          // Ouvrir la plateforme dans un nouvel onglet
          const url = this.socialUrls[platform];
          if (url) {
            window.open(url, '_blank');
          }
          // Rediriger vers le dashboard après 4 secondes
          setTimeout(() => this.goToDashboard(), 4000);
        },
        error: (err) => {
          console.error('Erreur Callback Social:', err);
          this.status = 'error';
          this.errorMessage = err?.error?.message
            || 'La connexion a échoué. Vérifiez la configuration du backend.';
        }
      });
    });
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
}
