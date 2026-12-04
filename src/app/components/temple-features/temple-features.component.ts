import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-temple-features',
  standalone: true,
  imports: [CommonModule, RouterLink
  ],
  templateUrl: './temple-features.component.html',
  styleUrl: './temple-features.component.scss'
})
export class TempleFeaturesComponent {
  @Input() lang: 'en' | 'mr' = 'en';
}
