import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { NgxParticlesModule } from '@tsparticles/angular';
import { loadSlim } from '@tsparticles/slim';
import { Engine } from '@tsparticles/engine';
import { TranslatePipe } from '../pipes/translate.pipe';
import { AuthService } from '../services/auth.service';

export interface UserPreferences {
  domain: string;
  targetAge: string;
  objectives: string[];
}

@Component({
  selector: 'app-onboarding',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgxParticlesModule, TranslatePipe],
  templateUrl: './onboarding.component.html',
  styleUrls: ['./onboarding.component.css']
})
export class OnboardingComponent {
  currentStep = 1;
  totalSteps = 3;

  onboardingForm!: FormGroup;

  id = 'tsparticles-onboarding';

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
        color: '#ffffff',
        distance: 120,
        enable: true,
        opacity: 0.2,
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
        value: 120,
      },
      opacity: {
        value: 0.7,
        animation: { enable: true, speed: 1.2, opacity_min: 0.2, sync: false },
      },
      shape: { type: 'circle' },
      size: {
        value: { min: 1, max: 4 },
        animation: { enable: true, speed: 2, size_min: 0.1, sync: false },
      },
    },
    detectRetina: true,
  };

  particlesInit = async (engine: Engine): Promise<void> => {
    await loadSlim(engine);
  };

  domains = [
    { id: 'it', name: 'IT', icon: 'bi-cpu', color: '#007bff' },
    { id: 'cuisine', name: 'Cuisine', icon: 'bi-egg-fried', color: '#ff6b6b' },
    { id: 'sport', name: 'Sport', icon: 'bi-trophy', color: '#28a745' },
    { id: 'mode', name: 'Mode', icon: 'bi-bag', color: '#e83e8c' },
    { id: 'education', name: 'Éducation', icon: 'bi-book', color: '#17a2b8' },
    { id: 'marketing', name: 'Marketing', icon: 'bi-megaphone', color: '#ffc107' },
    { id: 'autre', name: 'Autre', icon: 'bi-three-dots', color: '#6c757d' }
  ];

  ageRanges = [
    { id: '13-18', label: '13–18' },
    { id: '18-25', label: '18–25' },
    { id: '25-35', label: '25–35' },
    { id: '35-50', label: '35–50' },
    { id: '50+', label: '50+' }
  ];

  objectives = [
    { id: 'visibility', label: 'Augmenter la visibilité', icon: 'bi-eye' },
    { id: 'subscribers', label: 'Gagner des abonnés', icon: 'bi-person-plus' },
    { id: 'product', label: 'Promouvoir un produit', icon: 'bi-box' },
    { id: 'brand', label: 'Créer une image de marque', icon: 'bi-briefcase' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.onboardingForm = this.fb.group({
      domain: [''],
      targetAge: [''],
      objectives: [[]]
    });
  }

  selectDomain(domainId: string): void {
    this.onboardingForm.patchValue({ domain: domainId });
  }

  selectAge(ageId: string): void {
    this.onboardingForm.patchValue({ targetAge: ageId });
  }

  toggleObjective(objectiveId: string): void {
    const currentObjectives = this.onboardingForm.get('objectives')?.value || [];
    const index = currentObjectives.indexOf(objectiveId);

    if (index > -1) {
      currentObjectives.splice(index, 1);
    } else {
      currentObjectives.push(objectiveId);
    }

    this.onboardingForm.patchValue({ objectives: currentObjectives });
  }

  nextStep(): void {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
    }
  }

  previousStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  isStepValid(): boolean {
    switch (this.currentStep) {
      case 1:
        return !!this.onboardingForm.get('domain')?.value;
      case 2:
        return !!this.onboardingForm.get('targetAge')?.value;
      case 3:
        return (this.onboardingForm.get('objectives')?.value || []).length > 0;
      default:
        return false;
    }
  }

  completeOnboarding(): void {
    const preferences: UserPreferences = this.onboardingForm.value;

    // Préparer les données pour le backend avec le bon casing (facultatif mais plus propre)
    const onboardingRequest = {
      domain: preferences.domain,
      targetAge: preferences.targetAge,
      objectives: preferences.objectives
    };

    // Sauvegarder les préférences sur le serveur
    this.authService.saveOnboarding(onboardingRequest).subscribe({
      next: (response) => {
        console.log('Onboarding saved to database:', response);
        // Rediriger vers le dashboard
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error('Error saving onboarding:', err);
        // Fallback local en cas d'erreur serveur
        localStorage.setItem('userPreferences', JSON.stringify(preferences));
        
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        currentUser.onboardingCompleted = true;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        this.router.navigate(['/dashboard']);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/login']);
  }

  getProgress(): number {
    return (this.currentStep / this.totalSteps) * 100;
  }
}
