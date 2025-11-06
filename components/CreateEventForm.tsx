
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { type EventSession } from '../types';
import { generateEventDescription } from '../services/geminiService';

interface CreateEventFormProps {
  onClose: () => void;
}

const CreateEventForm: React.FC<CreateEventFormProps> = ({ onClose }) => {
  const { addEvent } = useApp();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('https://picsum.photos/seed/newevent/800/600');
  const [sessions, setSessions] = useState<Omit<EventSession, 'id'>[]>([{ date: new Date(), capacity: 10 }]);
  const [aiKeywords, setAiKeywords] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSessionChange = <T,>(index: number, field: keyof Omit<EventSession, 'id'>, value: T) => {
    const newSessions = [...sessions];
    if (field === 'date' && typeof value === 'string') {
        newSessions[index][field] = new Date(value);
    } else if (field === 'capacity' && typeof value === 'string') {
        newSessions[index][field] = parseInt(value, 10) || 0;
    }
    setSessions(newSessions);
  };
  
  const addSession = () => {
    setSessions([...sessions, { date: new Date(), capacity: 10 }]);
  };

  const removeSession = (index: number) => {
    setSessions(sessions.filter((_, i) => i !== index));
  };
  
  const handleGenerateDescription = async () => {
    if (!title) {
        alert("Por favor, insira primeiro um título para o evento.");
        return;
    }
    setIsGenerating(true);
    const generatedDesc = await generateEventDescription(title, aiKeywords);
    setDescription(generatedDesc);
    setIsGenerating(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEvent = {
      title,
      description,
      image,
      sessions: sessions.map(s => ({ ...s, id: `session-${Date.now()}-${Math.random()}` })),
    };
    addEvent(newEvent);
    onClose();
  };

  return (
     <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-brand-secondary rounded-lg shadow-2xl p-8 max-w-2xl w-full relative max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 text-brand-text-secondary hover:text-brand-text-main text-2xl">&times;</button>
        <h2 className="text-2xl font-bold text-brand-primary mb-6">Criar Novo Evento</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-brand-text-secondary">Título do Evento</label>
            <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} required className="mt-1 block w-full bg-brand-dark border border-gray-600 rounded-md shadow-sm py-2 px-3 text-brand-text-main focus:outline-none focus:ring-brand-primary focus:border-brand-primary" />
          </div>

          <div>
            <label className="block text-sm font-medium text-brand-text-secondary">Imagem do Evento</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                {image ? (
                  <img src={image} alt="Event Preview" className="mx-auto h-40 w-auto object-contain rounded-md mb-4" />
                ) : (
                  <svg className="mx-auto h-12 w-12 text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
                <div className="flex text-sm text-gray-500 justify-center">
                  <label htmlFor="file-upload" className="relative cursor-pointer bg-brand-dark rounded-md font-medium text-brand-primary hover:text-brand-primary-hover focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-brand-primary px-2">
                    <span>Carregar uma imagem</span>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/png, image/jpeg" onChange={handleImageChange} />
                  </label>
                </div>
                <p className="text-xs text-gray-500">PNG ou JPG</p>
              </div>
            </div>
          </div>
          
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-brand-text-secondary">Descrição</label>
            <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={4} required className="mt-1 block w-full bg-brand-dark border border-gray-600 rounded-md shadow-sm py-2 px-3 text-brand-text-main focus:outline-none focus:ring-brand-primary focus:border-brand-primary"></textarea>
            <div className="mt-2 p-3 bg-brand-dark/50 rounded-md">
                <label htmlFor="aiKeywords" className="block text-sm font-medium text-brand-text-secondary">Ou gerar com IA (opcional)</label>
                <div className="flex items-center space-x-2 mt-1">
                    <input type="text" id="aiKeywords" placeholder="ex: tecnologia, networking, inovação" value={aiKeywords} onChange={e => setAiKeywords(e.target.value)} className="block w-full bg-brand-dark border border-gray-600 rounded-md shadow-sm py-2 px-3 text-brand-text-main focus:outline-none focus:ring-brand-primary focus:border-brand-primary" />
                    <button type="button" onClick={handleGenerateDescription} disabled={isGenerating} className="px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 bg-brand-primary text-brand-dark disabled:bg-gray-600 hover:bg-brand-primary-hover whitespace-nowrap">
                        {isGenerating ? 'Gerando...' : 'Gerar'}
                    </button>
                </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-brand-text-main mb-2">Sessões</h3>
            <div className="space-y-3">
            {sessions.map((session, index) => (
              <div key={index} className="flex items-center space-x-2 p-2 bg-brand-dark/50 rounded-md">
                <input type="datetime-local" value={session.date.toISOString().substring(0, 16)} onChange={(e) => handleSessionChange(index, 'date', e.target.value)} className="flex-1 bg-brand-dark border border-gray-600 rounded-md py-1 px-2 text-brand-text-main" />
                <input type="number" placeholder="Vagas" value={session.capacity} onChange={(e) => handleSessionChange(index, 'capacity', e.target.value)} className="w-24 bg-brand-dark border border-gray-600 rounded-md py-1 px-2 text-brand-text-main" />
                <button type="button" onClick={() => removeSession(index)} className="text-red-400 hover:text-red-300 font-bold">&times;</button>
              </div>
            ))}
            </div>
            <button type="button" onClick={addSession} className="mt-2 text-sm text-brand-primary hover:text-brand-primary-hover">+ Adicionar Sessão</button>
          </div>

          <div className="flex justify-end pt-4">
            <button type="submit" className="w-full sm:w-auto bg-brand-primary text-brand-dark font-bold py-2 px-6 rounded-md hover:bg-brand-primary-hover transition-colors duration-200">
              Criar Evento
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEventForm;
