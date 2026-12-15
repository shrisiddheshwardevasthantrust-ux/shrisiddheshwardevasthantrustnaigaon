
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import Papa from 'papaparse';

import { CalendarResponse, HinduEvent } from '../event.model';

@Injectable({
  providedIn: 'root'
})
export class HinduCalendarService {

  private http = inject(HttpClient);

  // Paste the published CSV URL here
  private readonly csvUrl =
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vTx5CaNoaHrLDmBQrDhEI_X-l3TdBZZZfWWaAPRwYpAWGt1h-6mb4MN75ECmuNVy8CvfB72p6Ztv3dt/pub?gid=112419524&single=true&output=csv';

  getEvents(
    year: number,
    month: number
  ): Observable<CalendarResponse> {

    return this.http.get(this.csvUrl, {
      responseType: 'text'
    }).pipe(
      map(csv => {

        const result = Papa.parse<Record<string, string>>(
          csv,
          {
            header: true,
            skipEmptyLines: true
          }
        );

        if (result.errors.length) {
          throw new Error(
            result.errors[0].message
          );
        }

        const monthPrefix =
          `${year}-${String(month).padStart(2, '0')}`;

        const events: HinduEvent[] = result.data
          .filter(row =>
            String(row['active']).trim().toUpperCase() === 'TRUE' &&
            row['event_name']?.trim()
          )
          .map(row => ({
            id: row['id']?.trim() || '',
            date: row['date'],
            title: row['event_name'],
            description: row['description'] || '',
            category: row['category'] || 'festival',
            startTime: row['start_time'] || '',
            endTime: row['end_time'] || '',
            location: row['location'] || '',
            imageUrl: row['imageUrl'] || '',
          } as HinduEvent));

        return {
          success: true,
          year,
          month,
          events
        };
      })
    );
  }
  private isSameMonth(dateValue: string, year: number, month: number): boolean {
  const [dateMonth, , dateYear] = dateValue.split('/').map(Number);

  return dateYear === year && dateMonth === month;
}
}
