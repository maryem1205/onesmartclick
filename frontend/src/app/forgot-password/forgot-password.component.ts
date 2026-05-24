import { Component, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgxParticlesModule } from '@tsparticles/angular';
import { AuthService } from '../services/auth.service';
import { loadSlim } from '@tsparticles/slim';
import { Engine } from '@tsparticles/engine';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink, NgxParticlesModule, TranslatePipe],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css'
})
export class ForgotPasswordComponent {
  forgotPasswordForm = {
    email: ''
  };

  isLoading = false;
  errorMessage = '';
  successMessage = '';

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
          mode: 'bubble',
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
        bubble: {
          distance: 100,
          size: 4,
          duration: 2,
          opacity: 0.8,
          speed: 3,
        },
      },
    },
    particles: {
      color: {
        value: ['#ffffff', '#e3f2fd', '#bbdefb', '#90caf9', '#64b5f6'],
      },
      links: {
        color: '#ffffff',
        distance: 100,
        enable: true,
        opacity: 0.2,
        width: 1,
      },
      move: {
        direction: 'none' as const,
        enable: true,
        outModes: {
          default: 'bounce' as const,
        },
        random: true,
        speed: 0.8,
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 1000,
        },
        value: 50,
      },
      opacity: {
        value: 0.6,
        animation: {
          enable: true,
          speed: 1.2,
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

  constructor(private router: Router, private authService: AuthService, private cdr: ChangeDetectorRef) {}

  goHome() {
    this.router.navigate(['/']);
  }

  onSubmit() {
    if (!this.forgotPasswordForm.email) {
      this.errorMessage = 'Veuillez entrer votre adresse email';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.authService.forgotPassword(this.forgotPasswordForm.email).subscribe({
      next: (res) => {
        console.log('API Success Response:', res);
        this.isLoading = false;
        this.successMessage = res.message || 'Un email de réinitialisation vous a été envoyé. Veuillez vérifier votre boîte de réception.';
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('API Error Response:', err);
        this.isLoading = false;
        
        // Handle properly if err.error is an object (ASP.NET Core ProblemDetails or custom object)
        if (typeof err.error === 'string') {
          this.errorMessage = err.error;
        } else if (err.error && err.error.message) {
          this.errorMessage = err.error.message;
        } else if (err.error && err.error.title) {
          this.errorMessage = err.error.title;
        } else {
          this.errorMessage = 'Une erreur est survenue lors de la demande.';
        }
        
        this.cdr.detectChanges();
      }
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
