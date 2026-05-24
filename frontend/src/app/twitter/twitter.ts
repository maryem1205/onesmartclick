import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SocialService } from '../services/social.service';

@Component({
  selector: 'app-twitter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './twitter.html',
  styleUrl: './twitter.css',
})
export class Twitter {
  isConnecting = false;

  constructor(private router: Router, private socialService: SocialService) {}

  goHome() {
    this.router.navigate(['/']);
  }

  connectTwitter() {
    this.isConnecting = true;
    this.socialService.connectPlatform('twitter');
  }
}
