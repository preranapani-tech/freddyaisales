import React, { useState, useEffect } from 'react';
import DynamicBackground from './components/DynamicBackground';
import Navbar from './components/Navbar';
import Hero from './components/Sections/Hero';
import Pillars from './components/Sections/Pillars';
import Research from './components/Sections/Research';
import Battle from './components/Sections/Battle';
import Dojo from './components/Sections/Dojo';
import { SectionId } from './types';

const App: React.FC = () => {
    const [activeSection, setActiveSection] = useState<SectionId>('hero');

    useEffect(() => {
        const handleScroll = () => {
            const sections: SectionId[] = ['hero', 'pillars', 'research', 'battle', 'dojo'];
            const scrollPosition = window.scrollY;
            const viewportHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;

            // Edge case: If user is at the very bottom of the page, activate the last section
            // This is important for short last sections that might not reach the center point
            if (scrollPosition + viewportHeight >= documentHeight - 50) {
                setActiveSection(sections[sections.length - 1]);
                return;
            }

            // Standard logic: Activate section that crosses the center of the viewport
            const triggerPoint = scrollPosition + (viewportHeight / 2);

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const top = element.offsetTop;
                    const height = element.offsetHeight;
                    
                    if (triggerPoint >= top && triggerPoint < top + height) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        // Run once on mount to set initial active section
        handleScroll();

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id: SectionId) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen text-slate-200 font-sans overflow-x-hidden relative">
            <DynamicBackground activeSection={activeSection} />
            
            <Navbar activeSection={activeSection} scrollTo={scrollTo} />

            <main className="relative z-10">
                <Hero scrollTo={scrollTo} />
                <Pillars />
                <Research />
                <Battle />
                <Dojo />
            </main>

            <footer className="py-20 text-center text-slate-600 text-xs border-t border-white/10 font-mono uppercase relative z-10">
                © 2025 Freshworks Sales Enablement • Internal Only
            </footer>
        </div>
    );
};

export default App;