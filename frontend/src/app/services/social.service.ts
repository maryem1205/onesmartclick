import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SocialService {
  private apiUrl = 'http://localhost:5258/api/social';

  constructor(private http: HttpClient) {}

  connectPlatform(platform: string): void {
    // Dans une implémentation réelle, on redirige vers l'URL d'authentification du backend
    // qui elle-même redirige vers la plateforme (OAuth2)
    const userId = this.getUserId();
    window.location.href = `${this.apiUrl}/connect/${platform}?userId=${userId}`;
  }

  getConnectedAccounts(): Observable<any> {
    const userId = this.getUserId();
    return this.http.get(`${this.apiUrl}/accounts/${userId}`);
  }

  publishPost(platform: string, content: string, imageUrl?: string, videoUrl?: string, topic?: string): Observable<any> {
    let userId = 1;
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
      try { const user = JSON.parse(userStr); userId = parseInt(user.id, 10) || 1; } catch {}
    }

    const requestBody = {
      platform: platform,
      content: content,
      imageUrl: imageUrl,
      videoUrl: videoUrl,
      userId: userId,
      topic: topic
    };

    return this.http.post(`${this.apiUrl}/publish`, requestBody);
  }

  private getUserId(): string {
    const user = localStorage.getItem('currentUser');
    if (user) {
      const parsed = JSON.parse(user);
      return parsed.id || parsed.Id || '1';
    }
    return '1';
  }
}
