
import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import EventList from './components/EventList';
import EventDetail from './components/EventDetail';
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';
import { type Event } from './types';

export enum View {
  EVENT_LIST = 'EVENT_LIST',
  EVENT_DETAIL = 'EVENT_DETAIL',
  ADMIN_DASHBOARD = 'ADMIN_DASHBOARD',
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.EVENT_LIST);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const navigateTo = (view: View) => {
    setCurrentView(view);
  };

  const handleSelectEvent = (event: Event) => {
    setSelectedEvent(event);
    navigateTo(View.EVENT_DETAIL);
  };
  
  const handleBackToList = () => {
    setSelectedEvent(null);
    navigateTo(View.EVENT_LIST);
  }

  const renderContent = () => {
    switch (currentView) {
      case View.EVENT_DETAIL:
        return selectedEvent && <EventDetail event={selectedEvent} onBack={handleBackToList} />;
      case View.ADMIN_DASHBOARD:
        return <AdminDashboard />;
      case View.EVENT_LIST:
      default:
        return <EventList onSelectEvent={handleSelectEvent} />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-brand-dark font-sans text-brand-text-main flex flex-col">
        <Header navigateTo={navigateTo} currentView={currentView} />
        <main className="flex-grow container mx-auto px-4 py-8">
          {renderContent()}
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
};

export default App;
