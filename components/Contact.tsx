import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-16 md:py-24 border-b-3 border-brand-wine relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
          
          {/* Contact Info & Form */}
          <div>
            <h2 className="font-display text-4xl md:text-5xl text-brand-cream mb-6 md:mb-8 drop-shadow-sm">Visita el Lab</h2>
            <p className="font-sans text-brand-creamLight font-bold text-lg md:text-xl mb-10 md:mb-12 max-w-md">
              ¡Ven a saludar! Prometemos que el olor a pan horneado mejorará tu día.
            </p>

            <div className="space-y-4 md:space-y-6 mb-12">
              <div className="flex items-center space-x-4 bg-white p-4 rounded-2xl border-2 border-brand-wine shadow-cartoon-cream transform hover:-translate-y-1 transition-transform">
                <div className="bg-brand-wine p-3 rounded-full text-brand-cream border-2 border-brand-wine shrink-0">
                    <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-black text-brand-wine font-display text-lg uppercase tracking-wider">Ubicación</h4>
                  <p className="text-brand-wine font-medium">Av. Artesanal 123, CDMX</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-white p-4 rounded-2xl border-2 border-brand-wine shadow-cartoon-cream transform hover:-translate-y-1 transition-transform">
                 <div className="bg-brand-wine p-3 rounded-full text-brand-cream border-2 border-brand-wine shrink-0">
                    <Clock className="w-6 h-6" />
                 </div>
                <div>
                  <h4 className="font-black text-brand-wine font-display text-lg uppercase tracking-wider">Horario</h4>
                  <p className="text-brand-wine font-medium">
                    Diario: 7:00 AM - 7:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-white p-4 rounded-2xl border-2 border-brand-wine shadow-cartoon-cream transform hover:-translate-y-1 transition-transform">
                 <div className="bg-brand-wine p-3 rounded-full text-brand-cream border-2 border-brand-wine shrink-0">
                    <Phone className="w-6 h-6" />
                 </div>
                <div>
                  <h4 className="font-black text-brand-wine font-display text-lg uppercase tracking-wider">Llámanos</h4>
                  <p className="text-brand-wine font-medium">+52 (555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>

          {/* Simple Form */}
          <div className="bg-white p-6 md:p-8 rounded-[2rem] border-3 border-brand-wine shadow-cartoon-cream relative">
             <div className="absolute -top-4 -right-4 md:-top-6 md:-right-6 w-16 h-16 md:w-20 md:h-20 bg-yellow-400 rounded-full border-3 border-brand-wine flex items-center justify-center animate-bounce-slow shadow-cartoon z-10">
                 <span className="font-hand font-bold text-sm md:text-xl -rotate-12 text-center leading-tight">¡Escrí<br/>benos!</span>
             </div>
            
            <h3 className="font-display text-2xl md:text-3xl text-brand-wine mb-6 font-black">Cuentanos</h3>
            <form className="space-y-4 md:space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-black uppercase tracking-wider text-brand-wine mb-2 ml-2">Nombre</label>
                <input type="text" id="name" className="w-full bg-gray-50 border-3 border-brand-wine rounded-xl p-3 md:p-4 focus:outline-none focus:ring-0 focus:bg-yellow-50 transition-colors font-bold text-brand-wine" placeholder="Tu Nombre" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-black uppercase tracking-wider text-brand-wine mb-2 ml-2">Correo</label>
                <input type="email" id="email" className="w-full bg-gray-50 border-3 border-brand-wine rounded-xl p-3 md:p-4 focus:outline-none focus:ring-0 focus:bg-yellow-50 transition-colors font-bold text-brand-wine" placeholder="hola@ejemplo.com" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-black uppercase tracking-wider text-brand-wine mb-2 ml-2">Mensaje</label>
                <textarea id="message" rows={3} className="w-full bg-gray-50 border-3 border-brand-wine rounded-xl p-3 md:p-4 focus:outline-none focus:ring-0 focus:bg-yellow-50 transition-colors font-bold text-brand-wine" placeholder="Amo la focaccia..."></textarea>
              </div>
              <button type="button" className="w-full bg-brand-wine text-brand-cream py-4 rounded-xl border-3 border-transparent hover:border-brand-wine font-display font-black text-xl uppercase tracking-widest hover:bg-white hover:text-brand-wine shadow-cartoon hover:shadow-none hover:translate-y-1 transition-all">
                ¡Enviar!
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;