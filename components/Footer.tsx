import React from 'react';
import { Instagram, Facebook, Twitter, Coffee } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-wine text-brand-cream py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center relative z-10">
        <div className="mb-6 md:mb-0 text-center md:text-left">
           <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
              <Coffee className="w-6 h-6" />
              <h2 className="font-display text-3xl font-black">Innamoratti</h2>
           </div>
          <p className="text-sm text-brand-cream/80 font-sans font-bold">© 2024 Innamoratti. Horneado con sonrisas.</p>
        </div>
        
        <div className="flex space-x-4">
          {[Instagram, Facebook, Twitter].map((Icon, idx) => (
             <a key={idx} href="#" className="bg-brand-cream text-brand-wine p-3 rounded-xl border-2 border-brand-cream hover:border-white hover:bg-white hover:-translate-y-1 transition-all shadow-cartoon-sm">
                <Icon className="w-5 h-5" />
             </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;