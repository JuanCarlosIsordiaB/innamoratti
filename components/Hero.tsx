import React from 'react';
import { ArrowRight, Cookie } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-12 md:pt-24">
      
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
        
        {/* Content - Left */}
        <div className="text-center lg:text-left relative z-10 order-2 lg:order-1">
          <div className="inline-block bg-brand-cream border-2 border-brand-wine rounded-full px-4 md:px-6 py-2 mb-4 md:mb-6 shadow-cartoon-sm transform -rotate-2 hover:rotate-0 transition-transform">
            <span className="font-bold text-brand-wine uppercase tracking-wider text-xs md:text-sm flex items-center gap-2">
              <Cookie className="w-4 h-4" /> Est. 2025
            </span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-display font-black text-brand-cream mb-4 md:mb-6 leading-[0.9] drop-shadow-md">
            Focaccias <br/>
            <span className="text-brand-creamDark relative inline-block transform hover:scale-110 transition-transform cursor-default">
               & café
               <svg className="absolute -bottom-2 md:-bottom-4 left-0 w-full h-2 md:h-4 text-brand-cream" viewBox="0 0 100 10" preserveAspectRatio="none">
                 <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
               </svg>
            </span>
          </h1>
          
          <p className="text-brand-creamLight font-sans font-bold text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-8 md:mb-10 leading-relaxed">
            ¡Crujiente por fuera, suave por dentro! Horneamos felicidad a diario con romero fresco, hongos silvestres y el mejor café de la ciudad.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center lg:justify-start">
            <a 
              href="#menu"
              className="bg-brand-cream text-brand-wine px-6 md:px-8 py-3 md:py-4 rounded-2xl border-3 border-brand-cream font-display font-bold text-lg md:text-xl shadow-[4px_4px_0px_0px_#fdf6e9] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              Ver Menú
            </a>
            <a 
              href="#contact"
              className="bg-transparent text-brand-cream px-6 md:px-8 py-3 md:py-4 rounded-2xl border-3 border-brand-cream font-display font-bold text-lg md:text-xl shadow-cartoon-cream hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              Reservar Mesa <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
            </a>
          </div>
        </div>

        {/* Image - Right */}
        <div className="relative z-10 animate-float hidden lg:block order-1 lg:order-2">
          <div className="relative">
            {/* Background Blob */}
            <div className="absolute inset-0 bg-brand-creamDark border-3 border-brand-cream rounded-[2rem] transform rotate-6 shadow-cartoon-cream translate-x-4 translate-y-4"></div>
            
            {/* Main Image Container */}
            <div className="relative bg-white border-3 border-brand-cream rounded-[2rem] overflow-hidden shadow-cartoon-cream transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://picsum.photos/800/800?random=99" 
                alt="Deliciosa Focaccia" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
              
              {/* Sticker Overlay */}
              <div className="absolute -bottom-6 -right-6 bg-yellow-400 text-brand-wine w-28 h-28 md:w-32 md:h-32 rounded-full border-3 border-brand-wine flex items-center justify-center shadow-cartoon animate-bounce-slow z-20">
                 <span className="font-display font-black text-lg md:text-xl text-center leading-tight transform -rotate-12">¡Fresco<br/>A Diario!</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Image (Now Animated!) */}
        <div className="lg:hidden w-full px-4 mt-4 mb-8 order-1 animate-float">
          <div className="bg-white border-3 border-brand-cream rounded-3xl overflow-hidden shadow-cartoon-cream transform rotate-2 mx-auto max-w-sm sm:max-w-md">
            <img 
              src="https://picsum.photos/800/600?random=99" 
              alt="Focaccia" 
              className="w-full h-56 md:h-64 object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;