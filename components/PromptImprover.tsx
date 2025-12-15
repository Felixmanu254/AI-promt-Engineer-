import React, { useState } from 'react';
import { Sparkles, ArrowRight, Check, AlertCircle, Loader2, Copy } from 'lucide-react';
import { improveUserPrompt } from '../services/geminiService';
import { PromptImprovementResult } from '../types';

const PromptImprover: React.FC = () => {
  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PromptImprovementResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImprove = async () => {
    if (!inputPrompt.trim()) return;
    
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await improveUserPrompt(inputPrompt);
      setResult(data);
    } catch (err) {
      setError('Failed to improve prompt. Please check your API key.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 min-h-screen transition-colors duration-300">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif font-bold text-ink-900 mb-4">
            Workbench
        </h2>
        <p className="text-ink-500 text-lg max-w-2xl mx-auto">
          Test your prompts here. Our integrated AI will analyze your request and rewrite it using the best practices from the handbook.
        </p>
      </div>

      <div className="bg-paper border border-ink-200 rounded-xl shadow-lg overflow-hidden transition-colors duration-300">
        <div className="p-1 bg-ink-50 border-b border-ink-200 flex items-center gap-2 px-4 py-2">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        <div className="p-6 md:p-8 space-y-6">
            <div>
                <label className="block text-sm font-bold text-ink-900 uppercase tracking-wide mb-2">Draft Input</label>
                <textarea
                    value={inputPrompt}
                    onChange={(e) => setInputPrompt(e.target.value)}
                    placeholder="Describe what you want the AI to do..."
                    className="w-full h-32 bg-paper border border-ink-200 rounded-lg p-4 text-ink-900 focus:outline-none focus:ring-2 focus:ring-ink-900 transition-all resize-none placeholder-ink-300 font-sans"
                />
            </div>
            <div className="flex justify-end">
                <button
                    onClick={handleImprove}
                    disabled={isLoading || !inputPrompt.trim()}
                    className="flex items-center gap-2 bg-ink-900 hover:bg-ink-800 disabled:bg-ink-300 disabled:cursor-not-allowed text-paper px-8 py-3 rounded-md font-medium transition-all shadow-md"
                >
                    {isLoading ? (
                        <>
                           <Loader2 className="animate-spin" size={18} /> Processing...
                        </>
                    ) : (
                        <>
                           <Sparkles size={18} /> Enhance Prompt
                        </>
                    )}
                </button>
            </div>
        </div>
      </div>

      {error && (
        <div className="mt-6 bg-red-50 border border-red-200 text-red-800 p-4 rounded-lg flex items-center gap-3">
            <AlertCircle size={20} />
            {error}
        </div>
      )}

      {result && (
        <div className="mt-16 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-serif font-bold text-ink-900">Analysis Result</h3>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <div className="bg-primary-50/20 border border-primary-200 rounded-xl overflow-hidden shadow-sm">
                        <div className="bg-paper/50 px-6 py-3 border-b border-primary-100 flex items-center justify-between">
                            <span className="text-primary-800 font-bold text-sm uppercase tracking-wide flex items-center gap-2">
                                <Check size={16} /> Optimized Output
                            </span>
                            <button 
                                onClick={() => navigator.clipboard.writeText(result.improvedPrompt)}
                                className="text-primary-600 hover:text-primary-900 transition-colors p-1"
                                title="Copy"
                            >
                                <Copy size={16} />
                            </button>
                        </div>
                        <div className="p-6">
                            <pre className="whitespace-pre-wrap font-mono text-ink-800 text-sm leading-relaxed">
                                {result.improvedPrompt}
                            </pre>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                     <div className="bg-paper border border-ink-200 p-6 rounded-xl transition-colors duration-300">
                        <h4 className="text-xs font-bold text-ink-400 uppercase tracking-wide mb-3">Reasoning</h4>
                        <p className="text-ink-600 text-sm leading-relaxed mb-6 italic">"{result.explanation}"</p>
                        
                        <h4 className="text-xs font-bold text-ink-400 uppercase tracking-wide mb-3">Key Changes</h4>
                        <ul className="space-y-3">
                            {result.keyChanges.map((change, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-ink-700">
                                    <span className="text-primary-600 font-bold mt-0.5">•</span> {change}
                                </li>
                            ))}
                        </ul>
                     </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default PromptImprover;