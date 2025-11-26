import React, { useState } from 'react';
import { XCircle, CheckCircle, ChevronDown, ChevronUp, AlertTriangle, Quote } from 'lucide-react';
import { COMPETITORS_DATA, COMPARISON_DATA } from '../../constants';

const Battle: React.FC = () => {
    const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

    const toggleCard = (index: number) => {
        setExpandedIdx(expandedIdx === index ? null : index);
    };

    return (
        <section id="battle" className="py-32 px-4">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl font-bold text-white text-center mb-24">Kill Points</h2>
                <div className="grid md:grid-cols-3 gap-8 items-start">
                    {COMPETITORS_DATA.map((c, i) => {
                        const isExpanded = expandedIdx === i;
                        return (
                            <div 
                                key={i} 
                                onClick={() => toggleCard(i)}
                                className={`glass p-10 rounded-[2.5rem] cursor-pointer transition-all duration-500 ease-out border-white/5 hover:border-white/20 group relative overflow-hidden ${isExpanded ? 'bg-white/10 scale-105 shadow-[0_0_50px_rgba(255,255,255,0.1)] z-10' : 'hover:-translate-y-2'}`}
                            >
                                {/* Click indicator hint */}
                                <div className="absolute top-6 right-6 text-slate-600 group-hover:text-blue-400 transition-colors">
                                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                </div>

                                <h3 className="text-3xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{c.name}</h3>
                                <p className="text-slate-500 text-sm mb-8 uppercase tracking-wider">{c.tag}</p>
                                
                                <div className="space-y-6">
                                    <div>
                                        <div className="text-xs font-bold text-red-400 uppercase mb-2 flex gap-2">
                                            <XCircle className="w-4 h-4" /> Weakness
                                        </div>
                                        <p className="text-slate-300">{c.weak}</p>
                                    </div>
                                    <div className={`pt-6 border-t border-white/10 transition-colors ${isExpanded ? 'border-white/20' : ''}`}>
                                        <div className="text-xs font-bold text-green-400 uppercase mb-2 flex gap-2">
                                            <CheckCircle className="w-4 h-4" /> Kill Point
                                        </div>
                                        <p className="text-white font-medium">{c.kill}</p>
                                    </div>
                                </div>

                                {/* Expanded Content */}
                                <div className={`grid transition-all duration-500 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100 mt-8 pt-8 border-t border-white/10' : 'grid-rows-[0fr] opacity-0'}`}>
                                    <div className="overflow-hidden">
                                        <div className={`space-y-6 transform transition-all duration-500 delay-100 ${isExpanded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                                            <div>
                                                <div className="text-xs font-bold text-amber-400 uppercase mb-3 flex gap-2 items-center">
                                                    <AlertTriangle className="w-4 h-4" /> The Deep Dive
                                                </div>
                                                <p className="text-sm text-slate-300 leading-relaxed">
                                                    {c.deepDive}
                                                </p>
                                            </div>
                                            
                                            <div className="bg-black/30 rounded-xl p-4 border border-white/5">
                                                <div className="flex items-start gap-3 mb-2">
                                                    <Quote className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                                                    <p className="text-sm text-white italic">
                                                        {c.caseStudy.quote}
                                                    </p>
                                                </div>
                                                <div className="flex justify-between items-end mt-4 pl-7">
                                                    <div>
                                                        <div className="text-[10px] text-slate-500 uppercase tracking-widest">Case Study</div>
                                                        <div className="text-xs font-bold text-blue-300">{c.caseStudy.company}</div>
                                                    </div>
                                                    <div className="text-xs font-bold text-green-400 bg-green-900/30 px-2 py-1 rounded">
                                                        {c.caseStudy.result}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Comparison Table */}
                <div className="mt-24 animate-fade-in-up">
                    <h3 className="text-4xl font-bold text-white text-center mb-12">Head-to-Head</h3>
                    <div className="glass rounded-[2rem] overflow-hidden overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[700px]">
                            <thead>
                                <tr className="border-b border-white/10 bg-white/5">
                                    <th className="p-6 pl-8 text-xs font-bold text-slate-400 uppercase tracking-widest">Feature</th>
                                    <th className="p-6 text-xs font-bold text-blue-400 uppercase tracking-widest bg-blue-500/10 border-x border-blue-500/20">Freddy AI</th>
                                    <th className="p-6 text-xs font-bold text-slate-500 uppercase tracking-widest">Zendesk</th>
                                    <th className="p-6 pr-8 text-xs font-bold text-slate-500 uppercase tracking-widest">ServiceNow</th>
                                </tr>
                            </thead>
                            <tbody>
                                {COMPARISON_DATA.map((row, i) => (
                                    <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                                        <td className="p-6 pl-8 font-medium text-white group-hover:text-blue-200 transition-colors">{row.feature}</td>
                                        <td className="p-6 text-blue-100 font-bold bg-blue-500/5 border-x border-blue-500/10 shadow-[inset_0_0_20px_rgba(59,130,246,0.05)]">
                                            {row.freddy}
                                        </td>
                                        <td className="p-6 text-slate-400">{row.zendesk}</td>
                                        <td className="p-6 pr-8 text-slate-400">{row.servicenow}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Battle;