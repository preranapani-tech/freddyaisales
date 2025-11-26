import React from 'react';
import { SectionId } from '../../types';

interface HeroProps {
    scrollTo: (id: SectionId) => void;
}

const Hero: React.FC<HeroProps> = ({ scrollTo }) => {
    return (
        <section id="hero" className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
            <div className="max-w-5xl mx-auto space-y-8 animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    <span className="text-xs font-bold text-white tracking-widest uppercase">Sales Companion 2.0</span>
                </div>
                <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 pb-4">
                    Freddy AI
                </h1>
                <p className="text-xl md:text-3xl text-slate-400 font-light max-w-2xl mx-auto">
                    Pro-grade intelligence.<br />
                    <span className="text-white font-medium">Uncomplicated.</span>
                </p>
                <div className="pt-12">
                    <button
                        onClick={() => scrollTo('pillars')}
                        className="px-10 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold text-lg transition-all hover:scale-105 shadow-[0_0_30px_rgba(37,99,235,0.5)]"
                    >
                        Start Pitching
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;