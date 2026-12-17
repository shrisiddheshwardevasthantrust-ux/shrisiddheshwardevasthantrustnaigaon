import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';

import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Input() lang: 'en' | 'mr' = 'mr';
  @Output() langChange = new EventEmitter<'en' | 'mr'>();

  setLanguage(selected: 'en' | 'mr'): void {
    this.langChange.emit(selected);
  }
}
