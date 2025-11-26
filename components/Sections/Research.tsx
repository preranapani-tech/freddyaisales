import React from 'react';
import { BookOpen } from 'lucide-react';

const Research: React.FC = () => {
    const stats = [
        { val: "248%", l: "ROI" },
        { val: "$124k", l: "Savings" },
        { val: "85%", l: "FCR Rate" },
        { val: "50%", l: "Faster Res" }
    ];

    return (
        <section id="research" className="py-32 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="glass rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden">
                    <h3 className="text-3xl font-bold text-white mb-12">The ROI Reality</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                        {stats.map((s, i) => (
                            <div key={i} className="text-center">
                                <div className="text-5xl font-bold text-white mb-2">{s.val}</div>
                                <div className="text-xs font-bold text-blue-500 uppercase tracking-widest">{s.l}</div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-12 pt-8 border-t border-white/10 flex items-center gap-3 text-xs text-slate-500 font-mono">
                        <BookOpen className="w-4 h-4" /> SOURCES: TOTAL EXPERT CASE STUDY • BENCHMARK REPORT 2025
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Research;