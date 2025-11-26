import React, { useState } from 'react';
import { CheckCircle, Mail, Loader2, Sparkles, X, Copy } from 'lucide-react';
import { Pillar } from '../../types';
import { PILLARS_DATA } from '../../constants';
import { generateEmailDraft } from '../../services/geminiService';

const EmailGenerator: React.FC<{ pillar: Pillar }> = ({ pillar }) => {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState<string | null>(null);

    const handleGenerate = async () => {
        setLoading(true);
        const result = await generateEmailDraft(pillar.title, pillar.points.map(p => p.title));
        setEmail(result);
        setLoading(false);
    };

    return (
        <div className="mt-8 w-full">
            {!email ? (
                <button
                    onClick={handleGenerate}
                    disabled={loading}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm font-bold text-blue-300 disabled:opacity-50 w-full justify-center md:w-auto mx-auto"
                >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
                    {loading ? "Thinking..." : `Draft ${pillar.title} Email`}
                </button>
            ) : (
                <div className="p-6 rounded-2xl bg-blue-950/30 border border-blue-500/30 text-left animate-fade-in-up">
                    <div className="flex justify-between items-start mb-4">
                        <h6 className="text-xs font-bold text-blue-300 uppercase flex items-center gap-2">
                            <Sparkles className="w-3 h-3" /> AI Generated Draft
                        </h6>
                        <button onClick={() => setEmail(null)} className="text-slate-500 hover:text-white">
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                    <p className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed font-light">{email}</p>
                    <div className="mt-4 flex justify-end">
                        <button
                            onClick={() => navigator.clipboard.writeText(email)}
                            className="text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg font-medium flex items-center gap-2 transition-colors"
                        >
                            <Copy className="w-3 h-3" /> Copy Text
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

const Pillars: React.FC = () => {
    return (
        <section id="pillars" className="py-32 px-4 md:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-24">
                    <h2 className="text-5xl font-bold text-white tracking-tighter">Core Advantage</h2>
                    <p className="text-2xl text-blue-400 mt-4">Three Pillars of Dominance</p>
                </div>
                <div className="space-y-32">
                    {PILLARS_DATA.map((pillar, idx) => (
                        <div key={pillar.id} className={`flex flex-col md:flex-row gap-12 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                            <div className="md:w-1/2 glass rounded-[2rem] p-12 flex flex-col items-center text-center justify-center">
                                <div className="mb-8 p-6 glass rounded-3xl">{pillar.icon}</div>
                                <h3 className="text-4xl font-bold text-white mb-4">{pillar.title}</h3>
                                <p className="text-xl text-slate-400 mb-6">{pillar.description}</p>
                                <EmailGenerator pillar={pillar} />
                            </div>
                            <div className="md:w-1/2 space-y-8">
                                <h4 className="text-3xl font-bold text-white">{pillar.headline}</h4>
                                <div className="space-y-6">
                                    {pillar.points.map((pt, i) => (
                                        <div key={i} className="p-6 rounded-2xl glass hover:bg-white/10 transition-colors">
                                            <h5 className="text-lg font-bold text-white mb-2 flex items-center gap-3">
                                                <CheckCircle className="w-5 h-5 text-blue-500" /> {pt.title}
                                            </h5>
                                            <p className="text-slate-400 pl-8">{pt.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pillars;