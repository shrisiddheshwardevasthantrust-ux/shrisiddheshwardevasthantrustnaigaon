import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { QuickActionsComponent } from '../../components/quick-actions/quick-actions.component';
import { AboutSectionComponent } from '../../components/about-section/about-section.component';
import { TempleFeaturesComponent } from '../../components/temple-features/temple-features.component';
import { FestivalsGalleryComponent } from '../../components/festivals-gallery/festivals-gallery.component';
import { TrustManagementComponent } from '../../components/trust-management/trust-management.component';

@Component({
  selector: 'app-home',
  imports: [
    HeroComponent,
    QuickActionsComponent,
    AboutSectionComponent,
    TempleFeaturesComponent,
    FestivalsGalleryComponent,
    TrustManagementComponent
  ],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.component.scss'
})
export class HomeComponent {
currentLang = signal<'en' | 'mr'>('mr');

}
