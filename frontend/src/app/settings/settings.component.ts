import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet],
  template: `
    <div class="settings-container">
      <h2>Paramètres</h2>
      <nav>
        <ul>
          <li><a routerLink="/settings/profile">Profil</a></li>
          <li><a routerLink="/settings/preferences">Préférences</a></li>
        </ul>
      </nav>
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .settings-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
    
    nav ul {
      list-style: none;
      padding: 0;
      margin-bottom: 30px;
    }
    
    nav li {
      margin-bottom: 10px;
    }
    
    nav a {
      text-decoration: none;
      color: #007bff;
      padding: 8px 12px;
      border-radius: 4px;
      display: block;
    }
    
    nav a:hover {
      background-color: #f8f9fa;
    }
  `]
})
export class SettingsComponent {}
