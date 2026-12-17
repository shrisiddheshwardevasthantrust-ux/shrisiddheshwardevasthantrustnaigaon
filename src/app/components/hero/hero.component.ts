import { Component, Input, ChangeDetectionStrategy } from '@angular/core';


@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  @Input() lang: 'en' | 'mr' = 'mr';
}
