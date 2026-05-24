import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgxParticlesModule } from '@tsparticles/angular';
import { loadSlim } from '@tsparticles/slim';
import { Engine } from '@tsparticles/engine';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'app-feature-detail',
  standalone: true,
  imports: [CommonModule, NgxParticlesModule, TranslatePipe],
  templateUrl: './feature-detail.component.html',
  styleUrls: ['./feature-detail.component.css']
})
export class FeatureDetailComponent implements OnInit {
  featureId: string = '';
  
  id = 'tsparticles-feature';
  particlesOptions = {
    background: { color: { value: 'transparent' } },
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
      color: { value: ['#001f3f', '#003366', '#004080', '#0052cc', '#0066ff', '#3385ff', '#66a3ff', '#99c2ff'] },
      links: { color: '#0052cc', distance: 120, enable: true, opacity: 0.4, width: 1.5 },
      move: { enable: true, random: true, speed: 1.5, straight: false, bounce: true },
      number: { density: { enable: true, area: 1200 }, value: 140 },
      opacity: { value: 0.9, animation: { enable: true, speed: 1.2, opacity_min: 0.3, sync: false } },
      shape: { type: 'circle' },
      size: { value: { min: 1, max: 6 }, animation: { enable: true, speed: 2.5, size_min: 0.1, sync: false } },
    },
    detectRetina: true,
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}

  particlesInit = async (engine: Engine): Promise<void> => {
    await loadSlim(engine);
  };

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.featureId = params['id'];
    });
  }

  getFeatureIcon(): string {
    switch(this.featureId) {
      case 'text': return 'bi-pencil-square text-info';
      case 'ai': return 'bi-stars text-warning';
      case 'image': return 'bi-image text-primary';
      default: return 'bi-star text-primary';
    }
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }

  startFeature(): void {
    this.router.navigate(['/create-content'], { queryParams: { type: this.featureId } });
  }
}
