import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-temple-features',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './temple-features.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './temple-features.component.scss'
})
export class TempleFeaturesComponent {
  @Input() lang: 'en' | 'mr' = 'mr';
}
