import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ViewChild, ElementRef } from '@angular/core';
import { ProfileService } from '../services/profile.service';
import { NgxParticlesModule } from '@tsparticles/angular';
import { loadSlim } from '@tsparticles/slim';
import { Engine } from '@tsparticles/engine';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'app-settings-main',
  standalone: true,
  imports: [CommonModule, RouterLink, NgxParticlesModule, TranslatePipe],
  template: `
    <div class="settings-main-container position-relative">
      <!-- Particle Background -->
      <ngx-particles [id]="tspId" [options]="particlesOptions" [particlesInit]="particlesInit"
        class="particles-background"></ngx-particles>

      <div class="position-relative z-1">
        <div class="back-button-container">
          <button type="button" class="back-button" (click)="goBack()">
            ← {{ 'return' | translate }}
          </button>
        </div>
      
      <div class="settings-header">
        <div class="profile-summary">
          <div class="profile-picture-container">
            <div class="profile-picture-placeholder" (click)="selectProfilePicture()">
              <img *ngIf="user.avatarUrl" [src]="user.avatarUrl" [alt]="user.name" class="profile-picture">
              <span *ngIf="!user.avatarUrl" class="avatar-initials">{{ getInitials(user.name) }}</span>
              <div class="upload-overlay">
                <span class="upload-icon">📷</span>
                <span class="upload-text">{{ 'change' | translate }}</span>
              </div>
            </div>
            <input type="file" #fileInput (change)="onFileSelected($event)" accept="image/*" style="display: none;">
          </div>
          <div class="user-info">
            <h1>{{ user.name }}</h1>
            <p class="email">{{ user.email }}</p>
            <p class="status">
              <span class="status-dot"></span>
              {{ user.status | translate }}
            </p>
          </div>
        </div>
        <button class="logout-button" (click)="logout()">
          🚪 {{ 'logout' | translate }}
        </button>
      </div>
      
      <div class="settings-grid">
        <div class="setting-card">
          <div class="card-icon">👤</div>
          <h3>{{ 'profile' | translate }}</h3>
          <p>{{ 'profileDesc' | translate }}</p>
          <a routerLink="/settings/profile" class="btn">{{ 'manageProfile' | translate }}</a>
        </div>
        

        <div class="setting-card">
          <div class="card-icon">⚙️</div>
          <h3>{{ 'preferences' | translate }}</h3>
          <p>{{ 'preferencesDesc' | translate }}</p>
          <a routerLink="/settings/preferences" class="btn">{{ 'managePreferences' | translate }}</a>
        </div>
      </div>
      
      </div>
    </div>
  `,
  styles: [`
    .settings-main-container {
      padding: 40px 20px;
      margin: 0 auto;
      background-color: #ffffff;
      min-height: 100vh;
      position: relative;
      overflow: hidden;
    }
    
    .particles-background {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
      pointer-events: none;
    }
    
    .particles-background canvas {
      display: block;
    }

    .position-relative.z-1 {
      max-width: 100%;
      margin: 0 auto;
      z-index: 10;
      position: relative;
    }
    
    .back-button-container {
      margin-bottom: 30px;
      position: relative;
      z-index: 10;
    }
    
    .back-button {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 10px;
      cursor: pointer;
      font-size: 0.95rem;
      font-weight: 600;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
      position: relative;
      overflow: hidden;
    }
    
    .back-button::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
      transition: left 0.5s;
    }
    
    .back-button:hover::before {
      left: 100%;
    }
    
    .back-button:hover {
      transform: translateY(-2px) scale(1.02);
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
    }
    
    .settings-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 40px;
      border-radius: 20px;
      margin-bottom: 50px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      box-shadow: 0 20px 40px rgba(102, 126, 234, 0.15);
      position: relative;
      z-index: 5;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255,255,255,0.1);
    }
    
    .settings-header::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%);
      border-radius: 20px;
      pointer-events: none;
    }

    .profile-summary {
      display: flex;
      align-items: center;
      gap: 30px;
    }

    .profile-picture-container {
      position: relative;
    }

    .profile-picture-placeholder {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: 4px solid rgba(255,255,255,0.3);
      box-shadow: 0 8px 25px rgba(0,0,0,0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      position: relative;
      transition: all 0.3s ease;
      cursor: pointer;
    }
    
    .profile-picture-placeholder:hover {
      transform: scale(1.05) rotate(5deg);
      box-shadow: 0 12px 35px rgba(0,0,0,0.3);
      border-color: rgba(255,255,255,0.5);
    }
    
    .upload-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: linear-gradient(180deg, rgba(0,0,0,0.8), rgba(0,0,0,0.6));
      color: white;
      padding: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      opacity: 0;
      transition: all 0.3s ease;
      backdrop-filter: blur(5px);
    }
    
    .profile-picture-placeholder:hover .upload-overlay {
      opacity: 1;
    }
    
    .upload-icon {
      font-size: 1.2rem;
    }
    
    .upload-text {
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .profile-picture {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
    }

    .avatar-initials {
      font-size: 2rem;
      font-weight: 800;
      color: white;
      text-shadow: 0 3px 6px rgba(0,0,0,0.4);
      letter-spacing: 1px;
    }

    .user-info {
      flex: 1;
    }

    .user-info h1 {
      font-size: 2rem;
      color: white;
      margin-bottom: 8px;
      font-weight: 800;
      text-shadow: 0 3px 6px rgba(0,0,0,0.3);
      letter-spacing: -0.5px;
    }

    .user-info .email {
      font-size: 1.05rem;
      color: rgba(255,255,255,0.9);
      margin-bottom: 12px;
      font-weight: 400;
      opacity: 0.95;
    }

    .user-info .status {
      font-size: 1rem;
      color: rgba(255,255,255,0.95);
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .status-dot {
      width: 12px;
      height: 12px;
      background-color: #4ade80;
      border-radius: 50%;
      box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.6);
      animation: pulse 2s infinite;
      position: relative;
    }
    
    .status-dot::after {
      content: '';
      position: absolute;
      top: -2px;
      left: -2px;
      right: -2px;
      bottom: -2px;
      border-radius: 50%;
      border: 2px solid rgba(74, 222, 128, 0.3);
      animation: ripple 2s infinite;
    }

    .logout-button {
      background: rgba(255,255,255,0.15);
      color: white;
      border: 2px solid rgba(255,255,255,0.3);
      padding: 14px 28px;
      border-radius: 12px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 700;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      backdrop-filter: blur(15px);
      display: flex;
      align-items: center;
      gap: 10px;
      text-transform: uppercase;
      letter-spacing: 1px;
      position: relative;
      overflow: hidden;
    }
    
    .logout-button::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
      transition: left 0.6s;
    }
    
    .logout-button:hover::before {
      left: 100%;
    }

    .logout-button:hover {
      background: rgba(255,255,255,0.25);
      border-color: rgba(255,255,255,0.5);
      transform: translateY(-3px) scale(1.05);
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    }

    @keyframes pulse {
      0% {
        box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.8);
      }
      70% {
        box-shadow: 0 0 0 12px rgba(74, 222, 128, 0);
      }
      100% {
        box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.8);
      }
    }
    
    @keyframes ripple {
      0% {
        transform: scale(0.8);
        opacity: 1;
      }
      50% {
        transform: scale(1.2);
        opacity: 0.5;
      }
      100% {
        transform: scale(0.8);
        opacity: 1;
      }
    }
    
    .settings-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 35px;
      margin-bottom: 70px;
      position: relative;
      z-index: 5;
    }
    
    .setting-card {
      background: rgba(255,255,255,0.95);
      padding: 35px;
      border-radius: 20px;
      border: 1px solid rgba(255,255,255,0.2);
      text-align: center;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 8px 25px rgba(0,0,0,0.08);
      backdrop-filter: blur(10px);
      position: relative;
      overflow: hidden;
    }
    
    .setting-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #667eea, #764ba2, #667eea);
      background-size: 200% 100%;
      animation: shimmer 3s linear infinite;
    }
    
    .setting-card:hover {
      transform: translateY(-8px) scale(1.02);
      box-shadow: 0 15px 40px rgba(0,0,0,0.15);
      border-color: rgba(102, 126, 234, 0.3);
    }
    
    @keyframes shimmer {
      0% {
        background-position: -200% 0;
      }
      100% {
        background-position: 200% 0;
      }
    }
    
    .card-icon {
      font-size: 3.5rem;
      margin-bottom: 25px;
      display: block;
      filter: drop-shadow(0 4px 8px rgba(0,0,0,0.1));
      transition: transform 0.3s ease;
    }
    
    .setting-card:hover .card-icon {
      transform: scale(1.1) rotate(5deg);
    }
    
    .setting-card h3 {
      margin-top: 0;
      color: #2c3e50;
      font-size: 1.5rem;
      margin-bottom: 18px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .setting-card p {
      color: #6c757d;
      margin-bottom: 30px;
      line-height: 1.7;
      font-size: 1rem;
      font-weight: 400;
    }
    
    .btn {
      display: inline-block;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 14px 28px;
      text-decoration: none;
      border-radius: 10px;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      font-weight: 600;
      border: none;
      cursor: pointer;
      text-transform: uppercase;
      letter-spacing: 1px;
      font-size: 0.9rem;
      position: relative;
      overflow: hidden;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    }
    
    .btn::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
      transition: left 0.5s;
    }
    
    .btn:hover::before {
      left: 100%;
    }
    
    .btn:hover {
      transform: translateY(-2px) scale(1.05);
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
    }
    
    .additional-settings {
      background: rgba(255,255,255,0.95);
      padding: 45px;
      border-radius: 20px;
      border: 1px solid rgba(255,255,255,0.2);
      box-shadow: 0 8px 25px rgba(0,0,0,0.08);
      backdrop-filter: blur(10px);
      position: relative;
      z-index: 5;
    }
    
    .additional-settings h2 {
      color: #2c3e50;
      margin-top: 0;
      margin-bottom: 35px;
      font-size: 1.8rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 2px;
      position: relative;
      padding-bottom: 15px;
    }
    
    .additional-settings h2::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 60px;
      height: 3px;
      background: linear-gradient(90deg, #667eea, #764ba2);
      border-radius: 2px;
    }

    .settings-list {
      display: flex;
      flex-direction: column;
      gap: 25px;
    }
    
    .setting-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 25px;
      border: 1px solid rgba(0,0,0,0.05);
      border-radius: 15px;
      background: rgba(248, 249, 250, 0.8);
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }
    
    .setting-item::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      height: 100%;
      width: 4px;
      background: linear-gradient(180deg, #667eea, #764ba2);
      transform: scaleY(0);
      transition: transform 0.3s ease;
    }
    
    .setting-item:hover::before {
      transform: scaleY(1);
    }
    
    .setting-item:hover {
      background: rgba(255,255,255,0.95);
      transform: translateX(5px);
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    }
    
    .setting-info h4 {
      margin: 0 0 8px 0;
      color: #2c3e50;
      font-size: 1.2rem;
      font-weight: 600;
    }
    
    .setting-info p {
      margin: 0;
      color: #6c757d;
      font-size: 1rem;
      line-height: 1.5;
    }
    
    .btn-secondary {
      display: inline-block;
      background: linear-gradient(135deg, #6c757d 0%, #5a6268 100%);
      color: white;
      padding: 10px 20px;
      text-decoration: none;
      border-radius: 8px;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      font-size: 0.9rem;
      border: none;
      cursor: pointer;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      box-shadow: 0 3px 10px rgba(108, 117, 125, 0.3);
    }
    
    .btn-secondary:hover {
      transform: translateY(-2px) scale(1.05);
      box-shadow: 0 6px 20px rgba(108, 117, 125, 0.4);
    }
    
    @media (max-width: 768px) {
      .settings-main-container {
        padding: 20px 15px;
      }
      
      .settings-header {
        padding: 25px;
        flex-direction: column;
        gap: 20px;
        text-align: center;
      }
      
      .profile-summary {
        flex-direction: column;
        gap: 20px;
      }
      
      .settings-grid {
        grid-template-columns: 1fr;
        gap: 25px;
      }
      
      .setting-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 15px;
      }
      
      .btn-secondary {
        align-self: flex-end;
      }
      
      .user-info h1 {
        font-size: 1.6rem;
      }
      
      .card-icon {
        font-size: 3rem;
      }
    }
  `]
})
export class SettingsMainComponent {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  user = {
    name: 'Chargement...',
    email: '',
    status: 'activeStatus',
    avatarUrl: ''
  };

