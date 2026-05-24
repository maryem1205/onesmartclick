import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgxParticlesModule } from '@tsparticles/angular';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink, NgxParticlesModule],
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {
  resetForm = {
    password: '',
    confirmPassword: ''
  };
  email = '';
  token = '';
  isLoading = false;
  errorMessage = '';
  successMessage = '';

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

  goHome() {
    this.router.navigate(['/']);
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.email = params['email'] || '';
      this.token = params['token'] || '';
      if (!this.email || !this.token) {
         this.errorMessage = 'Lien de réinitialisation invalide.';
      }
    });
  }

  onSubmit() {
    if (this.resetForm.password !== this.resetForm.confirmPassword) {
      this.errorMessage = 'Les mots de passe ne correspondent pas.';
      return;
    }
    if (this.resetForm.password.length < 6) {
      this.errorMessage = 'Le mot de passe doit contenir au moins 6 caractères.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.authService.resetPassword(this.email, this.token, this.resetForm.password).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.successMessage = res.message || 'Mot de passe réinitialisé avec succès !';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error || 'Erreur lors de la réinitialisation du mot de passe.';
      }
    });
  }
}
