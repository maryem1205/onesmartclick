import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SocialService } from '../services/social.service';

@Component({
  selector: 'app-youtube',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './youtube.html',
  styleUrl: './youtube.css',
})
export class Youtube {
  isConnecting = false;

  constructor(private router: Router, private socialService: SocialService) {}

  goHome() {
    this.router.navigate(['/']);
  }

  connectYoutube() {
    this.isConnecting = true;
    this.socialService.connectPlatform('youtube');
  }
}
