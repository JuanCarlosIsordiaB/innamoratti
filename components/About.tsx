import React from 'react';
import { Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 border-t-3 border-brand-cream/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          
          {/* Comic Panel Images */}
          <div className="relative grid grid-cols-2 gap-3 md:gap-4 p-3 md:p-4 bg-brand-creamLight border-3 border-brand-wine rounded-3xl shadow-cartoon-cream transform -rotate-1 max-w-md mx-auto lg:max-w-none">
            <div className="col-span-2 bg-brand-wine h-6 md:h-8 w-24 md:w-32 absolute -top-3 md:-top-4 left-1/2 -translate-x-1/2 rounded-full border-3 border-brand-creamLight z-10 flex items-center justify-center">
                <div className="w-2 h-2 bg-brand-cream rounded-full mx-1"></div>
                <div className="w-2 h-2 bg-brand-cream rounded-full mx-1"></div>
            </div>
            
            <div className="aspect-square rounded-xl md:rounded-2xl border-2 border-brand-wine overflow-hidden relative group">
              <img 
                src="https://picsum.photos/400/400?random=10" 
                alt="Panadero" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="aspect-square rounded-xl md:rounded-2xl border-2 border-brand-wine overflow-hidden relative group bg-brand-cream flex items-center justify-center">
               <Heart className="w-12 h-12 md:w-16 md:h-16 text-brand-wine animate-pulse" fill="currentColor" />
            </div>
             <div className="aspect-square rounded-xl md:rounded-2xl border-2 border-brand-wine overflow-hidden relative group bg-brand-wine flex items-center justify-center">
               <span className="font-display text-brand-cream text-3xl md:text-4xl font-black">48h</span>
            </div>
            <div className="aspect-square rounded-xl md:rounded-2xl border-2 border-brand-wine overflow-hidden relative group">
              <img 
                src="https://picsum.photos/400/400?random=11" 
                alt="Café" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:pl-8 text-center lg:text-left">
            <h3 className="font-hand text-2xl md:text-3xl text-brand-wine font-bold mb-4 transform -rotate-2 inline-block bg-yellow-400 px-4 py-1 border-2 border-brand-wine shadow-cartoon-sm">
              Nuestra Historia
            </h3>
            <h2 className="font-display text-4xl md:text-6xl text-brand-cream mb-6 leading-none">
              Hecho con <br/> paciencia y alegría.
            </h2>
            
            <p className="font-sans text-brand-creamLight font-medium text-lg md:text-xl leading-relaxed mb-6">
              En Innamoratti, ¡no tenemos prisa! Nuestra masa toma una <span className="font-bold border-b-2 border-brand-cream border-dashed text-brand-cream">siesta de 48 horas</span> (fermentación) para lograr ese crujido perfecto.
            </p>
            <p className="font-sans text-brand-wine font-medium text-lg md:text-xl leading-relaxed bg-brand-creamLight p-6 rounded-2xl border-3 border-brand-cream shadow-cartoon-cream">
              "Fundamos este lugar porque amamos dos cosas: carbohidratos crujientes y café fuerte. Eso es todo. Ese es el secreto."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;