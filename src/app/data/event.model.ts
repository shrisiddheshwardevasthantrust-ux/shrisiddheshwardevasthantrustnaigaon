export interface HinduEvent {
  id: string;
  date: string;
  title: string;
  description?: string;
  category: string;
  startTime?: string;
  endTime?: string;
  location?: string;
  imageUrl?: string;
}

export interface CalendarResponse {
  success: boolean;
  year: number;
  month: number;
  events: HinduEvent[];
}
