import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SocialService } from '../services/social.service';

@Component({
  selector: 'app-instagram',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './instagram.html',
  styleUrl: './instagram.css',
})
export class Instagram {
  isConnecting = false;

  constructor(private router: Router, private socialService: SocialService) {}

  goHome() {
    this.router.navigate(['/']);
  }

  connectInstagram() {
    this.isConnecting = true;
    this.socialService.connectPlatform('instagram');
  }
}