  tspId = 'tsparticles-settings';

  particlesOptions = {
    background: {
      color: {
        value: 'transparent',
      },
    },
    fpsLimit: 60,
    interactivity: {
      events: {
        onClick: { enable: true, mode: 'push' },
        onHover: { enable: true, mode: 'grab' },
        resize: { delay: 0.5, enable: true },
      },
      modes: {
        push: { quantity: 3 },
        grab: { distance: 140, links: { opacity: 1 } },
      },
    },
    particles: {
      color: {
        value: ['#001f3f', '#003366', '#004080', '#0052cc', '#0066ff', '#3385ff', '#66a3ff', '#99c2ff'],
      },
      links: {
        color: '#0052cc',
        distance: 120,
        enable: true,
        opacity: 0.4,
        width: 1.5,
      },
      move: {
        enable: true,
        random: true,
        speed: 1.5,
        straight: false,
        bounce: true,
      },
      number: {
        density: { enable: true, area: 1200 },
        value: 140,
      },
      opacity: {
        value: 0.9,
        animation: { enable: true, speed: 1.2, opacity_min: 0.3, sync: false },
      },
      shape: { type: 'circle' },
      size: {
        value: { min: 1, max: 6 },
        animation: { enable: true, speed: 2.5, size_min: 0.1, sync: false },
      },
    },
    detectRetina: true,
  };

