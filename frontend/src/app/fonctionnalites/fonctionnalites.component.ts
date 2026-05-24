import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-fonctionnalites',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fonctionnalites.component.html',
  styleUrl: './fonctionnalites.component.css'
})
export class FonctionnalitesComponent {
  constructor(private router: Router) {}
  features = [
    {
      icon: 'bi-robot',
      title: 'Génération de contenu IA',
      description: 'Créez automatiquement des posts, articles et descriptions avec notre intelligence artificielle avancée.',
      color: 'primary'
    },
    {
      icon: 'bi-calendar-check',
      title: 'Planification intelligente',
      description: 'Programmez vos publications aux moments optimaux pour maximiser votre engagement.',
      color: 'success'
    },
    {
      icon: 'bi-graph-up-arrow',
      title: 'Analytics détaillés',
      description: 'Suivez vos performances avec des rapports complets et des insights personnalisés.',
      color: 'info'
    },
    {
      icon: 'bi-people',
      title: 'Gestion multi-comptes',
      description: 'Gérez plusieurs comptes sur différentes plateformes depuis une seule interface.',
      color: 'warning'
    },
    {
      icon: 'bi-image',
      title: 'Création visuelle',
      description: 'Générez des images et des visuels attractifs adaptés à chaque plateforme.',
      color: 'danger'
    },
    {
      icon: 'bi-chat-dots',
      title: 'Engagement automatisé',
      description: 'Répondez automatiquement aux commentaires et messages pour maintenir l\'interaction.',
      color: 'secondary'
    }
  ];

  navigateToLogin() {
    this.router.navigate(['/login']);
  }



  learnMore(feature: string) {
    // Mapper les noms de fonctionnalités vers les routes correspondantes
    const featureRoutes: { [key: string]: string } = {
      'Génération de contenu IA': '/fonctionnalites/generation-contenu-ia',
      'Planification intelligente': '/fonctionnalites/planification-intelligente',
      'Analytics détaillés': '/fonctionnalites/analytics-detailles',
      'Gestion multi-plateformes': '/fonctionnalites/gestion-multi-plateformes',
      'Collaboration d\'équipe': '/fonctionnalites/collaboration-equipe',
      'Rapports personnalisés': '/fonctionnalites/rapports-personnalises',
      'Engagement automatisé': '/fonctionnalites/engagement-automatise',
      'Création visuelle': '/fonctionnalites/creation-visuelle',
      'Gestion multi-comptes': '/fonctionnalites/gestion-multi-comptes'
    };

    const route = featureRoutes[feature];
    if (route) {
      this.router.navigate([route]);
    } else {
      console.log(`Fonctionnalité non trouvée: ${feature}`);
    }
  }
}
