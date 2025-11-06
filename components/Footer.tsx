
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-secondary mt-12 py-6">
      <div className="container mx-auto px-4 text-center text-brand-text-secondary text-sm">
        <p>&copy; {new Date().getFullYear()} Foto.Brand1 & Eventos. Todos os direitos reservados.</p>
        <p className="mt-1">Uma demonstração construída com React, TypeScript e Tailwind CSS.</p>
      </div>
    </footer>
  );
};

export default Footer;
