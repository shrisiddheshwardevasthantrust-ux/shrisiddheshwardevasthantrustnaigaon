import { Component, Input } from '@angular/core';
import { GalleryPhoto, TRUSTEES } from '../../data/temple-data';

@Component({
  selector: 'app-trust-management',
  imports: [],
  templateUrl: './trust-management.component.html',
  styleUrl: './trust-management.component.scss'
})
export class TrustManagementComponent {
@Input() lang: 'en' | 'mr' = 'mr';
trustees: GalleryPhoto[] = TRUSTEES;
}
