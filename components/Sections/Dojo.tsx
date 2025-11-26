import React, { useState } from 'react';
import { Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { generateSalesContent } from '../../services/geminiService';

const Dojo: React.FC = () => {
    const [queryInput, setQueryInput] = useState('');
    const [aiResponse, setAiResponse] = useState<string | null>(null);
    const [isTyping, setIsTyping] = useState(false);

    const handleAskAI = async () => {
        if (!queryInput.trim()) return;
        setIsTyping(true);
        setAiResponse(null);

        const response = await generateSalesContent(queryInput);
        
        setAiResponse(response);
        setIsTyping(false);
    };

    return (
        <section id="dojo" className="py-32 px-4">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-5xl font-bold text-white text-center mb-12">Ask Freddy AI</h2>
                <div className="glass rounded-[3rem] p-8">
                    <div className="space-y-8 mb-8 min-h-[200px]">
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <div className="glass rounded-2xl p-6 text-slate-200">
                                Hi! I'm trained on the Freshworks sales deck. Ask me to write an objection response, an email, or compare us to Zendesk.
                            </div>
                        </div>
                        {aiResponse && (
                            <div className="flex gap-4 animate-fade-in-up">
                                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                                    <Sparkles className="w-5 h-5 text-white" />
                                </div>
                                <div className="glass rounded-2xl p-6 text-white border border-blue-500/30 whitespace-pre-wrap">
                                    {aiResponse}
                                </div>
                            </div>
                        )}
                        {isTyping && (
                            <div className="flex gap-2 text-slate-500 ml-14">
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Freddy is thinking...
                            </div>
                        )}
                    </div>
                    <div className="p-2 bg-black/40 rounded-full border border-white/10 flex gap-2">
                        <input
                            value={queryInput}
                            onChange={(e) => setQueryInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
                            placeholder="Ex: Draft a response to a prospect who says Zendesk is cheaper..."
                            className="flex-1 bg-transparent border-none focus:ring-0 text-white px-6 py-3 outline-none"
                        />
                        <button
                            onClick={handleAskAI}
                            className="p-3 bg-white text-black rounded-full hover:bg-blue-50"
                        >
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Dojo;