
import React from 'react';
import { type Event } from '../types';

interface EventCardProps {
  event: Event;
  onSelectEvent: (event: Event) => void;
}

const CalendarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm10 5H4v8h12V7z" clipRule="evenodd" />
    </svg>
);

const EventCard: React.FC<EventCardProps> = ({ event, onSelectEvent }) => {
  const earliestDate = event.sessions.length > 0
    ? new Date(Math.min(...event.sessions.map(s => s.date.getTime())))
    : null;

  return (
    <div 
      className="bg-brand-secondary rounded-lg overflow-hidden shadow-lg shadow-black/30 transform transition-all duration-300 hover:scale-105 hover:shadow-brand-primary/20 cursor-pointer flex flex-col"
      onClick={() => onSelectEvent(event)}
    >
      <img className="w-full h-48 object-cover" src={event.image} alt={event.title} />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-brand-text-main mb-2">{event.title}</h3>
        <p className="text-brand-text-secondary text-sm flex-grow mb-4">{event.description.substring(0, 100)}...</p>
        <div className="flex items-center text-brand-text-secondary text-sm mt-auto">
          <CalendarIcon className="w-4 h-4 mr-2 text-brand-primary" />
          <span>
            {event.sessions.length > 1 ? `${event.sessions.length} datas disponíveis` : ''}
            {event.sessions.length === 1 && earliestDate ? earliestDate.toLocaleDateString('pt-BR') : ''}
            {event.sessions.length > 1 && earliestDate ? `A partir de ${earliestDate.toLocaleDateString('pt-BR')}`: ''}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
