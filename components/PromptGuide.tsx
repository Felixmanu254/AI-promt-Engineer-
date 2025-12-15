import React, { useState } from 'react';
import { BOOK_CHAPTERS, AI_TOOLS } from '../constants';
import { ChevronRight, Menu, CheckCircle2, XCircle, Award, ExternalLink } from 'lucide-react';

const PromptGuide: React.FC = () => {
  const [activeChapterId, setActiveChapterId] = useState(BOOK_CHAPTERS[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const activeChapter = BOOK_CHAPTERS.find(c => c.id === activeChapterId) || BOOK_CHAPTERS[0];

  const recommendedTools = activeChapter.recommendedTools 
    ? AI_TOOLS.filter(t => activeChapter.recommendedTools?.includes(t.id))
    : [];

  return (
    <div className="flex min-h-screen">
      
      {/* Mobile Sidebar Toggle */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
         <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="bg-ink-900 text-paper p-4 rounded-full shadow-xl hover:bg-ink-800 transition-colors"
         >
            <Menu size={24} />
         </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-80 bg-paper/95 backdrop-blur-md border-r border-ink-200 transform transition-transform duration-300 ease-in-out
        md:translate-x-0 md:static md:h-[calc(100vh-80px)] md:sticky md:top-20 overflow-y-auto
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-8">
          <h3 className="font-serif font-bold text-ink-900 text-xl mb-8 tracking-tight">Table of Contents</h3>
          <div className="space-y-2">
            {BOOK_CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                onClick={() => {
                    setActiveChapterId(chapter.id);
                    setIsSidebarOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full text-left px-4 py-4 rounded-lg text-sm font-medium transition-all duration-200 border border-transparent ${
                  activeChapterId === chapter.id
                    ? 'bg-paper text-primary-600 shadow-md border-ink-100 translate-x-1 ring-1 ring-ink-100'
                    : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900'
                }`}
              >
                {chapter.title}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8 md:py-12 md:px-8">
        <article className="bg-paper rounded-2xl shadow-sm border border-ink-100 p-8 md:p-16 min-h-[80vh] transition-colors duration-300">
            
            {/* Chapter Header */}
            <header className="mb-16 border-b border-ink-100 pb-10">
                <div className="flex items-center gap-3 text-primary-600 font-bold tracking-widest text-xs uppercase mb-4">
                    <span className="w-8 h-0.5 bg-primary-600"></span>
                    Module {BOOK_CHAPTERS.indexOf(activeChapter) + 1}
                </div>
                <h1 className="text-4xl md:text-5xl font-serif font-black text-ink-900 mb-6 leading-[1.1]">
                    {activeChapter.title}
                </h1>
                <p className="text-xl text-ink-500 font-light font-serif italic">
                    {activeChapter.subtitle}
                </p>
            </header>

            {/* Content Sections */}
            <div className="space-y-24">
                {activeChapter.content.map((section, index) => (
                    <section key={index} className="relative group">
                        <div className="flex items-baseline gap-4 mb-6">
                             <span className="text-ink-200 font-serif font-bold text-5xl opacity-50 group-hover:text-primary-100 transition-colors">0{index + 1}</span>
                             <h2 className="text-2xl md:text-3xl font-serif font-bold text-ink-800 m-0">
                                {section.heading}
                            </h2>
                        </div>
                        
                        <p className="text-ink-700 leading-relaxed text-lg mb-8">
                            {section.text}
                        </p>
                        
                        {/* Comparison Card */}
                        {(section.basicPrompt || section.expertPrompt) && (
                            <div className="grid md:grid-cols-2 gap-6 my-10">
                                {/* Basic */}
                                <div className="bg-red-50/10 border border-red-100/20 rounded-xl p-6 relative hover:shadow-sm transition-shadow">
                                    <div className="absolute -top-3 left-6 bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide flex items-center gap-1">
                                        <XCircle size={12} /> Basic Prompt
                                    </div>
                                    <div className="mt-2 font-mono text-sm text-ink-800 whitespace-pre-wrap leading-relaxed">
                                        "{section.basicPrompt}"
                                    </div>
                                </div>

                                {/* Expert */}
                                <div className="bg-green-50/10 border border-green-100/20 rounded-xl p-6 relative shadow-sm hover:shadow-md transition-shadow ring-1 ring-green-500/10">
                                    <div className="absolute -top-3 left-6 bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide flex items-center gap-1">
                                        <CheckCircle2 size={12} /> Expert Prompt
                                    </div>
                                    <div className="mt-2 font-mono text-sm text-ink-900 font-medium whitespace-pre-wrap leading-relaxed">
                                        "{section.expertPrompt}"
                                    </div>
                                </div>
                            </div>
                        )}

                        {section.tip && (
                            <div className="bg-blue-50/10 border-l-4 border-primary-500 p-6 rounded-r-lg my-8">
                                <h4 className="font-bold text-primary-900 mb-2 text-sm uppercase tracking-wide flex items-center gap-2">
                                    <Award size={16} /> Pro Tip
                                </h4>
                                <p className="text-primary-800 text-base leading-relaxed">{section.tip}</p>
                            </div>
                        )}
                    </section>
                ))}
            </div>

            {/* Recommended Tools Section */}
            {recommendedTools.length > 0 && (
                <div className="mt-24 pt-10 border-t border-ink-100">
                    <h3 className="font-serif font-bold text-2xl text-ink-900 mb-2">Recommended Tools</h3>
                    <p className="text-ink-500 mb-8">The best software for applying the concepts in this module.</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {recommendedTools.map((tool) => (
                            <a 
                                key={tool.id}
                                href={tool.url} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="flex items-center gap-3 p-4 rounded-lg border border-ink-200 bg-paper hover:bg-ink-50 transition-all group hover:-translate-y-1 hover:shadow-sm"
                            >
                                <div className="w-10 h-10 rounded-full bg-ink-100 flex items-center justify-center text-lg font-serif font-bold text-ink-700 group-hover:bg-primary-100 group-hover:text-primary-700 transition-colors">
                                    {tool.name.charAt(0)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-bold text-ink-900 text-sm truncate group-hover:text-primary-700 transition-colors">{tool.name}</h4>
                                    <p className="text-xs text-ink-500 truncate">{tool.category}</p>
                                </div>
                                <ExternalLink size={14} className="text-ink-400 group-hover:text-primary-500 flex-shrink-0" />
                            </a>
                        ))}
                    </div>
                </div>
            )}

            {/* Motivational Footer */}
            <div className="mt-24 bg-gradient-to-br from-ink-900 to-ink-800 text-paper p-12 rounded-2xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 bg-primary-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                <div className="relative z-10 text-center max-w-2xl mx-auto">
                    <Award className="w-12 h-12 text-yellow-400 mx-auto mb-6 drop-shadow-lg" />
                    <p className="text-xl md:text-2xl font-serif font-medium leading-relaxed italic text-ink-100">
                        "{activeChapter.motivation}"
                    </p>
                    <div className="mt-10 flex justify-center">
                         {BOOK_CHAPTERS.indexOf(activeChapter) < BOOK_CHAPTERS.length - 1 ? (
                             <button
                                onClick={() => {
                                    const idx = BOOK_CHAPTERS.indexOf(activeChapter);
                                    setActiveChapterId(BOOK_CHAPTERS[idx + 1].id);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className="inline-flex items-center gap-2 bg-paper text-ink-900 px-8 py-3 rounded-full font-bold hover:bg-ink-50 hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                             >
                                Continue to Next Module <ChevronRight size={18} />
                             </button>
                         ) : (
                             <button
                                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                                className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-3 rounded-full font-bold hover:bg-primary-500 hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                             >
                                Return to Start
                             </button>
                         )}
                    </div>
                </div>
            </div>

        </article>
      </main>
    </div>
  );
};

export default PromptGuide;