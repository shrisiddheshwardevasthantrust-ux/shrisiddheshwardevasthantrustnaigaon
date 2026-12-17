import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { HinduEvent } from '../../data/event.model';
import { HinduCalendarService } from '../../data/services/hindu-calendar.service';
import {
  FullCalendarModule,
  CalendarOptions
} from '@fullcalendar/angular';

import dayGridPlugin from '@fullcalendar/angular/daygrid';
import interactionPlugin from '@fullcalendar/angular/interaction';
import { FestivalsGalleryComponent } from '../../components/festivals-gallery/festivals-gallery.component';
@Component({
  selector: 'app-events',
  imports: [FullCalendarModule, FestivalsGalleryComponent],
  templateUrl: './events.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './events.component.scss'
})
export class EventsComponent {

}