  particlesInit = async (engine: Engine): Promise<void> => {
    await loadSlim(engine);
  };

  constructor(
    private router: Router,
    private profileService: ProfileService
  ) {
    // S'abonner aux changements du profil
    this.profileService.profile$.subscribe(profile => {
      this.user = {
        name: profile.name,
        email: profile.email,
        status: 'activeStatus',
        avatarUrl: profile.avatarUrl
      };
    });
  }

  selectProfilePicture() {
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      // Vérifier le type et la taille du fichier
      if (!file.type.startsWith('image/')) {
        alert('Veuillez sélectionner un fichier image (JPG, PNG, GIF)');
        return;
      }

      if (file.size > 5 * 1024 * 1024) { // 5MB max
        alert('L\'image ne doit pas dépasser 5MB');
        return;
      }

      // Lire et afficher l\'image
      const reader = new FileReader();
      reader.onload = (e: any) => {
        const avatarUrl = e.target.result;
        this.user.avatarUrl = avatarUrl;

        // Mettre à jour via le service partagé
        this.profileService.updateAvatar(avatarUrl);

        console.log('Photo de profil mise à jour:', file.name);
        this.saveProfilePicture(avatarUrl, file);
      };
      reader.readAsDataURL(file);
    }
  }

  saveProfilePicture(imageData: string, file: File) {
    // Logique pour sauvegarder l\'image
    // Vous pouvez appeler votre service API ici
    console.log('Sauvegarde de la photo de profil...');

    // Simulation de sauvegarde réussie
    setTimeout(() => {
      alert('Photo de profil mise à jour avec succès !');
    }, 500);
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(word => word.charAt(0).toUpperCase())
      .join('')
      .substring(0, 2);
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

  logout() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
      console.log('Déconnexion...');
      localStorage.clear();
      sessionStorage.clear();
      // Force page reload to clear all active Angular services from memory
      window.location.href = '/login';
    }
  }
}
