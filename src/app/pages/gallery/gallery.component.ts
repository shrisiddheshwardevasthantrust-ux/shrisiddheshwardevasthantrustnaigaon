import {Component, ChangeDetectionStrategy, signal, Signal, computed, HostListener} from '@angular/core';
import { GALLERY_PHOTOS, GalleryPhoto } from '../../data/temple-data';

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent {
photos = signal<GalleryPhoto[]>(GALLERY_PHOTOS);
  readonly categories = [
    'All',
    'Temple',
    'Festivals',
    'Events',
    'Pooja',
  ];
  readonly selectedCategory = signal('All');

  readonly selectedImage = signal<GalleryPhoto | null>(null);
  readonly filteredImages: Signal<GalleryPhoto[]> = computed(() => {
    const category = this.selectedCategory();

    return category === 'All'
            ? this.photos()
            : this.photos().filter(
                    image => image.category === category
            );
  });

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
    this.closeImage();
  }

  openImage(image: GalleryPhoto): void {
    this.selectedImage.set(image);
  }

  closeImage(): void {
    this.selectedImage.set(null);
  }

  nextImage(): void {
    const selected = this.selectedImage();
    const images = this.filteredImages();

    if (!selected || images.length === 0) return;

    const index = images.findIndex(
            image => image.id === selected.id
    );

    this.selectedImage.set(
            images[(index + 1) % images.length]
    );
  }

  previousImage(): void {
    const selected = this.selectedImage();
    const images = this.filteredImages();

    if (!selected || images.length === 0) return;

    const index = images.findIndex(
            image => image.id === selected.id
    );

    this.selectedImage.set(
            images[(index - 1 + images.length) % images.length]
    );
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeImage();
  }

  @HostListener('document:keydown.arrowright')
  onArrowRight(): void {
    if (this.selectedImage()) {
      this.nextImage();
    }
  }

  @HostListener('document:keydown.arrowleft')
  onArrowLeft(): void {
    if (this.selectedImage()) {
      this.previousImage();
    }
  }
}
