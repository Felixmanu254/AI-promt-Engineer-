import React from 'react';
import { ChevronRight, Star } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
  onExploreTools: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted, onExploreTools }) => {
  return (
    <div className="bg-gradient-to-b from-paper to-ink-50 min-h-[calc(100vh-80px)] flex flex-col justify-center relative overflow-hidden transition-colors duration-300">
        {/* Subtle decorative elements for depth */}
        <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-primary-50/40 to-transparent skew-x-12 translate-x-20 z-0 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[30%] h-[50%] bg-gradient-to-tr from-ink-100/30 to-transparent rounded-full blur-3xl z-0 pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto px-6 relative z-10 py-20">
            <div className="inline-flex items-center gap-2 bg-paper border border-ink-200 px-3 py-1 rounded-full shadow-sm mb-8 animate-fade-in">
                <Star size={12} className="text-yellow-500 fill-yellow-500" />
                <span className="text-xs font-bold tracking-widest text-ink-600 uppercase">Updated for Gemini 2.5 & GPT-4o</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-black text-ink-900 leading-[1.1] mb-8 drop-shadow-sm transition-colors duration-300">
                The Definitive Guide to <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-700 to-primary-900">
                    Prompt Engineering
                </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-ink-600 font-light leading-relaxed max-w-2xl mb-12 transition-colors duration-300">
                Stop guessing. Start engineering. <br/>
                A professional manual for extracting reliable, high-quality outputs from Artificial Intelligence models.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
                <button 
                    onClick={onGetStarted}
                    className="group px-8 py-4 bg-ink-900 text-paper text-lg font-medium rounded-lg hover:bg-primary-900 transition-all shadow-lg shadow-ink-200 flex items-center justify-center gap-2"
                >
                    Read the Handbook <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </button>
                <button 
                    onClick={onExploreTools}
                    className="px-8 py-4 bg-paper border border-ink-200 text-ink-900 text-lg font-medium rounded-lg hover:bg-ink-50 hover:border-ink-300 transition-all shadow-sm"
                >
                    Browse Tool Directory
                </button>
            </div>

            <div className="mt-24 pt-10 border-t border-ink-200/60 grid grid-cols-2 md:grid-cols-4 gap-8 transition-colors duration-300">
                <div>
                    <span className="block text-3xl font-serif font-bold text-ink-900">14+</span>
                    <span className="text-sm text-ink-500">Professional Modules</span>
                </div>
                <div>
                    <span className="block text-3xl font-serif font-bold text-ink-900">55+</span>
                    <span className="text-sm text-ink-500">Tools Curated</span>
                </div>
                <div>
                    <span className="block text-3xl font-serif font-bold text-ink-900">100%</span>
                    <span className="text-sm text-ink-500">Free & Open Source</span>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Hero;