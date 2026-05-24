import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  token?: string;
  onboardingCompleted?: boolean;
  phone?: string;
  location?: string;
  avatarUrl?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:5258/api/auth'; // URL de votre API C#/.NET
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;

  constructor(private http: HttpClient) {
    this.currentUserSubject = new BehaviorSubject<User | null>(
      JSON.parse(localStorage.getItem('currentUser') || 'null')
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  login(loginRequest: LoginRequest): Observable<AuthResponse> {
    console.log('Tentative de connexion avec:', loginRequest);
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, loginRequest)
      .pipe(
        map(response => {
          // Stocker le token et l'utilisateur
          localStorage.setItem('currentUser', JSON.stringify(response.user));
          localStorage.setItem('token', response.token);
          this.currentUserSubject.next(response.user);
          return response;
        })
      );
  }

  googleLogin(idToken: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/google`, { idToken })
      .pipe(
        map(response => {
          // Stocker le token et l'utilisateur
          localStorage.setItem('currentUser', JSON.stringify(response.user));
          localStorage.setItem('token', response.token);
          this.currentUserSubject.next(response.user);
          return response;
        })
      );
  }

  register(registerRequest: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, registerRequest)
      .pipe(
        map(response => {
          // Stocker le token et l'utilisateur
          localStorage.setItem('currentUser', JSON.stringify(response.user));
          localStorage.setItem('token', response.token);
          this.currentUserSubject.next(response.user);
          return response;
        })
      );
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    return !!this.currentUserValue;
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/forgot-password`, { email });
  }

  resetPassword(email: string, token: string, newPassword: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/reset-password`, { email, token, newPassword });
  }

  updateProfile(profileData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/profile`, profileData, { headers: this.getAuthHeaders() }).pipe(
      map((response: any) => {
        if (response && response.user) {
          // Mettre à jour les données de l'utilisateur stockées localement
          const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
          const updatedUser = { ...currentUser, ...response.user };
          localStorage.setItem('currentUser', JSON.stringify(updatedUser));
          this.currentUserSubject.next(updatedUser);
        }
        return response;
      })
    );
  }

  saveOnboarding(onboardingData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/onboarding`, onboardingData, { headers: this.getAuthHeaders() }).pipe(
      map((response: any) => {
        // Mettre à jour l'utilisateur localement
        const currentUser = this.currentUserValue;
        if (currentUser) {
          currentUser.onboardingCompleted = true;
          // On peut aussi stocker Industry etc si on veut être complet
          localStorage.setItem('currentUser', JSON.stringify(currentUser));
          this.currentUserSubject.next(currentUser);
        }
        return response;
      })
    );
  }

  updatePreferences(preferences: any): Observable<any> {
    const preferencesJson = JSON.stringify(preferences);
    return this.http.put(`${this.apiUrl}/preferences`, { preferencesJson }, { headers: this.getAuthHeaders() }).pipe(
      map((response: any) => {
        // Update user's preferences locally
        const currentUser = this.currentUserValue;
        if (currentUser) {
          (currentUser as any).preferencesJson = preferencesJson;
          localStorage.setItem('currentUser', JSON.stringify(currentUser));
          this.currentUserSubject.next(currentUser);
        }
        return response;
      })
    );
  }
}
