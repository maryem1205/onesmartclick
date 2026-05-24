import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgxParticlesModule } from '@tsparticles/angular';
import { loadSlim } from '@tsparticles/slim';
import { Engine } from '@tsparticles/engine';
import { AuthService, LoginRequest } from '../services/auth.service';
import { SocialAuthService, GoogleSigninButtonModule } from '@abacritt/angularx-social-login';
import { Subscription } from 'rxjs';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink, NgxParticlesModule, GoogleSigninButtonModule, TranslatePipe],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  logoPath: string = 'assets/logo/logo.png';
  loginForm!: FormGroup;
  
  private _isLoading = false;
  get isLoading(): boolean {
    return this._isLoading;
  }
  set isLoading(value: boolean) {
    this._isLoading = value;
    if (this.loginForm) {
      if (value) {
        this.loginForm.get('email')?.disable();
        this.loginForm.get('password')?.disable();
      } else {
        this.loginForm.get('email')?.enable();
        this.loginForm.get('password')?.enable();
      }
    }
  }

  submitted = false;
  errorMessage = '';
  accountNotFoundError = false;
  private authSubscription!: Subscription;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private socialAuthService: SocialAuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.authSubscription = this.socialAuthService.authState.subscribe((user) => {
      if (user && user.idToken) {
        this.isLoading = true;
        this.authService.googleLogin(user.idToken).subscribe({
          next: (response) => {
            if (response.user.role === 'Admin') {
              this.router.navigate(['/admin']);
              return;
            }
            if (response.user.onboardingCompleted) {
              this.router.navigate(['/dashboard']);
            } else {
              this.router.navigate(['/onboarding']);
            }
          },
          error: (err) => {
            console.error('Google login failed', err);
            this.errorMessage = 'Erreur lors de la connexion via Google.';
            this.isLoading = false;
          }
        });
      }
    });
  }

  ngOnDestroy(): void {
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
  }

  // Getter pour un accès facile aux champs du formulaire
  get f() { return this.loginForm.controls; }

  // Particles options
  particlesOptions = {
    background: {
      color: {
        value: 'transparent',
      },
    },
    fpsLimit: 60,
    interactivity: {
      events: {
        onClick: {
          enable: true,
          mode: 'push',
        },
        onHover: {
          enable: true,
          mode: 'grab',
        },
        resize: {
          delay: 0.5,
          enable: true
        },
      },
      modes: {
        push: {
          quantity: 3,
        },
        grab: {
          distance: 140,
          links: {
            opacity: 1,
          },
        },
      },
    },
    particles: {
      color: {
        value: ['#ffffff', '#e3f2fd', '#bbdefb', '#90caf9', '#64b5f6'],
      },
      links: {
        color: '#ffffff',
        distance: 120,
        enable: true,
        opacity: 0.3,
        width: 1,
      },
      move: {
        direction: 'none' as const,
        enable: true,
        outModes: {
          default: 'bounce' as const,
        },
        random: true,
        speed: 1,
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 1200,
        },
        value: 80,
      },
      opacity: {
        value: 0.5,
        animation: {
          enable: true,
          speed: 1,
          opacity_min: 0.1,
          sync: false,
        },
      },
      shape: {
        type: 'circle',
      },
      size: {
        value: { min: 1, max: 3 },
      },
    },
    detectRetina: true,
  };

  goHome() {
    this.router.navigate(['/']);
  }

  particlesInit = async (engine: Engine): Promise<void> => {
    await loadSlim(engine);
  };

  particlesLoaded = async (container: any): Promise<void> => {
    console.log('Particles container loaded', container);
  };

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.accountNotFoundError = false;

    // Arrêter si le formulaire est invalide
    if (this.loginForm.invalid) {
      return;
    }

    this.isLoading = true;
    
    const loginRequest: LoginRequest = {
      email: this.f['email'].value,
      password: this.f['password'].value
    };

    this.authService.login(loginRequest)
      .subscribe({
        next: (response) => {
          if (response.user.role === 'Admin') {
            this.router.navigate(['/admin']);
            return;
          }
          // Vérifier si l'utilisateur a complété l'onboarding via la base de données
          if (response.user.onboardingCompleted) {
            this.router.navigate(['/dashboard']);
          } else {
            this.router.navigate(['/onboarding']);
          }
        },
        error: (error) => {
          let message = typeof error.error === 'string' 
            ? error.error 
            : (error.error?.message || 'Identifiants incorrects');
            
          if (message.toLowerCase().includes('introuvable')) {
            this.accountNotFoundError = true;
          } else {
            this.errorMessage = message;
          }
          this.isLoading = false;
        }
      });
  }
}
