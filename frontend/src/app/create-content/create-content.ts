import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostService, GeneratedPost, GenerationOptions } from '../services/post.service';
import { SocialService } from '../services/social.service';
import { NgxParticlesModule } from '@tsparticles/angular';
import { loadSlim } from '@tsparticles/slim';
import { Engine } from '@tsparticles/engine';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'app-create-content',
  standalone: true,
  imports: [CommonModule, FormsModule, NgxParticlesModule, TranslatePipe],
  templateUrl: './create-content.html',
  styleUrls: ['./create-content.css']
})
export class CreateContent implements OnInit {
  id = 'tsparticles-create';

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

  selectedTopic = '';
  isGenerating = false;
  isSaving = false;
  generatedPost: GeneratedPost | null = null;
  selectedPlatform = 'youtube';
  selectedContentType = 'text';
  isPublishing = false;
  connectedAccounts: any = {};

  contentTypes = [
    { id: 'text', name: 'Texte', icon: 'bi-text-paragraph' },
    { id: 'image', name: 'Image', icon: 'bi-image' },
    { id: 'hashtags', name: 'Hashtags', icon: 'bi-hash' },
    { id: 'video', name: 'Vidéo', icon: 'bi-camera-video' }
  ];

  platforms = [
    { id: 'youtube', name: 'YouTube', icon: 'bi-youtube' },
    { id: 'twitter', name: 'Twitter', icon: 'bi-twitter-x' },
    { id: 'instagram', name: 'Instagram', icon: 'bi-instagram' },
    { id: 'facebook', name: 'Facebook', icon: 'bi-facebook' }
  ];



  constructor(
    private router: Router,
    private postService: PostService,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute,
    private socialService: SocialService
  ) { }

  ngOnInit() {
    this.loadConnectedAccounts();
    this.route.queryParams.subscribe(params => {
      const type = params['type'];
      const topic = params['topic'];

      if (type === 'image') {
        this.selectedContentType = 'image';
      } else if (type === 'video') {
        this.selectedContentType = 'video';
      } else if (type === 'hashtags') {
        this.selectedContentType = 'hashtags';
      } else {
        this.selectedContentType = 'text';
      }

      if (topic) {
        this.selectedTopic = topic;
        // Laisser le temps à l'UI de s'initialiser avant de lancer la génération
        setTimeout(() => {
          this.generateAIContent();
        }, 500);
      }
    });
  }

  loadConnectedAccounts(): void {
    this.socialService.getConnectedAccounts().subscribe(accounts => {
      this.connectedAccounts = accounts;
      this.cdr.detectChanges();
    });
  }

  publishPost(): void {
    if (!this.generatedPost || !this.selectedPlatform) return;

    if (!this.connectedAccounts[this.selectedPlatform.toLowerCase()]) {
      alert(`Veuillez d'abord connecter votre compte ${this.selectedPlatform} depuis le tableau de bord.`);
      return;
    }

    this.isPublishing = true;
    this.cdr.detectChanges();

    const content = (this.generatedPost.content || "") + "\n\n" + (this.generatedPost.hashtags?.join(' ') || "");
    
    this.socialService.publishPost(
      this.selectedPlatform, 
      content, 
      this.generatedPost.imageUrl, 
      this.generatedPost.videoUrl,
      this.selectedTopic
    ).subscribe({
      next: () => {
        this.isPublishing = false;
        alert(`Votre publication a été envoyée avec succès sur ${this.selectedPlatform} !`);
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.isPublishing = false;
        console.error(err);
        alert("Erreur lors de la publication. Vérifiez vos jetons d'accès.");
        this.cdr.detectChanges();
      }
    });
  }

  generateAIContent(): void {
    if (!this.selectedTopic.trim()) return;

    this.isGenerating = true;
    this.generatedPost = null;
    this.cdr.detectChanges();

    const savedPrefs = localStorage.getItem('userPreferences');
    const userPrefs = savedPrefs ? JSON.parse(savedPrefs) : null;
    const userDomain = userPrefs?.domain || 'General';

    const generationOptions: GenerationOptions = {
      text: this.selectedContentType === 'text',
      image: this.selectedContentType === 'image',
      hashtags: this.selectedContentType === 'hashtags',
      video: this.selectedContentType === 'video'
    };

    this.postService.generatePost(this.selectedTopic, userDomain, generationOptions)
      .subscribe({
        next: (post) => {
          this.generatedPost = post;
          this.isGenerating = false;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error(err);
          this.isGenerating = false;
          alert("Erreur lors de la génération. Veuillez réessayer.");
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
      alert('Contenu copié !');
    }
  }

  savePost(): void {
    if (!this.generatedPost || !this.selectedTopic) return;
    
    this.isSaving = true;
    this.postService.savePost(this.selectedTopic, this.generatedPost).subscribe({
      next: () => {
        this.isSaving = false;
        alert("Publication enregistrée avec succès dans la base de données !");
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.isSaving = false;
        alert("Erreur lors de l'enregistrement de la publication.");
        this.cdr.detectChanges();
      }
    });
  }

  onImageLoad(): void {
    console.log('Image chargée avec succès');
  }

  onImageError(): void {
    console.error('Erreur lors du chargement de l\'image');
  }

  onVideoLoad(): void {
    console.log('Vidéo chargée avec succès');
  }

  onVideoError(): void {
    console.error('Erreur lors du chargement de la vidéo');
  }

  downloadImage(imageUrl?: string): void {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `generated-image-${Date.now()}.jpg`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  downloadVideo(videoUrl?: string): void {
    if (!videoUrl) return;
    const link = document.createElement('a');
    link.href = videoUrl;
    link.download = `generated-video-${Date.now()}.mp4`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
