import { Component, Inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PostService, GeneratedPost, GenerationOptions } from '../services/post.service';
import { SocialService } from '../services/social.service';
import { ThemeService } from '../services/theme.service';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NgxParticlesModule } from '@tsparticles/angular';
import { loadSlim } from '@tsparticles/slim';
import { Engine } from '@tsparticles/engine';
import { TranslatePipe } from '../pipes/translate.pipe';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NgxParticlesModule, TranslatePipe, HttpClientModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  userPreferences: any;

  id = 'tsparticles-dashboard';

  particlesOptions = {
    background: {
      color: {
        value: 'transparent',
      },
    },
    fpsLimit: 60,
    interactivity: {
      events: {
        onClick: { enable: true, mode: 'push' },
        onHover: { enable: true, mode: 'grab' },
        resize: { delay: 0.5, enable: true },
      },
      modes: {
        push: { quantity: 3 },
        grab: { distance: 140, links: { opacity: 1 } },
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
        density: { enable: true, area: 1200 },
        value: 140,
      },
      opacity: {
        value: 0.9,
        animation: { enable: true, speed: 1.2, opacity_min: 0.3, sync: false },
      },
      shape: { type: 'circle' },
      size: {
        value: { min: 1, max: 6 },
        animation: { enable: true, speed: 2.5, size_min: 0.1, sync: false },
      },
    },
    detectRetina: true,
  };

  particlesInit = async (engine: Engine): Promise<void> => {
    await loadSlim(engine);
  };

  particlesLoaded = async (container: any): Promise<void> => {
    console.log('Particles container loaded', container);
  };

  showPostModal = false;
  selectedTopic = '';
  isGenerating = false;
  generatedPost: GeneratedPost | null = null;
  selectedPlatform = 'youtube';

  showNotifications = false;
  dueNotifications: any[] = [];
  showSettings = false;
  isDarkMode = false;

  platforms = [
    { id: 'youtube', name: 'YouTube', icon: 'bi-youtube' },
    { id: 'twitter', name: 'Twitter', icon: 'bi-twitter' },
    { id: 'instagram', name: 'Instagram', icon: 'bi-instagram' },
    { id: 'facebook', name: 'Facebook', icon: 'bi-facebook', connected: false }
  ];

  connectedAccounts: any = {
    facebook: false,
    instagram: false,
    twitter: false,
    youtube: false
  };

  userStats: any = {
    xp: 0,
    level: 1,
    progress: 0
  };

  summaryData: any = {
    totalPosts: 0,
    publishedCount: 0,
    impressions: 0,
    engagement: 0,
    clicks: 0
  };

  dailySuggestions: any[] = [];

  generationOptions: GenerationOptions = {
    text: true,
    image: true,
    hashtags: true
  };

  constructor(
    private router: Router,
    private postService: PostService,
    private cdr: ChangeDetectorRef,
    private themeService: ThemeService,
    private http: HttpClient,
    private socialService: SocialService,
    private authService: AuthService
  ) {
    // Récupérer l'utilisateur actuel et ses préférences
    const userStr = localStorage.getItem('currentUser');
    const currentUser = userStr ? JSON.parse(userStr) : null;
    
    const savedPreferences = localStorage.getItem('userPreferences');
    if (savedPreferences) {
      this.userPreferences = JSON.parse(savedPreferences);
    } else if (currentUser && currentUser.onboardingCompleted) {
      // Reconstruire les préférences à partir des données de la base de données (via currentUser)
      this.userPreferences = {
        domain: currentUser.industry,
        targetAge: currentUser.targetAge,
        objectives: currentUser.objectives ? currentUser.objectives.split(',') : []
      };
    } else {
      this.userPreferences = null;
    }
  }

  ngOnInit(): void {
    const userStr = localStorage.getItem('currentUser');
    const currentUser = userStr ? JSON.parse(userStr) : null;

    if (!currentUser || !currentUser.onboardingCompleted) {
      // Rediriger vers l'onboarding si pas terminé
      this.router.navigate(['/onboarding']);
    }

    this.isDarkMode = this.themeService.isDarkMode();
    
    // S'abonner aux changements de thème pour que l'icône lune/soleil du dashboard se mette à jour
    this.themeService.getTheme().subscribe(theme => {
      this.isDarkMode = (theme === 'dark' || (theme === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches));
    });

    this.checkNotifications();
    this.loadConnectedAccounts();
    this.loadGamificationStats();
    this.loadStatisticsSummary();
    this.generateDailySuggestions();
  }

  generateDailySuggestions(): void {
    const rawDomain = this.userPreferences?.domain || 'Mode';
    const domain = rawDomain.toLowerCase();
    
    if (domain === 'mode') {
      this.dailySuggestions = [
        { id: 1, title: 'Tendances Été 2026', description: 'Partagez les 5 couleurs incontournables de la saison.', icon: 'bi-gem' },
        { id: 2, title: 'Conseil Style', description: 'Comment transformer un look de bureau en look de soirée ?', icon: 'bi-magic' },
        { id: 3, title: 'Coulisses', description: 'Montrez l\'envers du décor de votre dernière collection.', icon: 'bi-camera-reels' }
      ];
    } else if (domain === 'it') {
      this.dailySuggestions = [
        { id: 1, title: 'Astuce Tech', description: 'Partagez un raccourci clavier qui change la vie.', icon: 'bi-keyboard' },
        { id: 2, title: 'Nouveautés', description: 'Donnez votre avis sur le dernier framework ou outil.', icon: 'bi-code-slash' },
        { id: 3, title: 'Tutoriel rapide', description: 'Expliquez un concept technique en termes simples.', icon: 'bi-lightbulb' }
      ];
    } else if (domain === 'cuisine') {
      this.dailySuggestions = [
        { id: 1, title: 'Recette express', description: 'Une idée de repas sain en moins de 15 minutes.', icon: 'bi-egg-fried' },
        { id: 2, title: 'Astuce Chef', description: 'Comment conserver les herbes fraîches plus longtemps.', icon: 'bi-stars' },
        { id: 3, title: 'Ingrédient mystère', description: 'Faites deviner un ingrédient original à votre audience.', icon: 'bi-question-circle' }
      ];
    } else if (domain === 'sport') {
      this.dailySuggestions = [
        { id: 1, title: 'Motivation du lundi', description: 'Partagez une citation inspirante pour bien démarrer.', icon: 'bi-lightning-charge' },
        { id: 2, title: 'Exercice cible', description: 'Montrez la bonne posture pour un mouvement spécifique.', icon: 'bi-person-arms-up' },
        { id: 3, title: 'Nutrition', description: 'Votre collation idéale post-entraînement.', icon: 'bi-apple' }
      ];
    } else {
      this.dailySuggestions = [
        { id: 1, title: 'Nouveautés', description: `Partagez une actualité de votre secteur : ${rawDomain}`, icon: 'bi-newspaper' },
        { id: 2, title: 'Interaction', description: 'Posez une question ouverte à votre audience', icon: 'bi-chat-heart' },
        { id: 3, title: 'Valeur Ajoutée', description: 'Partagez une astuce ou un conseil utile', icon: 'bi-info-circle' }
      ];
    }
  }

  // Suggestions sont juste pour l'affichage désormais

  loadStatisticsSummary(): void {
    const userId = this.getUserId();
    this.http.get(`http://localhost:5258/api/analytics/summary/${userId}`).subscribe({
      next: (data) => {
        this.summaryData = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.log('Error loading analytics summary:', err)
    });
  }

  loadGamificationStats(): void {
    const userId = this.getUserId();
    this.http.get(`http://localhost:5258/api/gamification/stats/${userId}`).subscribe({
      next: (stats) => {
        this.userStats = stats;
        this.cdr.detectChanges();
      },
      error: (err) => console.log('Error loading stats:', err)
    });
  }

  loadConnectedAccounts(): void {
    this.socialService.getConnectedAccounts().subscribe({
      next: (accounts) => {
        this.connectedAccounts = accounts;
        this.cdr.detectChanges();
      },
      error: (err) => console.log('Social accounts not yet configured or error:', err)
    });
  }

  connectPlatform(platform: string): void {
    this.socialService.connectPlatform(platform);
  }

  isPlatformConnected(platform: string): boolean {
    return this.connectedAccounts[platform.toLowerCase()] || false;
  }

  checkNotifications(): void {
    const userId = this.getUserId();
    this.http.get<any[]>(`http://localhost:5258/api/planning/notifications?userId=${userId}`).subscribe({
      next: (notifs) => {
        this.dueNotifications = notifs;
      },
      error: (err) => console.error('Error fetching notifications:', err)
    });
  }

  publishFromNotification(id: number): void {
    this.http.post(`http://localhost:5258/api/planning/${id}/publish`, {}).subscribe(() => {
      this.checkNotifications();
      this.showNotifications = false;
      alert("Publication envoyée avec succès sur les réseaux !");
    });
  }

  getUsername(): string {
    const user = localStorage.getItem('currentUser');
    if (user) {
      try {
        const parsed = JSON.parse(user);
        return parsed.username || parsed.firstName || 'Utilisateur';
      } catch (e) {
        return user; 
      }
    }
    return 'Utilisateur';
  }

  getUserId(): number {
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        return parseInt(user.id || user.Id, 10) || 1;
      } catch { return 1; }
    }
    return 1;
  }

  getDomainName(): string {
    const domains: { [key: string]: string } = {
      'it': 'IT',
      'cuisine': 'Cuisine',
      'sport': 'Sport',
      'mode': 'Mode',
      'education': 'Éducation',
      'marketing': 'Marketing',
      'autre': 'Autre'
    };
    return domains[this.userPreferences?.domain] || 'Non défini';
  }

  getAgeLabel(): string {
    return this.userPreferences?.targetAge || 'Non défini';
  }

  getObjectivesLabels(): string[] {
    const objectives: { [key: string]: string } = {
      'visibility': 'Augmenter la visibilité',
      'subscribers': 'Gagner des abonnés',
      'product': 'Promouvoir un produit',
      'brand': 'Créer une image de marque'
    };

    return (this.userPreferences?.objectives || []).map((id: string) => objectives[id] || id);
  }

  logout(): void {
    // We can show a confirmation before logout if we want, or just log out immediately.
    localStorage.removeItem('userPreferences');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    window.location.href = '/login'; // full reload to clear states
  }

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
    if (this.showNotifications) this.showSettings = false;
  }

  toggleSettings(): void {
    this.showSettings = !this.showSettings;
    if (this.showSettings) this.showNotifications = false;
  }

  toggleDarkMode(): void {
    this.themeService.toggleTheme();
  }

  goToProfileOptions(): void {
    this.router.navigate(['/settings']);
  }

  isAdmin(): boolean {
    return this.authService.currentUserValue?.role === 'Admin';
  }

  goToAdmin(): void {
    this.router.navigate(['/admin']);
  }

  // Post Generation Methods
  openPostModal(): void {
    this.showPostModal = true;
    this.generatedPost = null;
    this.selectedTopic = '';
  }

  closePostModal(): void {
    if (!this.isGenerating) {
      this.showPostModal = false;
    }
  }

  generateAIContent(): void {
    console.log('generateAIContent called');
    console.log('Selected Topic:', this.selectedTopic);

    if (!this.selectedTopic.trim()) {
      console.log('Topic is empty, returning');
      return;
    }

    this.isGenerating = true;
    this.generatedPost = null;
    this.cdr.detectChanges(); // Force update for spinner

    // Use current user's domain preference
    const userDomain = this.userPreferences?.domain || 'General';
    console.log('User Domain:', userDomain);

    this.postService.generatePost(this.selectedTopic, userDomain, this.generationOptions)
      .subscribe({
        next: (post) => {
          console.log('Content generated:', post);
          this.generatedPost = post;
          this.isGenerating = false;
          this.cdr.detectChanges(); // Force update for result
        },
        error: (err) => {
          console.error('Error generating post:', err);
          this.isGenerating = false;
          this.generatedPost = null; // Clear on error or handle gracefully
          alert("Erreur lors de la génération. Veuillez réessayer."); // Simple alert for now
          this.cdr.detectChanges();
        }
      });
  }

  copyContent(): void {
    if (this.generatedPost) {
      let fullContent = '';
      if (this.generatedPost.content) fullContent += this.generatedPost.content;
      if (this.generatedPost.hashtags) fullContent += '\n\n' + this.generatedPost.hashtags.join(' ');

      navigator.clipboard.writeText(fullContent.trim());
      // Optional: Show a toast notification
    }
  }

  goToOnboarding(): void {
    this.router.navigate(['/onboarding']);
  }

  goToPlanning(): void {
    this.router.navigate(['/planning']);
  }

  goToStatistics(): void {
    this.router.navigate(['/statistics']);
  }

  goToSettings(): void {
    this.router.navigate(['/settings']);
  }

  goToRewards(): void {
    this.router.navigate(['/rewards']);
  }

  goToCreateDirectly(): void {
    this.router.navigate(['/create-content']);
  }

  goToFeature(type: string = 'text'): void {
    this.router.navigate(['/feature', type]);
  }
}
