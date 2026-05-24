import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgxParticlesModule } from '@tsparticles/angular';
import { loadSlim } from '@tsparticles/slim';
import { Engine } from '@tsparticles/engine';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [FormsModule, CommonModule, NgxParticlesModule, TranslatePipe],
  templateUrl: './support.component.html',
  styleUrl: './support.component.css'
})
export class SupportComponent {
  supportForm = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private router: Router) { }

  isUserConnected(): boolean {
    return !!localStorage.getItem('token');
  }

  goBackToDashboard() {
    this.router.navigate(['/dashboard']);
  }

  goBackToHome() {
    this.router.navigate(['/']);
  }

  particlesOptions = {
    background: {
      color: {
        value: 'transparent',
      },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onClick: {
          enable: true,
          mode: 'push' as any,
        },
        onHover: {
          enable: true,
          mode: 'repulse' as any,
        },
      },
      modes: {
        push: {
          quantity: 4,
        },
        repulse: {
          distance: 200,
          duration: 0.4,
        },
      },
    },
    particles: {
      color: {
        value: '#66a3ff',
      },
      links: {
        color: '#66a3ff',
        distance: 150,
        enable: true,
        opacity: 0.5,
        width: 1,
      },
      move: {
        direction: 'none' as any,
        enable: true,
        outModes: {
          default: 'bounce' as any,
        },
        random: false,
        speed: 6,
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: 80,
      },
      opacity: {
        value: 0.5,
      },
      shape: {
        type: 'circle',
      },
      size: {
        value: { min: 1, max: 3 },
      },
    },
    detectRetina: true,
  } as any;

  particlesInit = async (event: any): Promise<void> => {
    const engine = event as Engine;
    await loadSlim(engine);
  };

  particlesLoaded = async (container: any): Promise<void> => {
    console.log('Particles container loaded', container);
  };

  onSubmit(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    // Validation basique
    if (!this.supportForm.name || !this.supportForm.email || !this.supportForm.message) {
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires.';
      this.isLoading = false;
      return;
    }

    // Simuler l'envoi du formulaire
    setTimeout(() => {
      this.isLoading = false;
      this.successMessage = 'Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.';
      
      // Réinitialiser le formulaire
      this.supportForm = {
        name: '',
        email: '',
        subject: '',
        message: ''
      };
    }, 2000);
  }

  resetForm(): void {
    this.supportForm = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
    this.errorMessage = '';
    this.successMessage = '';
  }
}
