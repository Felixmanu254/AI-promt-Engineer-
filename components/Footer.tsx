import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-paper border-t border-ink-100 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-6 text-center">
         <div className="mb-6">
            <span className="font-serif font-bold text-xl text-ink-900">Ai</span>
            <span className="mx-3 text-ink-300">|</span>
            <span className="text-ink-500 font-light">The AI Prompting Handbook</span>
         </div>

         <p className="text-xs text-ink-300">
            &copy; {new Date().getFullYear()} Open Educational Resource.
         </p>
      </div>
    </footer>
  );
};

export default Footer;