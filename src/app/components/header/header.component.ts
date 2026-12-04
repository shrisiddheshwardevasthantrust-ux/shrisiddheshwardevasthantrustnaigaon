import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Input() lang: 'en' | 'mr' = 'en';
  @Output() langChange = new EventEmitter<'en' | 'mr'>();

  setLanguage(selected: 'en' | 'mr'): void {
    this.langChange.emit(selected);
  }
}
