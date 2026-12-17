import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { HinduEvent } from '../../data/event.model';
import { HinduCalendarService } from '../../data/services/hindu-calendar.service';
import {
  FullCalendarModule,
  CalendarOptions
} from '@fullcalendar/angular';

import dayGridPlugin from '@fullcalendar/angular/daygrid';
import interactionPlugin from '@fullcalendar/angular/interaction';
@Component({
  selector: 'app-event-calendar',
  imports: [
    FullCalendarModule
  ],
  templateUrl: './event-calendar.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './event-calendar.component.scss'

})
export class EventCalendarComponent {
private service = inject(HinduCalendarService);

  events = signal<HinduEvent[]>([]);
  selectedEvent = signal<HinduEvent | null>(null);

  loading = signal(false);
  error = signal('');

  calendarOptions: CalendarOptions = {
    plugins: [
      dayGridPlugin,
      interactionPlugin
    ],

    initialView: 'dayGridMonth',
    timeZone: 'Asia/Kolkata',
    height: 'auto',
    fixedWeekCount: false,
    dayMaxEvents: 3,

    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth'
    },

    // buttonText: {
    //   today: 'आज',
    //   month: 'महिना'
    // },

    events: [],

    datesSet: (info) => {
      const date = info.view.currentStart;

      this.loadEvents(
        date.getFullYear(),
        date.getMonth() + 1
      );
    },

    eventClick: (info) => {
      const event = info.event.extendedProps['event'] as HinduEvent;
      this.selectedEvent.set(event);
    },

    displayEventTime: false
  };

  private loadedMonth = '';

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

          this.calendarOptions = {
            ...this.calendarOptions,

            events: response.events.map(event => ({
              id: event.id,
              title: event.title,
              start: event.date,
              allDay: true,

              backgroundColor:
                this.getColor(event.category),

              borderColor:
                this.getColor(event.category),

              extendedProps: {
                event
              }
            }))
          };

          this.loading.set(false);
        },

        error: () => {
          this.error.set(
            'दिनदर्शिका लोड करताना त्रुटी आली.'
          );

          this.loading.set(false);
          this.loadedMonth = '';
        }
      });
  }

  private getColor(category: string): string {

    const colors: Record<string, string> = {
      festival: '#c2410c',
      vrat: '#7c3aed',
      temple: '#15803d'
    };

    return colors[category] || '#64748b';
  }
}
