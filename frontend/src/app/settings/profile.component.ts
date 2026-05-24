import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProfileService } from '../services/profile.service';
import { AuthService } from '../services/auth.service';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  template: `
    <div class="profile-container">
      <div class="back-button-container">
        <button type="button" class="back-button" (click)="goBack()">
          <i class="bi bi-house-door me-2"></i> {{ 'backToSettings' | translate }}
        </button>
      </div>
      
      <div class="profile-header">
        <h1>{{ 'profile' | translate }}</h1>
        <p>{{ 'profilePageDesc' | translate }}</p>
      </div>
      
      <div class="profile-content">
        <div class="profile-section">
          <h2>{{ 'profilePicture' | translate }}</h2>
          <div class="avatar-section">
            <div class="avatar">
              <img [src]="profile.avatarUrl || 'https://via.placeholder.com/150x150?text=Avatar'" 
                   [alt]="profile.firstName + ' ' + profile.lastName" 
                   class="avatar-img">
              <button type="button" class="change-avatar-btn" (click)="changeAvatar()">
                📷 {{ 'change' | translate }}
              </button>
            </div>
            <div class="avatar-info">
              <p>{{ 'recommendedSize' | translate }}</p>
              <p>{{ 'acceptedFormats' | translate }}</p>
              <p>{{ 'maxSize' | translate }}</p>
            </div>
          </div>
        </div>
        
        <div class="profile-section">
          <h2>{{ 'personalInfo' | translate }}</h2>
          <form (ngSubmit)="onSubmit()" class="profile-form">
            <div class="form-row">
              <div class="form-group">
                <label for="firstName">{{ 'firstName' | translate }}</label>
                <input type="text" id="firstName" [(ngModel)]="profile.firstName" name="firstName" required>
              </div>
              <div class="form-group">
                <label for="lastName">{{ 'lastName' | translate }}</label>
                <input type="text" id="lastName" [(ngModel)]="profile.lastName" name="lastName" required>
              </div>
            </div>
            
            <div class="form-group">
              <label for="email">{{ 'emailLabel' | translate }}</label>
              <input type="email" id="email" [(ngModel)]="profile.email" name="email" required>
              <small class="form-hint">{{ 'emailHint' | translate }}</small>
            </div>
            
            <div class="form-group">
              <label for="phone">{{ 'phone' | translate }}</label>
              <input type="tel" id="phone" [(ngModel)]="profile.phone" name="phone">
            </div>
            
            <div class="form-group">
              <label for="location">{{ 'location' | translate }}</label>
              <input type="text" id="location" [(ngModel)]="profile.location" name="location" [placeholder]="'locationPlaceholder' | translate">
            </div>
          </form>
        </div>
        
        <div class="profile-actions">
          <button type="button" class="btn-secondary" (click)="resetForm()">{{ 'cancel' | translate }}</button>
          <button type="submit" class="btn-primary" (click)="onSubmit()">{{ 'saveChanges' | translate }}</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-container {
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
    
    .profile-header {
      text-align: center;
      margin-bottom: 40px;
    }
    
    .profile-header h1 {
      color: #2c3e50;
      font-size: 2.5rem;
      margin-bottom: 10px;
      font-weight: 700;
    }
    
    .profile-header p {
      color: #6c757d;
      font-size: 1.1rem;
      margin: 0;
    }
    
    .profile-content {
      background: white;
      border-radius: 12px;
      padding: 40px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    }
    
    .profile-section {
      margin-bottom: 40px;
    }
    
    .profile-section:last-child {
      margin-bottom: 0;
    }
    
    .profile-section h2 {
      color: #2c3e50;
      font-size: 1.5rem;
      margin-bottom: 25px;
      padding-bottom: 10px;
      border-bottom: 2px solid #e9ecef;
      font-weight: 600;
    }
    
    .avatar-section {
      display: flex;
      align-items: center;
      gap: 30px;
      margin-bottom: 20px;
    }
    
    .avatar {
      position: relative;
      text-align: center;
    }
    
    .avatar-img {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      object-fit: cover;
      border: 4px solid #e9ecef;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .change-avatar-btn {
      position: absolute;
      bottom: 5px;
      right: 5px;
      background: var(--primary-color);
      color: white;
      border: none;
      border-radius: 50%;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);
      transition: background-color 0.2s;
    }
    
    .change-avatar-btn:hover {
      background: var(--secondary-color);
    }
    
    .avatar-info p {
      margin: 5px 0;
      color: #6c757d;
      font-size: 0.9rem;
    }
    
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    
    .form-group {
      margin-bottom: 25px;
    }
    
    label {
      display: block;
      margin-bottom: 8px;
      font-weight: 600;
      color: #2c3e50;
      font-size: 0.95rem;
    }
    
    input, textarea, select {
      width: 100%;
      padding: 12px;
      border: 1px solid #ddd;
      border-radius: 6px;
      font-size: 1rem;
      transition: border-color 0.2s, box-shadow 0.2s;
      box-sizing: border-box;
    }
    
    input:focus, textarea:focus, select:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 3px rgba(0,123,255,0.1);
    }
    
    textarea {
      height: 120px;
      resize: vertical;
      font-family: inherit;
    }
    
    .form-hint {
      display: block;
      margin-top: 5px;
      color: #6c757d;
      font-size: 0.85rem;
      font-style: italic;
    }
    
    .profile-actions {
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
      .profile-container {
        padding: 20px 15px;
      }
      
      .profile-header h1 {
        font-size: 2rem;
      }
      
      .profile-content {
        padding: 25px;
      }
      
      .avatar-section {
        flex-direction: column;
        text-align: center;
        gap: 20px;
      }
      
      .form-row {
        grid-template-columns: 1fr;
        gap: 0;
      }
      
      .profile-actions {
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
export class ProfileComponent {
  profile = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    bio: '',
    location: '',
    website: '',
    avatarUrl: '',
    social: {
      linkedin: '',
      twitter: '',
      instagram: ''
    }
  };

  originalProfile = { ...this.profile };

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private router: Router,
    private profileService: ProfileService,
    private authService: AuthService
  ) {
    // S'abonner aux changements du profil
    this.profileService.profile$.subscribe(profile => {
      this.profile = { ...profile };
      this.originalProfile = { ...profile };
    });
  }

  onSubmit() {
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';
    
    // Transformer les données pour le backend
    const backendPayload = {
      FirstName: this.profile.firstName,
      LastName: this.profile.lastName,
      Email: this.profile.email,
      Phone: this.profile.phone,
      Bio: this.profile.bio,
      Location: this.profile.location,
      Website: this.profile.website,
      AvatarUrl: this.profile.avatarUrl,
      SocialLinkedIn: this.profile.social.linkedin,
      SocialTwitter: this.profile.social.twitter,
      SocialInstagram: this.profile.social.instagram
    };

    this.authService.updateProfile(backendPayload).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.successMessage = 'Profil sauvegardé avec succès !';
        this.profileService.updateProfile(this.profile);
        this.originalProfile = { ...this.profile };
        alert('Profil sauvegardé avec succès !');
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = 'Erreur lors de la sauvegarde du profil.';
        alert(this.errorMessage);
      }
    });
  }

  resetForm() {
    this.profile = { ...this.originalProfile };
    // Mettre à jour via le service partagé
    this.profileService.updateProfile(this.profile);
  }

  changeAvatar() {
    // Simuler le changement d'avatar
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (event: any) => {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          const avatarUrl = e.target.result;
          this.profile.avatarUrl = avatarUrl;
          
          // Mettre à jour via le service partagé
          this.profileService.updateAvatar(avatarUrl);
          
          console.log('Avatar updated from profile page:', file.name);

          // Enregistrer immédiatement dans la base de données
          this.onSubmit();
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  }

  goBack() {
    this.router.navigate(['/settings']);
  }
}
