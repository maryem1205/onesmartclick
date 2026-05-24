import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd, RouterOutlet, RouterLink } from '@angular/router';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { ThemeService } from './services/theme.service';
import { TranslationService } from './services/translation.service';
import { NgxParticlesModule } from '@tsparticles/angular';
import { loadSlim } from '@tsparticles/slim';
import { Engine } from '@tsparticles/engine';
import { TranslatePipe } from './pipes/translate.pipe';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, NgxParticlesModule, RouterLink, TranslatePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  currentRoute: string = '';
  logoPath: string = 'assets/logo/logo.png';
  isLoggedIn: boolean = false;
  userProfile: any = null;
  isHelpPage: boolean = false;
  currentLang: string = 'fr';

  // Header particles options
  headerParticlesOptions = {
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
          mode: 'push',
        },
        onHover: {
          enable: true,
          mode: 'repulse',
        },
        resize: {
          delay: 0.5,
          enable: true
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
        value: ['#99c2ff', '#66a3ff', '#3385ff', '#0066ff', '#0052cc'],
      },
      links: {
        color: '#ffffff',
        distance: 150,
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
        speed: 1,
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: 30,
      },
      opacity: {
        value: 0.3,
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

  constructor(
    private router: Router, 
    private themeService: ThemeService, 
    private translationService: TranslationService,
    private authService: AuthService
  ) {
    // Initialize with current route
    this.currentRoute = this.router.url;
    
    // Listen to route changes
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.currentRoute = event.url;
      this.isHelpPage = event.url === '/help';
    });
  }

  ngOnInit() {
    this.currentRoute = this.router.url;
    
    // S'abonner à l'état de connexion
    this.authService.currentUser.subscribe(user => {
      this.isLoggedIn = !!user;
      this.userProfile = user;
    });

    this.checkAuthStatus();
    
    // Écouter les mises à jour de profil pour la navbar
    window.addEventListener('profileUpdated', (event: any) => {
      this.userProfile = event.detail.profile;
    });
    
    // Initialize theme and language globally
    // The global theme classes are managed directly by ThemeService.applyTheme()
    
    this.translationService.getLanguage().subscribe(lang => {
      document.documentElement.lang = lang;
      this.currentLang = lang;
    });
  }

  setLanguage(lang: string): void {
    this.translationService.setLanguage(lang);
  }

  checkAuthStatus(): void {
    const token = localStorage.getItem('token');
    const currentUser = localStorage.getItem('currentUser');
    
    this.isLoggedIn = !!(token && currentUser);
    
    if (this.isLoggedIn) {
      this.loadUserProfile();
    }
  }

  loadUserProfile(): void {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      this.userProfile = JSON.parse(savedProfile);
    }
  }

  shouldShowNavbar(): boolean {
    const basePath = this.currentRoute.split('?')[0];
    const hiddenRoutes = ['/login', '/signup', '/dashboard', '/onboarding', '/planning', '/statistics', '/settings', '/create-content', '/rewards', '/admin'];
    
    if (basePath.startsWith('/settings/') || basePath.startsWith('/feature/')) {
      return false;
    }
    return !hiddenRoutes.includes(basePath);
  }

  shouldShowFooter(): boolean {
    const basePath = this.currentRoute.split('?')[0];
    const hiddenRoutes = ['/login', '/signup', '/dashboard', '/onboarding', '/planning', '/statistics', '/settings', '/create-content', '/rewards', '/admin'];
    
    if (basePath.startsWith('/settings/') || basePath.startsWith('/feature/')) {
      return false;
    }
    return !hiddenRoutes.includes(basePath);
  }

  isAccueilOrApropos(): boolean {
    const basePath = this.currentRoute.split('?')[0];
    return basePath === '/' || basePath === '' || basePath === '/accueil' || basePath === '/apropos';
  }

  onLogin() {
    this.router.navigate(['/login']);
  }

  onSignup() {
    this.router.navigate(['/signup']);
  }

  goToSettings(): void {
    this.router.navigate(['/settings']);
  }

  particlesInit = async (engine: Engine): Promise<void> => {
    await loadSlim(engine);
  };

  particlesLoaded = async (container: any): Promise<void> => {
    console.log('Particles container loaded', container);
  };
}
