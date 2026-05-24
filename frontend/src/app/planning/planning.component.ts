import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NgxParticlesModule } from '@tsparticles/angular';
import { loadSlim } from '@tsparticles/slim';
import { Engine } from '@tsparticles/engine';

export interface ScheduledPost {
  id: string;
  date: Date;
  time: string;
  platform: string;
  topic: string;
  content: string;
  status: 'scheduled' | 'published' | 'posted' | 'draft';
}

@Component({
  selector: 'app-planning',
  standalone: true,
  imports: [CommonModule, FormsModule, NgxParticlesModule],
  templateUrl: './planning.component.html',
  styleUrls: ['./planning.component.css']
})
export class PlanningComponent implements OnInit {
  id = 'tsparticles-planning';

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

  currentMonth: Date = new Date();
  selectedDate: Date | null = null;
  scheduledPosts: ScheduledPost[] = [];
  showPostModal = false;
  editingPost: ScheduledPost | null = null;

  newPost = {
    date: '',
    time: '',
    platform: 'youtube',
    topic: '',
    content: ''
  };

  platforms = [
    { id: 'youtube', name: 'YouTube', icon: 'bi-youtube', color: '#FF0000' },
    { id: 'twitter', name: 'Twitter', icon: 'bi-twitter-x', color: '#000000' },
    { id: 'instagram', name: 'Instagram', icon: 'bi-instagram', color: '#E4405F' },
    { id: 'facebook', name: 'Facebook', icon: 'bi-facebook', color: '#1877F2' }
  ];

  constructor(private router: Router, private http: HttpClient) { }

  ngOnInit(): void {
    this.loadScheduledPosts();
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

  loadScheduledPosts(): void {
    const userId = this.getUserId();
    this.http.get<any[]>(`http://localhost:5258/api/planning?userId=${userId}`).subscribe({
      next: (posts) => {
        this.scheduledPosts = posts.map(p => {
          const dateObj = new Date(p.date);
          return {
            ...p,
            date: dateObj,
            time: dateObj.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
          };
        });
      },
      error: (err) => {
        console.error('Error loading posts:', err);
        this.scheduledPosts = [];
      }
    });
  }

  saveScheduledPosts(): void {
    // Remplacé par les appels HTTP individuels
  }

  getDaysInMonth(): Date[] {
    const year = this.currentMonth.getFullYear();
    const month = this.currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days: Date[] = [];

    // Ajouter les jours du mois précédent pour commencer le lundi
    const startPadding = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;
    for (let i = startPadding - 1; i >= 0; i--) {
      days.push(new Date(year, month, -i));
    }

    // Ajouter tous les jours du mois
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }

    // Ajouter les jours du mois suivant pour compléter la grille
    const endPadding = 42 - days.length;
    for (let i = 1; i <= endPadding; i++) {
      days.push(new Date(year, month + 1, i));
    }

    return days;
  }

  isToday(date: Date): boolean {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  }

  isCurrentMonth(date: Date): boolean {
    return date.getMonth() === this.currentMonth.getMonth();
  }

  getPostsForDate(date: Date): ScheduledPost[] {
    return this.scheduledPosts.filter(post =>
      post.date.toDateString() === date.toDateString()
    );
  }

  selectDate(date: Date): void {
    this.selectedDate = date;
    this.newPost.date = this.formatDateForInput(date);
  }

  previousMonth(): void {
    this.currentMonth = new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth() - 1);
  }

  nextMonth(): void {
    this.currentMonth = new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth() + 1);
  }

  formatDateForInput(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  openPostModal(post?: ScheduledPost): void {
    if (post) {
      this.editingPost = post;
      this.newPost = {
        date: this.formatDateForInput(post.date),
        time: post.time,
        platform: post.platform,
        topic: post.topic,
        content: post.content
      };
    } else {
      this.editingPost = null;
      this.newPost = {
        date: this.selectedDate ? this.formatDateForInput(this.selectedDate) : '',
        time: '',
        platform: 'youtube',
        topic: '',
        content: ''
      };
    }
    this.showPostModal = true;
  }

  closePostModal(): void {
    this.showPostModal = false;
    this.editingPost = null;
  }

  savePost(): void {
    if (!this.newPost.date || !this.newPost.time || !this.newPost.topic) {
      return;
    }

    const [year, month, day] = this.newPost.date.split('-');
    const [hours, minutes] = this.newPost.time.split(':');
    const scheduledDate = new Date(parseInt(year), parseInt(month)-1, parseInt(day), parseInt(hours), parseInt(minutes));

    const postData = {
      topic: this.newPost.topic,
      content: this.newPost.content,
      platform: this.newPost.platform,
      scheduledDate: scheduledDate.toISOString(),
      userId: this.getUserId()
    };

    if (this.editingPost && this.editingPost.id && !this.editingPost.id.startsWith('Date')) {
      this.http.delete(`http://localhost:5258/api/planning/${this.editingPost.id}`).subscribe(() => {
        this.http.post('http://localhost:5258/api/planning', postData).subscribe(() => {
          this.loadScheduledPosts();
          this.closePostModal();
        });
      });
    } else {
      this.http.post('http://localhost:5258/api/planning', postData).subscribe(() => {
        this.loadScheduledPosts();
        this.closePostModal();
      });
    }
  }

  deletePost(postId: string): void {
    this.http.delete(`http://localhost:5258/api/planning/${postId}`).subscribe(() => {
      this.loadScheduledPosts();
    });
  }

  markAsPosted(postId: string): void {
    this.http.post(`http://localhost:5258/api/planning/${postId}/publish`, {}).subscribe(() => {
      this.loadScheduledPosts();
    });
  }

  getPlatformInfo(platformId: string) {
    return this.platforms.find(p => p.id === platformId);
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
