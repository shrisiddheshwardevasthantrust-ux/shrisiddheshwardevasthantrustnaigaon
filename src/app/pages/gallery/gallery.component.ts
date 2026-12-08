import { Component } from '@angular/core';
import { GALLERY_PHOTOS, GalleryPhoto } from '../../data/temple-data';

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent {
photos: GalleryPhoto[] = GALLERY_PHOTOS;  
}
