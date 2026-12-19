import { Routes } from '@angular/router';
import {HomeComponent} from './pages/home/home.component';
import { TempleHistoryComponent } from './pages/temple-history/temple-history.component';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { GalleryComponent } from './pages/gallery/gallery.component';
import { EventsComponent } from './pages/events/events.component';
import { DonationsComponent } from './pages/donations/donations.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'temple-history',
    component: TempleHistoryComponent
  },
  {
    path: 'about-us',
    component: AboutUsComponent
  },
  {
    path: 'gallery',
    component: GalleryComponent
  },
  {
    path: 'events',
    component: EventsComponent
  },
  {
    path: 'donations',
    component: DonationsComponent
  },
  {
    path: 'contact',
    loadComponent: () =>
            import('./pages/contact-us/contact-us.component')
                    .then(m => m.ContactUsComponent)
  }
  
];
