
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import Papa from 'papaparse';

import {
    CalendarResponse,
    HinduEvent
} from '../event.model';

@Injectable({
    providedIn: 'root'
})
export class HinduCalendarService {

    private http = inject(HttpClient);

    private readonly csvUrl =
            'https://docs.google.com/spreadsheets/d/e/2PACX-1vTx5CaNoaHrLDmBQrDhEI_X-l3TdBZZZfWWaAPRwYpAWGt1h-6mb4MN75ECmuNVy8CvfB72p6Ztv3dt/pub?gid=112419524&single=true&output=csv';


    // ==========================================
    // GET EVENTS BY YEAR AND MONTH
    // ==========================================

    getEvents(
            year: number,
            month: number
    ): Observable<CalendarResponse> {

        return this.http.get(this.csvUrl, {
            responseType: 'text'
        }).pipe(

                map(csv => {

                    // Parse Google Sheet CSV
                    const result = Papa.parse<Record<string, string>>(
                            csv,
                            {
                                header: true,
                                skipEmptyLines: true,
                                transformHeader: header => header.trim()
                            }
                    );

                    if (result.errors.length > 0) {
                        throw new Error(result.errors[0].message);
                    }

                    // Filter events by selected year and month
                    const events: HinduEvent[] = result.data

                            .filter(row => {

                                const isActive =
                                        String(row['active'] ?? '')
                                                .trim()
                                                .toUpperCase() === 'TRUE';

                                const hasTitle =
                                        !!row['event_name']?.trim();

                                const isSelectedMonth =
                                        this.isSameMonth(
                                                row['date'] ?? '',
                                                year,
                                                month
                                        );

                                return (
                                        isActive &&
                                        hasTitle &&
                                        isSelectedMonth
                                );

                            })

                            .map(row => ({

                                id: row['id']?.trim() || '',

                                date: this.normalizeDate(
                                        row['date'] ?? ''
                                ),

                                title: row['event_name']?.trim() || '',

                                description:
                                        row['description']?.trim() || '',

                                category:
                                        row['category']?.trim() || 'festival',

                                startTime:
                                        row['start_time']?.trim() || '',

                                endTime:
                                        row['end_time']?.trim() || '',

                                location:
                                        row['location']?.trim() || '',

                                imageUrl:
                                        row['imageUrl']?.trim() || ''

                            } as HinduEvent))

                            // Sort events by date
                            .sort((a, b) =>
                                    a.date.localeCompare(b.date)
                            );

                    console.log('Selected Year:', year);
                    console.log('Selected Month:', month);
                    console.log('Filtered Events:', events);

                    return {
                        success: true,
                        year,
                        month,
                        events
                    };

                })

        );
    }


    // ==========================================
    // CHECK SELECTED MONTH
    // ==========================================

    private isSameMonth(
            dateValue: string,
            year: number,
            month: number
    ): boolean {

        const date = this.parseDate(dateValue);

        if (!date) {
            return false;
        }

        return (
                date.getFullYear() === year &&
                date.getMonth() + 1 === month
        );
    }


    // ==========================================
    // PARSE DATE
    // Supports YYYY-MM-DD
    // Example: 2027-01-14
    // ==========================================


    private parseDate(value: string): Date | null {

        const dateValue = value.trim();

        if (!dateValue) {
            return null;
        }

        let match: RegExpMatchArray | null;

        // Format: YYYY-MM-DD
        // Example: 2027-01-14

        match = dateValue.match(
                /^(\d{4})-(\d{1,2})-(\d{1,2})$/
        );

        if (match) {
            return this.createValidDate(
                    Number(match[1]),
                    Number(match[2]),
                    Number(match[3])
            );
        }

        // Format: MM/DD/YYYY
        // Example: 12/22/2026 or 1/22/2027

        match = dateValue.match(
                /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/
        );

        if (match) {
            return this.createValidDate(
                    Number(match[3]),
                    Number(match[1]),
                    Number(match[2])
            );
        }

        // Format: DD-MM-YYYY

        match = dateValue.match(
                /^(\d{1,2})-(\d{1,2})-(\d{4})$/
        );

        if (match) {
            return this.createValidDate(
                    Number(match[3]),
                    Number(match[2]),
                    Number(match[1])
            );
        }

        console.warn('Invalid event date:', dateValue);

        return null;
    }



    // ==========================================
    // VALIDATE DATE
    // ==========================================

    private createValidDate(
            year: number,
            month: number,
            day: number
    ): Date | null {

        const date = new Date(
                year,
                month - 1,
                day
        );

        if (
                date.getFullYear() !== year ||
                date.getMonth() + 1 !== month ||
                date.getDate() !== day
        ) {
            return null;
        }

        return date;
    }


    // ==========================================
    // NORMALIZE DATE
    // ==========================================


    private normalizeDate(value: string): string {

        const date = this.parseDate(value);

        if (!date) {
            return value.trim();
        }

        const year = date.getFullYear();

        const month = String(
                date.getMonth() + 1
        ).padStart(2, '0');

        const day = String(
                date.getDate()
        ).padStart(2, '0');

        return `${year}-${month}-${day}`;
    }


}
