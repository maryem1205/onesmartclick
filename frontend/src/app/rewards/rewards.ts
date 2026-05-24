import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgxParticlesModule } from '@tsparticles/angular';
import { loadSlim } from '@tsparticles/slim';
import { Engine } from '@tsparticles/engine';

import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-rewards',
  standalone: true,
  imports: [CommonModule, NgxParticlesModule, HttpClientModule],
  templateUrl: './rewards.html',
  styleUrls: ['./rewards.css']
})
export class Rewards implements OnInit {
  id = 'tsparticles-rewards';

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

  userStats: any = {
    xp: 0,
    level: 1,
    xpNextLevel: 500,
    progress: 0,
    badge: 'Débutant',
    postsCount: 0
  };

  constructor(private router: Router, private http: HttpClient, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.loadUserStats();
  }

  loadUserStats(): void {
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
      const user = JSON.parse(userStr);
      const userId = user.id || user.Id || 1;
      this.http.get(`http://localhost:5258/api/gamification/stats/${userId}`).subscribe({
        next: (stats) => {
          this.userStats = stats;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error loading gamification stats:', err);
          // Fallback data for demo
          this.userStats = {
            xp: 150,
            level: 1,
            xpNextLevel: 500,
            progress: 30,
            badge: 'Débutant (Démo)',
            postsCount: 0
          };
          this.cdr.detectChanges();
        }
      });
    }
  }

  awardDebugXP(): void {
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
      const user = JSON.parse(userStr);
      const userId = user.id || user.Id || 1;
      this.http.post(`http://localhost:5258/api/gamification/award-xp-debug/${userId}`, {}).subscribe({
        next: () => this.loadUserStats(),
        error: (err) => console.error('Debug XP failed:', err)
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
