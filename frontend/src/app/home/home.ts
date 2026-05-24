import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgxParticlesModule } from '@tsparticles/angular';
import { loadSlim } from '@tsparticles/slim';
import { Engine } from '@tsparticles/engine';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'app-home',
  imports: [NgxParticlesModule, TranslatePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  id = 'tsparticles';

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
          enable: true,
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
        value: ['#001f3f', '#003366', '#004080', '#0052cc', '#0066ff', '#3385ff', '#66a3ff', '#99c2ff'],
      },
      links: {
        color: '#0052cc',
        distance: 120,
        enable: true,
        opacity: 0.4,
        width: 1.5,
      },
      move: {
        enable: true,
        random: true,
        speed: 1.5,
        straight: false,
        bounce: true,
      },
      number: {
        density: {
          enable: true,
          area: 1200,
        },
        value: 140,
      },
      opacity: {
        value: 0.9,
        animation: {
          enable: true,
          speed: 1.2,
          opacity_min: 0.3,
          sync: false,
        },
      },
      shape: {
        type: 'circle',
      },
      size: {
        value: { min: 1, max: 6 },
        animation: {
          enable: true,
          speed: 2.5,
          size_min: 0.1,
          sync: false,
        },
      },
    },
    detectRetina: true,
  };

  constructor(private router: Router) { }

  particlesInit = async (engine: Engine): Promise<void> => {
    await loadSlim(engine);
  };

  particlesLoaded = async (container: any): Promise<void> => {
    console.log('Particles container loaded', container);
  };

  onLogin() {
    this.router.navigate(['/login']);
  }

  onSignup() {
    this.router.navigate(['/signup']);
  }

  connectSocial(platform: string) {
    // Naviguer vers la page du réseau social
    this.router.navigate([`/${platform}`]);
  }
}
