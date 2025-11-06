
import { type Application, type Event, type EventSession } from '../types';

const formatDateForGoogleCalendar = (date: Date): string => {
  return date.toISOString().replace(/-|:|\.\d{3}/g, '');
};

export const createGoogleCalendarLink = (
    app: Application,
    event: Event,
    session: EventSession
): string => {
  const startTime = session.date;
  // Assume 2-hour event duration
  const endTime = new Date(startTime.getTime() + 2 * 60 * 60 * 1000); 

  const url = new URL('https://www.google.com/calendar/render');
  url.searchParams.set('action', 'TEMPLATE');
  url.searchParams.set('text', event.title);
  url.searchParams.set(
    'dates', 
    `${formatDateForGoogleCalendar(startTime)}/${formatDateForGoogleCalendar(endTime)}`
  );
  url.searchParams.set(
    'details', 
    `Você está confirmado(a) para ${event.title}.\n\n${event.description}`
  );
  
  return url.toString();
};
