import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FESTIVALS_DATA, GALLERY_PHOTOS, EventItem, GalleryPhoto } from '../../data/temple-data';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-festivals-gallery',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './festivals-gallery.component.html',
  styleUrl: './festivals-gallery.component.scss'
})
export class FestivalsGalleryComponent {
  @Input() lang: 'en' | 'mr' = 'mr';
  festivals: EventItem[] = FESTIVALS_DATA;
  photos: GalleryPhoto[] = GALLERY_PHOTOS;
}
