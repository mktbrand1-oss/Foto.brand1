
import React from 'react';
import { View } from '../App';

interface HeaderProps {
  navigateTo: (view: View) => void;
  currentView: View;
}

const Header: React.FC<HeaderProps> = ({ navigateTo, currentView }) => {
  const NavLink: React.FC<{ view: View, children: React.ReactNode }> = ({ view, children }) => {
    const isActive = currentView === view;
    return (
      <button
        onClick={() => navigateTo(view)}
        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
          isActive
            ? 'bg-brand-primary text-brand-dark'
            : 'text-brand-text-secondary hover:bg-brand-secondary/50 hover:text-brand-text-main'
        }`}
      >
        {children}
      </button>
    );
  };

  return (
    <header className="bg-brand-secondary shadow-md sticky top-0 z-40">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div 
                className="flex-shrink-0 text-white font-bold text-xl cursor-pointer"
                onClick={() => navigateTo(View.EVENT_LIST)}
            >
              Foto.Brand1 & <span className="text-brand-primary">Eventos</span>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink view={View.EVENT_LIST}>Eventos</NavLink>
              <NavLink view={View.ADMIN_DASHBOARD}>Admin</NavLink>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
