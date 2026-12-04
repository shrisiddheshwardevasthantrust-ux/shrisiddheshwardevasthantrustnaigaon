import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FESTIVALS_DATA, GALLERY_PHOTOS, EventItem, GalleryPhoto } from '../../data/temple-data';

@Component({
  selector: 'app-festivals-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './festivals-gallery.component.html',
  styleUrl: './festivals-gallery.component.scss'
})
export class FestivalsGalleryComponent {
  @Input() lang: 'en' | 'mr' = 'en';
  festivals: EventItem[] = FESTIVALS_DATA;
  photos: GalleryPhoto[] = GALLERY_PHOTOS;
}
