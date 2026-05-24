import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SocialService } from '../services/social.service';

@Component({
  selector: 'app-facebook',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './facebook.html',
  styleUrl: './facebook.css',
})
export class Facebook {
  isConnecting = false;

  constructor(private router: Router, private socialService: SocialService) {}

  goHome() {
    this.router.navigate(['/']);
  }

  connectFacebook() {
    this.isConnecting = true;
    this.socialService.connectPlatform('facebook');
  }
}
