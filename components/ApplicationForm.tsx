
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { type Event, type EventSession } from '../types';

interface ApplicationFormProps {
  event: Event;
  session: EventSession;
  onClose: () => void;
}

const ApplicationForm: React.FC<ApplicationFormProps> = ({ event, session, onClose }) => {
  const { submitApplication } = useApp();
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userCpf, setUserCpf] = useState('');
  const [userDob, setUserDob] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const formattedValue = value
      .replace(/\D/g, '') // Remove non-digits
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})/, '$1-$2')
      .substring(0, 14);
    setUserCpf(formattedValue);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName && userEmail && userDob && userCpf.length === 14) {
      submitApplication({
        eventId: event.id,
        sessionId: session.id,
        userName,
        userEmail,
        userCpf,
        userDob,
      });
      setIsSubmitted(true);
    } else if (userCpf.length !== 14) {
        alert('Por favor, insira um CPF válido.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-brand-secondary rounded-lg shadow-2xl p-8 max-w-md w-full relative transform transition-all animate-fade-in-up">
        <button onClick={onClose} className="absolute top-4 right-4 text-brand-text-secondary hover:text-brand-text-main">&times;</button>
        
        {!isSubmitted ? (
          <>
            <h2 className="text-2xl font-bold text-brand-primary mb-2">Inscrever-se em {event.title}</h2>
            <p className="text-brand-text-secondary mb-6">
              Sessão: {session.date.toLocaleString('pt-BR', { dateStyle: 'long', timeStyle: 'short' })}
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="userName" className="block text-sm font-medium text-brand-text-secondary">Nome Completo</label>
                <input
                  type="text"
                  id="userName"
                  value={userName}
                  onChange={e => setUserName(e.target.value)}
                  required
                  className="mt-1 block w-full bg-brand-dark border border-gray-600 rounded-md shadow-sm py-2 px-3 text-brand-text-main focus:outline-none focus:ring-brand-primary focus:border-brand-primary"
                />
              </div>
              <div>
                <label htmlFor="userEmail" className="block text-sm font-medium text-brand-text-secondary">Endereço de Email</label>
                <input
                  type="email"
                  id="userEmail"
                  value={userEmail}
                  onChange={e => setUserEmail(e.target.value)}
                  required
                  className="mt-1 block w-full bg-brand-dark border border-gray-600 rounded-md shadow-sm py-2 px-3 text-brand-text-main focus:outline-none focus:ring-brand-primary focus:border-brand-primary"
                />
              </div>
               <div>
                <label htmlFor="userDob" className="block text-sm font-medium text-brand-text-secondary">Data de Nascimento</label>
                <input
                  type="date"
                  id="userDob"
                  value={userDob}
                  onChange={e => setUserDob(e.target.value)}
                  required
                  className="mt-1 block w-full bg-brand-dark border border-gray-600 rounded-md shadow-sm py-2 px-3 text-brand-text-main focus:outline-none focus:ring-brand-primary focus:border-brand-primary"
                />
              </div>
               <div>
                <label htmlFor="userCpf" className="block text-sm font-medium text-brand-text-secondary">CPF</label>
                <input
                  type="text"
                  id="userCpf"
                  value={userCpf}
                  onChange={handleCpfChange}
                  placeholder="000.000.000-00"
                  required
                  maxLength={14}
                  className="mt-1 block w-full bg-brand-dark border border-gray-600 rounded-md shadow-sm py-2 px-3 text-brand-text-main focus:outline-none focus:ring-brand-primary focus:border-brand-primary"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-brand-primary text-brand-dark font-bold py-2 px-4 rounded-md hover:bg-brand-primary-hover transition-colors duration-200"
              >
                Enviar Inscrição
              </button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-brand-primary mb-4">Inscrição Recebida!</h2>
            <p className="text-brand-text-main mb-6">Obrigado, {userName}. Sua inscrição está pendente de aprovação. Você receberá uma notificação por e-mail assim que o administrador confirmar sua vaga.</p>
            <button
              onClick={onClose}
              className="w-full bg-brand-primary text-brand-dark font-bold py-2 px-4 rounded-md hover:bg-brand-primary-hover transition-colors duration-200"
            >
              Fechar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicationForm;
