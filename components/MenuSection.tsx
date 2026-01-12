import React from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';
import { Star } from 'lucide-react';

const Card: React.FC<{ item: MenuItem }> = ({ item }) => (
  <div className="group cursor-pointer relative w-full">
    {/* Card Body */}
    <div className="bg-white border-3 border-brand-wine rounded-3xl overflow-hidden shadow-cartoon-cream transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-none">
      
      {/* Image Area */}
      <div className="h-48 md:h-56 overflow-hidden border-b-3 border-brand-wine relative">
        <img 
          src={item.imageUrl} 
          alt={item.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        {item.popular && (
          <div className="absolute top-3 right-3 bg-yellow-400 text-brand-wine border-2 border-brand-wine px-3 py-1 rounded-full font-bold text-xs uppercase tracking-wider shadow-cartoon-sm flex items-center gap-1 animate-bounce-slow">
            <Star className="w-3 h-3 fill-current" /> Popular
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="p-4 md:p-5 bg-brand-creamLight">
        <div className="flex justify-between items-start mb-2">
          <h4 className="font-display text-lg md:text-xl text-brand-wine font-black leading-tight pr-2">
            {item.name}
          </h4>
          <span className="bg-brand-wine text-brand-cream px-2 py-1 rounded-lg font-display font-bold text-md md:text-lg border-2 border-brand-wine transform rotate-3 whitespace-nowrap">
            {item.price}
          </span>
        </div>
        <p className="font-sans text-brand-wine/80 font-bold text-sm md:text-base leading-snug">
          {item.description}
        </p>
      </div>
    </div>
  </div>
);

const MenuSection: React.FC = () => {
  const focaccias = MENU_ITEMS.filter(i => i.category === 'focaccia');
  const coffees = MENU_ITEMS.filter(i => i.category === 'coffee');

  return (
    <section id="menu" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-12 md:mb-16">
           <div className="inline-block bg-brand-cream border-2 border-brand-wine rounded-full px-6 py-2 mb-4 shadow-cartoon-sm transform -rotate-2">
            <span className="font-bold text-brand-wine uppercase tracking-wider text-sm">Hecho a mano</span>
          </div>
          <h2 className="font-display text-5xl md:text-7xl text-brand-cream mb-6 drop-shadow-md">Nuestro Menú</h2>
        </div>

        {/* Focaccias Grid */}
        <div className="mb-16 md:mb-24">
           <h3 className="font-display text-3xl md:text-4xl text-brand-cream mb-8 pl-4 border-l-4 border-brand-cream">Focaccias</h3>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 md:gap-y-12">
             {focaccias.map(item => (
               <Card key={item.id} item={item} />
             ))}
           </div>
        </div>

        {/* Coffee Grid */}
        <div>
           <h3 className="font-display text-3xl md:text-4xl text-brand-cream mb-8 pl-4 border-l-4 border-brand-cream">Café de Especialidad</h3>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 md:gap-y-12">
             {coffees.map(item => (
               <Card key={item.id} item={item} />
             ))}
           </div>
        </div>

      </div>
    </section>
  );
};

export default MenuSection;