import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {} from '@angular/router';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'app-documentation',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './documentation.component.html',
  styleUrl: './documentation.component.css'
})
export class DocumentationComponent {
  constructor() {}
}
