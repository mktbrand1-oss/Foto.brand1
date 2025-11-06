
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { type Application, ApplicationStatus, type Event as EventType } from '../types';
import CreateEventForm from './CreateEventForm';
import EditEventForm from './EditEventForm';

const AdminDashboard: React.FC = () => {
  const { events, applications, updateApplicationStatus, findEventAndSession } = useApp();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventType | null>(null);

  const getApplicationsForEvent = (eventId: string) => {
    return applications.filter(app => app.eventId === eventId);
  };

  const handleStatusChange = (applicationId: string, status: ApplicationStatus) => {
    updateApplicationStatus(applicationId, status);
  };
  
  const ApplicationRow: React.FC<{application: Application}> = ({ application }) => {
    const eventInfo = findEventAndSession(application.sessionId);

    return (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center p-3 border-b border-gray-700">
            <div className="truncate" title={application.userName}>{application.userName}</div>
            <div className="truncate text-sm text-brand-text-secondary" title={application.userEmail}>{application.userEmail}</div>
            <div className="truncate text-sm text-brand-text-secondary">{eventInfo?.session.date.toLocaleDateString('pt-BR')}</div>
            <div>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                application.status === ApplicationStatus.CONFIRMED ? 'bg-green-500/20 text-green-300' :
                application.status === ApplicationStatus.REJECTED ? 'bg-red-500/20 text-red-300' :
                'bg-yellow-500/20 text-yellow-300'
              }`}>
                {application.status}
              </span>
            </div>
            <div className="flex space-x-2">
                <button 
                  onClick={() => handleStatusChange(application.id, ApplicationStatus.CONFIRMED)} 
                  disabled={application.status === ApplicationStatus.CONFIRMED}
                  className="px-2 py-1 text-xs rounded bg-green-600 hover:bg-green-500 disabled:bg-gray-500 disabled:cursor-not-allowed"
                >
                  Aprovar
                </button>
                <button 
                  onClick={() => handleStatusChange(application.id, ApplicationStatus.REJECTED)}
                  disabled={application.status === ApplicationStatus.REJECTED}
                  className="px-2 py-1 text-xs rounded bg-red-600 hover:bg-red-500 disabled:bg-gray-500 disabled:cursor-not-allowed"
                >
                  Rejeitar
                </button>
            </div>
        </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-extrabold text-brand-text-main tracking-tight">Painel do Administrador</h1>
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="px-6 py-2 font-semibold rounded-md transition-colors duration-200 bg-brand-primary text-brand-dark hover:bg-brand-primary-hover"
        >
          Criar Evento
        </button>
      </div>
      
      <div className="space-y-12">
        {events.map(event => {
          const eventApplications = getApplicationsForEvent(event.id);
          return (
            <div key={event.id} className="bg-brand-secondary rounded-lg shadow-lg p-6">
              <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold text-brand-primary">{event.title}</h2>
                    <p className="text-sm text-brand-text-secondary mt-1">{eventApplications.length} inscrição(ões)</p>
                  </div>
                  <button onClick={() => setEditingEvent(event)} className="text-sm text-brand-primary hover:underline">
                      Editar Evento
                  </button>
              </div>

              {eventApplications.length > 0 && (
                <div className="mt-6">
                  <div className="hidden md:grid grid-cols-5 gap-4 px-3 pb-2 text-sm font-semibold text-brand-text-secondary border-b border-gray-600">
                      <div>Nome</div>
                      <div>Email</div>
                      <div>Sessão</div>
                      <div>Status</div>
                      <div>Ações</div>
                  </div>
                  {eventApplications.map(app => (
                    <ApplicationRow key={app.id} application={app} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {isCreateModalOpen && <CreateEventForm onClose={() => setIsCreateModalOpen(false)} />}
      {editingEvent && <EditEventForm event={editingEvent} onClose={() => setEditingEvent(null)} />}
    </div>
  );
};

export default AdminDashboard;
