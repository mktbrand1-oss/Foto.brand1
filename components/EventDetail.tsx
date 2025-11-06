
import React, { useState } from 'react';
import { type Event, type EventSession } from '../types';
import { useApp } from '../context/AppContext';
import ApplicationForm from './ApplicationForm';

interface EventDetailProps {
  event: Event;
  onBack: () => void;
}

const UsersIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.125-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.125-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const EventDetail: React.FC<EventDetailProps> = ({ event, onBack }) => {
  const { getApplicationsForSession } = useApp();
  const [selectedSession, setSelectedSession] = useState<EventSession | null>(null);

  const SessionItem: React.FC<{session: EventSession}> = ({ session }) => {
    const applications = getApplicationsForSession(session.id);
    const applicantsCount = applications.filter(app => app.status !== 'REJECTED').length;
    const spotsLeft = session.capacity - applicantsCount;
    const isFull = spotsLeft <= 0;

    return (
      <div className="bg-brand-secondary/50 p-4 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-3 sm:space-y-0">
        <div>
          <p className="font-semibold text-brand-text-main">{session.date.toLocaleString('pt-BR', { dateStyle: 'full', timeStyle: 'short' })}</p>
          <div className="flex items-center text-sm text-brand-text-secondary mt-1">
              <UsersIcon className="w-4 h-4 mr-2" />
              <span>{spotsLeft > 0 ? `${spotsLeft} de ${session.capacity} vagas restantes` : 'Sessão lotada'}</span>
          </div>
        </div>
        <button
          onClick={() => setSelectedSession(session)}
          disabled={isFull}
          className="px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 bg-brand-primary text-brand-dark disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-brand-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark focus:ring-brand-primary"
        >
          {isFull ? 'Lotado' : 'Inscrever-se Agora'}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={onBack} className="mb-6 text-brand-primary hover:text-brand-primary-hover font-semibold">
        &larr; Voltar para Eventos
      </button>

      <div className="bg-brand-secondary rounded-lg shadow-2xl shadow-black/40 overflow-hidden">
        <img className="w-full h-64 md:h-80 object-cover" src={event.image} alt={event.title} />
        <div className="p-6 md:p-10">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-brand-text-main mb-4 tracking-tight">{event.title}</h1>
          <p className="text-brand-text-secondary leading-relaxed mb-8">{event.description}</p>
          
          <h2 className="text-2xl font-bold text-brand-text-main mb-4 border-l-4 border-brand-primary pl-3">Sessões Disponíveis</h2>
          <div className="space-y-4">
            {event.sessions.map(session => (
              <SessionItem key={session.id} session={session} />
            ))}
          </div>
        </div>
      </div>
      
      {selectedSession && (
        <ApplicationForm 
          event={event} 
          session={selectedSession} 
          onClose={() => setSelectedSession(null)} 
        />
      )}
    </div>
  );
};

export default EventDetail;
