import { Component } from '@angular/core';
import { Router} from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgxParticlesModule } from '@tsparticles/angular';
import { loadSlim } from '@tsparticles/slim';
import { Engine } from '@tsparticles/engine';

@Component({
  selector: 'app-paiement',
  standalone: true,
  imports: [FormsModule, CommonModule, NgxParticlesModule],
  templateUrl: './paiement.component.html',
  styleUrl: './paiement.component.css'
})
export class PaiementComponent {
  selectedPlan: any = null;
  paymentForm = {
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    email: '',
    termsAccepted: false
  };

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: 9.99,
      period: 'mois',
      features: [
        '3 comptes réseaux sociaux',
        '50 publications par mois',
        'Analytics de base',
        'Support email'
      ],
      color: 'success',
      popular: false
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 29.99,
      period: 'mois',
      features: [
        '10 comptes réseaux sociaux',
        'Publications illimitées',
        'Analytics avancés',
        'IA intégrée',
        'Support prioritaire'
      ],
      color: 'primary',
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 99.99,
      period: 'mois',
      features: [
        'Comptes illimités',
        'Publications illimitées',
        'Analytics complets',
        'IA avancée',
        'Support dédié 24/7',
        'API personnalisée'
      ],
      color: 'dark',
      popular: false
    }
  ];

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
          mode: 'connect',
        },
        resize: {
          delay: 0.5,
          enable: true
        },
      },
      modes: {
        push: {
          quantity: 2,
        },
        connect: {
          distance: 100,
          links: {
            opacity: 0.5,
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
        distance: 60,
        enable: true,
        opacity: 0.1,
        width: 0.5,
      },
      move: {
        direction: 'none' as const,
        enable: true,
        outModes: {
          default: 'bounce' as const,
        },
        random: false,
        speed: 0.4,
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 1500,
        },
        value: 30,
      },
      opacity: {
        value: 0.8,
        animation: {
          enable: true,
          speed: 0.6,
          opacity_min: 0.4,
          sync: false,
        },
      },
      shape: {
        type: 'circle',
      },
      size: {
        value: { min: 1, max: 2 },
      },
    },
    detectRetina: true,
  };

  constructor(private router: Router) {}

  ngOnInit() {
    // Récupérer le plan sélectionné depuis les paramètres de route
    const planId = this.router.url.split('/').pop();
    if (planId) {
      this.selectedPlan = this.plans.find(plan => plan.id === planId);
    }
    if (!this.selectedPlan) {
      this.selectedPlan = this.plans[1]; // Par défaut: Pro
    }
  }

  selectPlan(plan: any) {
    this.selectedPlan = plan;
  }

  goHome() {
    this.router.navigate(['/']);
  }

  onSubmit() {
    if (!this.paymentForm.cardNumber || !this.paymentForm.cardName || 
        !this.paymentForm.expiryDate || !this.paymentForm.cvv || 
        !this.paymentForm.email || !this.paymentForm.termsAccepted) {
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires et accepter les conditions';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    // TODO: Implémenter la logique réelle de paiement
    setTimeout(() => {
      this.isLoading = false;
      this.successMessage = `Paiement réussi ! Votre abonnement ${this.selectedPlan.name} est maintenant actif. Redirection vers votre tableau de bord...`;
      
      // Redirection après 3 secondes
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 3000);
    }, 2000);
  }

  formatCardNumber(event: any) {
    let value = event.target.value.replace(/\s/g, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    this.paymentForm.cardNumber = formattedValue;
  }

  formatExpiryDate(event: any) {
    let value = event.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    this.paymentForm.expiryDate = value;
  }
}
