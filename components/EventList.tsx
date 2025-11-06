
import React from 'react';
import { useApp } from '../context/AppContext';
import EventCard from './EventCard';
import { type Event } from '../types';

interface EventListProps {
  onSelectEvent: (event: Event) => void;
}

const EventList: React.FC<EventListProps> = ({ onSelectEvent }) => {
  const { events } = useApp();

  return (
    <div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-brand-text-main mb-2 tracking-tight">Próximos Eventos</h1>
      <p className="text-lg text-brand-text-secondary mb-8">Participe de nossas conferências e workshops para aprender com os melhores.</p>
      
      {events.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map(event => (
            <EventCard key={event.id} event={event} onSelectEvent={onSelectEvent} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-brand-secondary rounded-lg">
          <h2 className="text-2xl font-bold text-brand-text-main">Nenhum evento agendado</h2>
          <p className="text-brand-text-secondary mt-2">Por favor, volte mais tarde para verificar se há novos eventos.</p>
        </div>
      )}
    </div>
  );
};

export default EventList;
