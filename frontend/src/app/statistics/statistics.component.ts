import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { NgxParticlesModule } from '@tsparticles/angular';
import { loadSlim } from '@tsparticles/slim';
import { Engine } from '@tsparticles/engine';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ChangeDetectorRef } from '@angular/core';

export interface PlatformStats {
  platform: string;
  followers: number;
  engagement: number;
  posts: number;
  reach: number;
  likes: number;
  comments: number;
  shares: number;
  color: string;
  icon: string;
}

export interface TimeSeriesData {
  date: string;
  followers: number;
  engagement: number;
  posts: number;
}

export interface TopPost {
  id: string;
  platform: string;
  content: string;
  likes: number;
  comments: number;
  shares: number;
  reach: number;
  date: string;
  userLiked?: boolean;
  userShared?: boolean;
}

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [CommonModule, FormsModule, NgxParticlesModule, HttpClientModule],
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.css']
})
export class StatisticsComponent implements OnInit {
  id = 'tsparticles-statistics';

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
  };

  selectedPeriod: string = 'Cette semaine';
  selectedPlatform: string = 'all';

  platforms: PlatformStats[] = [];

  timeSeriesData: TimeSeriesData[] = [];

  topPosts: TopPost[] = [];

  periods = [
    { value: 'Cette semaine', label: 'Cette semaine' },
    { value: '30d', label: '30 derniers jours' },
    { value: '90d', label: '90 derniers jours' },
    { value: '1y', label: 'Cette année' }
  ];

  activeTab: string = 'overview'; // 'overview', 'platforms', 'topposts'

  summaryData: any = {
    totalPosts: 0,
    publishedCount: 0,
    impressions: 0,
    impressionsTrend: '0%',
    engagement: 0,
    engagementTrend: '0%',
    clicks: 0,
    clicksTrend: '0%'
  };

  constructor(private router: Router, private http: HttpClient, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.loadStatisticsData();
  }

  loadStatisticsData(): void {
    const userStr = localStorage.getItem('currentUser');
    if (!userStr) return;
    const user = JSON.parse(userStr);
    const userId = user.id || user.Id || 1;

    this.http.get<any>(`http://localhost:5258/api/analytics/summary/${userId}`).subscribe({
      next: (data) => {
        this.summaryData = data;

        // Map real platform stats from the API
        if (data.platforms && data.platforms.length > 0) {
          this.platforms = data.platforms.map((p: any) => {
            const cfg = this.getPlatformConfig(p.platform);
            const engagePct = p.totalPosts > 0
              ? Math.round((p.publishedCount / p.totalPosts) * 100)
              : 0;
            return {
              platform:   this.capitalize(p.platform),
              followers:  0,
              engagement: engagePct,
              posts:      p.totalPosts,
              reach:      p.impressions || 0,
              likes:      p.likes       || 0,
              comments:   p.comments    || 0,
              shares:     p.shares      || 0,
              color:      cfg.color,
              icon:       cfg.icon
            };
          });
        }

        // Real chart data (last 30 days)
        if (data.chartData) {
          this.timeSeriesData = data.chartData.labels.map((label: string, i: number) => ({
            date:       label,
            followers:  data.chartData.reachData[i],
            engagement: data.chartData.engagementData[i],
            posts:      data.chartData.reachData[i]
          }));
        }

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading analytics:', err);
        this.cdr.detectChanges();
      }
    });

    this.loadTopPosts(userId);
  }

  loadTopPosts(userId: number): void {
    this.http.get<any[]>(`http://localhost:5258/api/analytics/top-posts/${userId}`).subscribe({
      next: (posts) => {
        this.topPosts = posts.map(p => ({
          id:         p.id,
          platform:   p.platform,
          content:    p.content,
          likes:      p.likes,
          comments:   p.comments,
          shares:     p.shares,
          reach:      p.reach,
          date:       p.date,
          userLiked:  false,
          userShared: false
        }));
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error loading top posts:', err)
    });
  }

  getPlatformConfig(name: string): { color: string; icon: string } {
    const map: Record<string, { color: string; icon: string }> = {
      youtube:   { color: '#FF0000', icon: 'bi-youtube'   },
      instagram: { color: '#E4405F', icon: 'bi-instagram' },
      twitter:   { color: '#1DA1F2', icon: 'bi-twitter-x' },
      facebook:  { color: '#1877F2', icon: 'bi-facebook'  }
    };
    return map[(name || '').toLowerCase()] || { color: '#6c757d', icon: 'bi-globe' };
  }

  capitalize(str: string): string {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  exportData(): void {
    const csvRows = [
      ["Date", "Abonnes", "Engagement", "Posts"]
    ];

    this.timeSeriesData.forEach(row => {
      csvRows.push([row.date, row.followers.toString(), row.engagement.toString(), row.posts.toString()]);
    });

    const csvContent = "data:text/csv;charset=utf-8," + csvRows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "onesmartclick_statistiques.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  getTotalFollowers(): number {
    return this.platforms.reduce((total, platform) => total + platform.followers, 0);
  }

  getTotalEngagement(): number {
    const totalEngagement = this.platforms.reduce((total, platform) => total + platform.engagement, 0);
    return Number((totalEngagement / this.platforms.length).toFixed(1));
  }

  getTotalPosts(): number {
    return this.platforms.reduce((total, platform) => total + platform.posts, 0);
  }

  getTotalReach(): number {
    return this.platforms.reduce((total, platform) => total + platform.reach, 0);
  }

  getFollowersGrowth(): number {
    return 12.5; // Simuler une croissance de 12.5%
  }

  getEngagementRate(): number {
    return 8.9; // Simuler un taux d'engagement de 8.9%
  }

  getBestPerformingPlatform(): PlatformStats {
    return this.platforms.reduce((best, current) =>
      current.engagement > best.engagement ? current : best
    );
  }

  formatNumber(num: number | undefined): string {
    if (num === undefined || num === null) return '0';
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  }

  getChartHeight(): number {
    return 300;
  }

  getFollowersChartData(): number[] {
    return this.timeSeriesData.map(data => data.followers);
  }

  getEngagementChartData(): number[] {
    return this.timeSeriesData.map(data => data.engagement);
  }

  getPostsChartData(): number[] {
    return this.timeSeriesData.map(data => data.posts);
  }

  getChartLabels(): string[] {
    return this.timeSeriesData.map(data => {
      const date = new Date(data.date);
      return date.toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' });
    });
  }

  changePeriod(period: string): void {
    this.selectedPeriod = period;
    // Recharger les données pour la nouvelle période
    this.loadStatisticsData();
  }

  filterByPlatform(platform: string): void {
    this.selectedPlatform = platform;
    // Filtrer les données par plateforme
  }

  getMaxFollowers(): number {
    return Math.max(...this.getFollowersChartData());
  }

  getMaxEngagement(): number {
    return Math.max(...this.getEngagementChartData());
  }

  getPlatformIcon(platformName: string): string {
    const platform = this.platforms.find(p => p.platform === platformName);
    return platform ? platform.icon : 'bi-question-circle';
  }

  getPlatformColor(platformName: string): string {
    const platform = this.platforms.find(p => p.platform === platformName);
    return platform ? platform.color : '#6c757d';
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }

  // Interactive methods for posts
  toggleLike(postId: string): void {
    const post = this.topPosts.find(p => p.id === postId);
    if (post) {
      if (post.userLiked) {
        post.likes--;
        post.userLiked = false;
      } else {
        post.likes++;
        post.userLiked = true;
      }
    }
  }

  toggleShare(postId: string): void {
    const post = this.topPosts.find(p => p.id === postId);
    if (post) {
      if (post.userShared) {
        post.shares--;
        post.userShared = false;
      } else {
        post.shares++;
        post.userShared = true;
        // Simuler l'ouverture du partage
        this.showShareOptions(post);
      }
    }
  }

  addComment(postId: string): void {
    const post = this.topPosts.find(p => p.id === postId);
    if (post) {
      const comment = prompt('Ajoutez votre commentaire :');
      if (comment && comment.trim()) {
        post.comments++;
        // Simuler l'ajout du commentaire
        alert('Commentaire ajouté avec succès !');
      }
    }
  }

  showShareOptions(post: TopPost): void {
    // Simuler l'ouverture des options de partage
    const message = `Partager "${post.content}" sur :`;
    alert(`Options de partage:\n${message}\n\n• Copier le lien\n• Partager sur Facebook\n• Partager sur Twitter\n• Envoyer par message`);
  }
}
