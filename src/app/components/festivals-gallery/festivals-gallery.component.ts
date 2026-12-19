import {
  Component,
  inject,
  input,
  Input,
  signal,
  ChangeDetectionStrategy,
  HostListener,
  computed,
  Signal
} from '@angular/core';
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
  photos = signal<GalleryPhoto[]>(GALLERY_PHOTOS);
  private service = inject(HinduCalendarService);
  visibleFestivalCounts = input<number>(2);
  isFromHomePage = input<boolean>(false);
  showGallery = input<boolean>(false);

  // events = signal<HinduEvent[]>([]);
  //
  //
  // loading = signal(false);
  // error = signal('');
  // private loadedMonth = '';
  // constructor() {
  //   const today = new Date();
  //   this.loadEvents(today.getFullYear(), today.getMonth() + 1);
  // }
  //
  // loadEvents(year: number, month: number) {
  //   const key = `${year}-${month}`;
  //   if (this.loadedMonth === key) {
  //     return;
  //   }
  //   this.loadedMonth = key;
  //   this.loading.set(true);
  //   this.error.set('');
  //
  //   this.service.getEvents(year, month)
  //     .subscribe({
  //       next: response => {
  //         if (!response.success) {
  //           this.error.set('कार्यक्रम उपलब्ध नाहीत.');
  //           this.loading.set(false);
  //           this.loadedMonth = '';
  //           return;
  //         }
  //         this.events.set(response.events);
  //         this.loading.set(false);
  //       },
  //
  //       error: (error) => {
  //         this.error.set(
  //           'दिनदर्शिका लोड करताना त्रुटी आली.'
  //         );
  //         this.loading.set(false);
  //         this.loadedMonth = '';
  //       }
  //     });
  // }
  //
  // getEventDay(event: HinduEvent): string {
  //   const date = new Date(event.date);
  //   return date.getDate().toString();
  // }
  // getEventMonth(event: HinduEvent): string {
  //   const date = new Date(event.date);
  //   return date.toLocaleString(this.lang() === 'mr' ? 'mr-IN' : 'en-US', { month: 'short' });
  // }
  // getEventYear(event: HinduEvent): string {
  //   const date = new Date(event.date);
  //   return date.getFullYear().toString();
  // }
  events = signal<HinduEvent[]>([]);
  loading = signal(false);
  error = signal('');

  currentDate = new Date();
  selectedYear = signal(this.currentDate.getFullYear());
  selectedMonth = signal(this.currentDate.getMonth() + 1);

  private loadedMonth = '';

  monthTitle = computed(() => {
    const date = new Date(
            this.selectedYear(),
            this.selectedMonth() - 1,
            1
    );

    return date.toLocaleString(
            this.lang() === 'mr' ? 'mr-IN' : 'en-US',
            { month: 'long', year: 'numeric' }
    );
  });

  sortedEvents = computed(() => {
    return [...this.events()].sort(
            (a, b) => this.parseEventDate(a.date).getTime() -
                    this.parseEventDate(b.date).getTime()
    );
  });

  constructor() {
    this.loadEvents(
            this.selectedYear(),
            this.selectedMonth()
    );
  }

  loadEvents(year: number, month: number): void {
    const key = `${year}-${month}`;

    if (this.loadedMonth === key) {
      return;
    }

    this.loadedMonth = key;
    this.loading.set(true);
    this.error.set('');
    this.events.set([]);

    this.service.getEvents(year, month).subscribe({
      next: response => {
        if (!response.success) {
          this.error.set('कार्यक्रम उपलब्ध नाहीत.');
          this.loading.set(false);
          this.loadedMonth = '';
          return;
        }

        this.events.set(response.events ?? []);
        this.loading.set(false);
      },

      error: () => {
        this.error.set('कार्यक्रम लोड करताना त्रुटी आली.');
        this.loading.set(false);
        this.loadedMonth = '';
      }
    });
  }

  previousMonth(): void {
    let year = this.selectedYear();
    let month = this.selectedMonth() - 1;

    if (month < 1) {
      month = 12;
      year--;
    }

    this.selectedYear.set(year);
    this.selectedMonth.set(month);
    this.loadEvents(year, month);
  }

  nextMonth(): void {
    let year = this.selectedYear();
    let month = this.selectedMonth() + 1;

    if (month > 12) {
      month = 1;
      year++;
    }

    this.selectedYear.set(year);
    this.selectedMonth.set(month);
    this.loadEvents(year, month);
  }

  goToCurrentMonth(): void {
    const today = new Date();

    this.selectedYear.set(today.getFullYear());
    this.selectedMonth.set(today.getMonth() + 1);

    this.loadEvents(today.getFullYear(), today.getMonth() + 1);
  }

  // YYYY-MM-DD तारीख local date म्हणून वाचण्यासाठी
  private parseEventDate(value: string): Date {
    const parts = value.split('-').map(Number);

    if (parts.length === 3 && parts.every(Number.isFinite)) {
      return new Date(parts[0], parts[1] - 1, parts[2]);
    }

    return new Date(value);
  }

  getEventDay(event: HinduEvent): string {
    return this.parseEventDate(event.date).getDate().toString();
  }

  getEventMonth(event: HinduEvent): string {
    return this.parseEventDate(event.date).toLocaleString(
            this.lang() === 'mr' ? 'mr-IN' : 'en-US',
            { month: 'short' }
    );
  }

  getEventYear(event: HinduEvent): string {
    return this.parseEventDate(event.date).getFullYear().toString();
  }

  getEventTime(event: HinduEvent): string {
    if (event.startTime && event.endTime) {
      return `${event.startTime} ते ${event.endTime}`;
    }

    return event.startTime || '';
  }
}
