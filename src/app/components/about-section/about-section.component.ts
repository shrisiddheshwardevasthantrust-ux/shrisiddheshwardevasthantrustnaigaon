import { Component, Input } from '@angular/core';

import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './about-section.component.html',
  styleUrl: './about-section.component.scss'
})
export class AboutSectionComponent {
  @Input() lang: 'en' | 'mr' = 'mr';
}
