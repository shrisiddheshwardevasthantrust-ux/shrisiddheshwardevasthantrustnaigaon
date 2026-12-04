import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { QuickActionsComponent } from './components/quick-actions/quick-actions.component';
import { AboutSectionComponent } from './components/about-section/about-section.component';
import { TempleFeaturesComponent } from './components/temple-features/temple-features.component';
import { FestivalsGalleryComponent } from './components/festivals-gallery/festivals-gallery.component';
import { BottomGridFooterComponent } from './components/bottom-grid-footer/bottom-grid-footer.component';
import {RouterOutlet} from '@angular/router';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    HeroComponent,
    QuickActionsComponent,
    AboutSectionComponent,
    TempleFeaturesComponent,
    FestivalsGalleryComponent,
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
