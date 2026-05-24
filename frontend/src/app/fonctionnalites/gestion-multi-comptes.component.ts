import { Component } from '@angular/core';
import { Router} from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgxParticlesModule } from '@tsparticles/angular';
import { loadSlim } from '@tsparticles/slim';
import { Engine } from '@tsparticles/engine';

@Component({
  selector: 'app-gestion-multi-comptes',
  standalone: true,
  imports: [CommonModule, NgxParticlesModule],
  templateUrl: './gestion-multi-comptes.component.html',
  styleUrl: './gestion-multi-comptes.component.css'
})
export class GestionMultiComptesComponent {
  selectedAccount: string = 'facebook';
  
  constructor(private router: Router) {}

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
          quantity: 3,
        },
        connect: {
          distance: 120,
          links: {
            opacity: 0.4,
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
        distance: 80,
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
        random: false,
        speed: 0.6,
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 1200,
        },
        value: 40,
      },
      opacity: {
        value: 0.8,
        animation: {
          enable: true,
          speed: 0.8,
          opacity_min: 0.4,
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

  goBack() {
    this.router.navigate(['/fonctionnalites']);
  }

  goHome() {
    this.router.navigate(['/']);
  }

  tryNow() {
    this.router.navigate(['/signup']);
  }

  navigateToPlatform(platform: string) {
    // Mapper les plateformes vers leurs routes correspondantes
    const platformRoutes: { [key: string]: string } = {
      'facebook': '/facebook',
      'instagram': '/instagram',
      'twitter': '/twitter',
      'youtube': '/youtube'
    };

    const route = platformRoutes[platform];
    if (route) {
      this.router.navigate([route]);
    } else {
      console.log(`Plateforme non trouvée: ${platform}`);
    }
  }

  selectAccount(platform: string, event: Event) {
    event.preventDefault();
    this.selectedAccount = platform;
  }

  particlesInit = async (engine: Engine): Promise<void> => {
    await loadSlim(engine);
  };
}
