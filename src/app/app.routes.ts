import { Routes } from '@angular/router';
import {HomeComponent} from './pages/home/home.component';
import { TempleHistoryComponent } from './pages/temple-history/temple-history.component';
import { AboutUsComponent } from './pages/about-us/about-us.component';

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
  }
];
