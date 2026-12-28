import React from 'react';

interface FooterProps {
  onShowPrivacy: () => void;
  onShowTerms: () => void;
  onShowContact: () => void;
  country?: 'MX' | 'US';
}

export const Footer: React.FC<FooterProps> = ({ onShowPrivacy, onShowTerms, onShowContact, country = 'MX' }) => {
  const isUS = country === 'US';
  return (
    <footer className="bg-white border-t border-slate-200 mt-12 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
          <h3 className="text-lg font-bold text-slate-800">{isUS ? 'US Paycheck Calculator' : 'NominaMX'}</h3>
          <p className="text-sm text-slate-500">
            {isUS ? 'Federal, State & FICA Paycheck Calculator for the USA.' : 'Calculadora Fiscal y de Nómina para México.'}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            © {Math.max(2027, new Date().getFullYear())} {isUS ? 'All rights reserved.' : 'Todos los derechos reservados.'}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-4 md:gap-6 text-sm text-slate-600">
          <button onClick={onShowPrivacy} className="hover:text-blue-600 transition-colors">
            {isUS ? 'Privacy Policy' : 'Política de Privacidad'}
          </button>
          <span className="text-slate-300">|</span>
          <button onClick={onShowTerms} className="hover:text-blue-600 transition-colors">
            {isUS ? 'Terms of Use' : 'Términos de Uso'}
          </button>
          <span className="text-slate-300">|</span>
          <button onClick={onShowContact} className="hover:text-blue-600 transition-colors">
            {isUS ? 'Contact' : 'Contacto'}
          </button>
        </div>
      </div>
    </footer>
  );
};
