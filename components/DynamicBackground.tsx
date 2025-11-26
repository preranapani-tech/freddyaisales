import React from 'react';
import { SectionId } from '../types';

interface DynamicBackgroundProps {
    activeSection: SectionId;
}

const gradients: Record<string, string> = {
    hero: "from-black via-blue-950 to-black",
    pillars: "from-black via-indigo-950 to-black",
    research: "from-black via-emerald-950 to-black",
    battle: "from-black via-red-950 to-black",
    dojo: "from-black via-slate-900 to-black"
};

const DynamicBackground: React.FC<DynamicBackgroundProps> = ({ activeSection }) => {
    return (
        <div className={`fixed inset-0 z-0 bg-gradient-to-b ${gradients[activeSection] || gradients.hero} transition-colors duration-[2000ms]`}>
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />
        </div>
    );
};

export default DynamicBackground;