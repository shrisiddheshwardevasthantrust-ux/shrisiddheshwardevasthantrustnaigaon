import { Component, inject, input, Input, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FESTIVALS_DATA, GALLERY_PHOTOS, EventItem, GalleryPhoto } from '../../data/temple-data';
import { RouterLink } from '@angular/router';
import { HinduEvent } from '../../data/event.model';
import { HinduCalendarService } from '../../data/services/hindu-calendar.service';

@Component({
  selector: 'app-festivals-gallery',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './festivals-gallery.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './festivals-gallery.component.scss'
})
export class FestivalsGalleryComponent {
  lang = input<'en' | 'mr'>('mr');
  photos: GalleryPhoto[] = GALLERY_PHOTOS;
  private service = inject(HinduCalendarService);
  visibleFestivalCounts = input<number>(2);
  isFromHomePage = input<boolean>(false);
  showGallery = input<boolean>(false);

  events = signal<HinduEvent[]>([]);
  selectedEvent = signal<HinduEvent | null>(null);

  loading = signal(false);
  error = signal('');
  private loadedMonth = '';
  constructor() {
    const today = new Date();
    this.loadEvents(today.getFullYear(), today.getMonth() + 1);
  }

  loadEvents(year: number, month: number) {
    const key = `${year}-${month}`;
    if (this.loadedMonth === key) {
      return;
    }
    this.loadedMonth = key;
    this.loading.set(true);
    this.error.set('');

    this.service.getEvents(year, month)
      .subscribe({
        next: response => {
          if (!response.success) {
            this.error.set('कार्यक्रम उपलब्ध नाहीत.');
            this.loading.set(false);
            this.loadedMonth = '';
            return;
          }
          this.events.set(response.events);
          this.loading.set(false);
        },

        error: (error) => {
          this.error.set(
            'दिनदर्शिका लोड करताना त्रुटी आली.'
          );
          this.loading.set(false);
          this.loadedMonth = '';
        }
      });
  }

  getEventDay(event: HinduEvent): string {
    const date = new Date(event.date);
    return date.getDate().toString();
  }
  getEventMonth(event: HinduEvent): string {
    const date = new Date(event.date);
    return date.toLocaleString(this.lang() === 'mr' ? 'mr-IN' : 'en-US', { month: 'short' });
  }
  getEventYear(event: HinduEvent): string {
    const date = new Date(event.date);
    return date.getFullYear().toString();
  }
}
