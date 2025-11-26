import React from 'react';
import { SectionId } from '../types';

interface NavbarProps {
    activeSection: SectionId;
    scrollTo: (id: SectionId) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, scrollTo }) => {
    const sections: SectionId[] = ['hero', 'pillars', 'research', 'battle', 'dojo'];

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 glass shadow-2xl rounded-full px-6 py-3 flex items-center gap-6 hidden md:flex">
            {sections.map(id => (
                <button
                    key={id}
                    onClick={() => scrollTo(id)}
                    className={`text-xs font-bold uppercase tracking-widest transition-all ${activeSection === id ? 'text-white scale-110' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    {id}
                </button>
            ))}
            <div className="w-px h-4 bg-white/20" />
            <div className="text-xs font-bold text-blue-400">FREDDY AI</div>
        </nav>
    );
};

export default Navbar;