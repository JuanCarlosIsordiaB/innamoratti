import React, { useState } from 'react';
import { Sparkles, Loader2, MessageCircle } from 'lucide-react';
import { getPairingRecommendation } from '../services/geminiService';
import { PairingRecommendation, AiStatus } from '../types';

const AiConcierge: React.FC = () => {
  const [mood, setMood] = useState('');
  const [status, setStatus] = useState<AiStatus>(AiStatus.IDLE);
  const [recommendation, setRecommendation] = useState<PairingRecommendation | null>(null);

  const handleAskAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood.trim()) return;

    setStatus(AiStatus.LOADING);
    try {
      const result = await getPairingRecommendation(mood);
      setRecommendation(result);
      setStatus(AiStatus.SUCCESS);
    } catch (err) {
      setStatus(AiStatus.ERROR);
    }
  };

  return (
    <section id="concierge" className="py-16 md:py-24 bg-brand-wine relative overflow-hidden border-t-3 border-b-3 border-brand-wine">
      {/* Pattern Background */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#f9d6ac 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>

      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
        
        <div className="inline-flex items-center gap-2 bg-brand-cream border-2 border-brand-wine rounded-full px-4 md:px-6 py-2 mb-6 md:mb-8 shadow-cartoon-sm transform rotate-1">
          <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-brand-wine" />
          <span className="text-brand-wine font-bold uppercase tracking-wider text-xs md:text-sm">Bot Sommelier IA</span>
        </div>
        
        <h2 className="font-display text-4xl md:text-7xl text-brand-cream mb-4 md:mb-6 drop-shadow-md leading-tight">
          ¿Tienes hambre?
        </h2>
        <p className="font-sans text-brand-cream font-medium text-lg md:text-xl mb-8 md:mb-10 max-w-xl mx-auto bg-brand-wine/50 p-4 rounded-xl border-2 border-brand-cream/20">
          Cuéntale a nuestro chef robot cómo te sientes (ej. "Lunes con sueño", "Acabo de romper", "Viernes de fiesta"), ¡y nosotros lo arreglamos!
        </p>

        <form onSubmit={handleAskAi} className="max-w-lg mx-auto mb-12">
          <div className="flex flex-col sm:flex-row gap-4 relative">
            {/* Input bubble */}
            <div className="flex-1 relative">
                <input
                type="text"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                placeholder="Escribe tu mood aquí..."
                className="w-full bg-white border-3 border-brand-cream text-brand-wine placeholder-brand-wine/40 px-6 py-4 rounded-2xl font-bold text-lg focus:outline-none focus:border-yellow-400 focus:scale-105 transition-transform shadow-cartoon-sm"
                />
            </div>
            
            <button
              type="submit"
              disabled={status === AiStatus.LOADING || !mood}
              className="bg-yellow-400 text-brand-wine border-3 border-brand-cream px-8 py-4 rounded-2xl font-display font-black text-xl uppercase tracking-wider hover:bg-yellow-300 shadow-cartoon hover:shadow-none hover:translate-y-1 transition-all whitespace-nowrap disabled:opacity-50 disabled:translate-y-0 disabled:shadow-none w-full sm:w-auto"
            >
              {status === AiStatus.LOADING ? <Loader2 className="w-6 h-6 animate-spin mx-auto" /> : '¡DALE!'}
            </button>
          </div>
        </form>

        {status === AiStatus.SUCCESS && recommendation && (
          <div className="bg-white text-brand-wine p-2 rounded-[2rem] md:rounded-[2.5rem] border-3 border-brand-cream shadow-cartoon-lg transform rotate-1 animate-pop max-w-2xl mx-auto">
            <div className="bg-brand-creamLight rounded-[1.5rem] md:rounded-[2rem] border-2 border-brand-wine p-6 md:p-10 border-dashed">
                <div className="flex flex-col items-center mb-6">
                <div className="bg-brand-wine text-brand-cream p-3 rounded-full mb-2">
                    <MessageCircle className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <h3 className="font-hand text-2xl md:text-3xl font-bold">"¡Tengo un plan!"</h3>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-8">
                <div className="text-center bg-white p-4 rounded-xl border-2 border-brand-wine shadow-cartoon-sm transform -rotate-1 md:-rotate-2">
                    <span className="block text-xs uppercase tracking-widest font-bold text-brand-wine/60 mb-2">Come Esto</span>
                    <span className="font-display text-xl md:text-2xl font-black block text-brand-wine">{recommendation.focaccia}</span>
                </div>
                <div className="text-center bg-white p-4 rounded-xl border-2 border-brand-wine shadow-cartoon-sm transform rotate-1 md:rotate-2">
                    <span className="block text-xs uppercase tracking-widest font-bold text-brand-wine/60 mb-2">Bebe Esto</span>
                    <span className="font-display text-xl md:text-2xl font-black block text-brand-wine">{recommendation.coffee}</span>
                </div>
                </div>

                <div className="bg-brand-white/50 p-4 rounded-xl border-l-4 border-brand-wine text-left">
                <p className="font-sans text-brand-wine font-bold italic text-base md:text-lg leading-relaxed">
                    "{recommendation.reasoning}"
                </p>
                </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AiConcierge;