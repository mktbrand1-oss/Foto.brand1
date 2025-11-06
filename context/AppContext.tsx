
import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { type Event, type EventSession, type Application, ApplicationStatus, type NewApplicationData } from '../types';
import { MOCK_EVENTS } from '../constants';
import { sendApplicationStatusEmail } from '../services/emailService';

interface AppContextType {
  events: Event[];
  addEvent: (event: Omit<Event, 'id'>) => void;
  updateEvent: (updatedEvent: Event) => void;
  applications: Application[];
  submitApplication: (applicationData: NewApplicationData) => void;
  getApplicationsForSession: (sessionId: string) => Application[];
  updateApplicationStatus: (applicationId: string, status: ApplicationStatus) => void;
  findEventAndSession: (sessionId: string) => { event: Event; session: EventSession } | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<Event[]>(MOCK_EVENTS);
  const [applications, setApplications] = useState<Application[]>([]);

  const addEvent = (newEventData: Omit<Event, 'id'>) => {
    const newEvent: Event = {
      ...newEventData,
      id: `event-${Date.now()}`,
    };
    setEvents(prevEvents => [newEvent, ...prevEvents]);
  };

  const updateEvent = (updatedEvent: Event) => {
    setEvents(prevEvents => 
      prevEvents.map(event => (event.id === updatedEvent.id ? updatedEvent : event))
    );
  };
  
  const submitApplication = (applicationData: NewApplicationData) => {
    const newApplication: Application = {
      ...applicationData,
      id: `app-${Date.now()}`,
      status: ApplicationStatus.PENDING,
    };
    setApplications(prevApplications => [...prevApplications, newApplication]);
  };

  const getApplicationsForSession = useCallback((sessionId: string) => {
    return applications.filter(app => app.sessionId === sessionId);
  }, [applications]);

  const findEventAndSession = useCallback((sessionId: string): { event: Event; session: EventSession } | null => {
    for (const event of events) {
      const session = event.sessions.find(s => s.id === sessionId);
      if (session) {
        return { event, session };
      }
    }
    return null;
  }, [events]);

  const updateApplicationStatus = (applicationId: string, status: ApplicationStatus) => {
    setApplications(prevApplications => {
      const updatedApplications = prevApplications.map(app =>
        app.id === applicationId ? { ...app, status } : app
      );
      
      const updatedApp = updatedApplications.find(app => app.id === applicationId);
      if (updatedApp && (status === ApplicationStatus.CONFIRMED || status === ApplicationStatus.REJECTED)) {
        const eventAndSession = findEventAndSession(updatedApp.sessionId);
        if (eventAndSession) {
          sendApplicationStatusEmail({
            application: updatedApp,
            event: eventAndSession.event,
            session: eventAndSession.session,
            status,
          });
        }
      }

      return updatedApplications;
    });
  };

  const contextValue: AppContextType = {
    events,
    addEvent,
    updateEvent,
    applications,
    submitApplication,
    getApplicationsForSession,
    updateApplicationStatus,
    findEventAndSession,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
