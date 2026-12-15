import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { BottomGridFooterComponent } from './components/bottom-grid-footer/bottom-grid-footer.component';
import {RouterOutlet} from '@angular/router';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    BottomGridFooterComponent,
    RouterOutlet
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  currentLang = signal<'en' | 'mr'>('en');

  onLanguageChange(lang: 'en' | 'mr'): void {
    this.currentLang.set(lang);
  }
}
