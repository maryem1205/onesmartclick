import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface UserProfile {
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
  location: string;
  website: string;
  avatarUrl: string;
  social: {
    linkedin: string;
    twitter: string;
    instagram: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private profileSubject = new BehaviorSubject<UserProfile>(this.getInitialProfile());

  profile$ = this.profileSubject.asObservable();

  constructor() { }

  private getInitialProfile(): UserProfile {
    const defaultProfile = {
      name: 'Utilisateur',
      firstName: 'Utilisateur',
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

    try {
      const saved = localStorage.getItem('currentUser');
      if (saved) {
        const user = JSON.parse(saved);
        defaultProfile.name = `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Utilisateur';
        defaultProfile.firstName = user.firstName || '';
        defaultProfile.lastName = user.lastName || '';
        defaultProfile.email = user.email || '';
        defaultProfile.phone = user.phone || '';
        defaultProfile.bio = user.bio || '';
        defaultProfile.location = user.location || '';
        defaultProfile.website = user.website || '';
        defaultProfile.avatarUrl = user.avatarUrl || '';
        defaultProfile.social = {
          linkedin: user.socialLinkedIn || '',
          twitter: user.socialTwitter || '',
          instagram: user.socialInstagram || ''
        };
      }
    } catch (e) { }

    return defaultProfile;
  }

  updateProfile(profile: Partial<UserProfile>) {
    const currentProfile = this.profileSubject.value;
    const updatedProfile = { ...currentProfile, ...profile };

    // Mettre à jour le nom complet si prénom/nom changé
    if (profile.firstName || profile.lastName) {
      updatedProfile.name = `${profile.firstName || currentProfile.firstName} ${profile.lastName || currentProfile.lastName}`.trim();
    }

    this.profileSubject.next(updatedProfile);
    console.log('Profile updated:', updatedProfile);
  }

  updateAvatar(avatarUrl: string) {
    const currentProfile = this.profileSubject.value;
    this.profileSubject.next({
      ...currentProfile,
      avatarUrl
    });
    console.log('Avatar updated:', avatarUrl);
  }

  getProfile(): UserProfile {
    return this.profileSubject.value;
  }

  // Méthode pour synchroniser depuis la page principale
  syncFromMainPage(mainPageProfile: any) {
    this.updateProfile({
      firstName: mainPageProfile.name?.split(' ')[0] || '',
      lastName: mainPageProfile.name?.split(' ')[1] || '',
      email: mainPageProfile.email || '',
      avatarUrl: mainPageProfile.avatarUrl || ''
    });
  }

  // Méthode pour synchroniser vers la page principale
  syncToMainPage(): { name: string; email: string; avatarUrl: string } {
    const profile = this.profileSubject.value;
    return {
      name: profile.name,
      email: profile.email,
      avatarUrl: profile.avatarUrl
    };
  }
}
