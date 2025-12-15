import React, { useState, useMemo } from 'react';
import { AI_TOOLS } from '../constants';
import { ToolCategory } from '../types';
import { Search, ExternalLink, ArrowUpRight } from 'lucide-react';

const ToolDirectory: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory>(ToolCategory.ALL);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = useMemo(() => {
    return AI_TOOLS.filter((tool) => {
      const matchesCategory = selectedCategory === ToolCategory.ALL || tool.category === selectedCategory;
      const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            tool.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 min-h-screen transition-colors duration-300">
      <div className="mb-12 border-b border-ink-200 pb-8">
        <h2 className="text-4xl font-serif font-bold text-ink-900 mb-2">Resource Library</h2>
        <p className="text-ink-500 text-lg">Curated tools for the modern AI workflow.</p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
        <div className="flex flex-wrap gap-2">
          {Object.values(ToolCategory).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-ink-900 text-paper shadow-md'
                  : 'bg-ink-50 text-ink-600 hover:bg-ink-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" size={18} />
          <input
            type="text"
            placeholder="Filter tools..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-paper border border-ink-200 rounded-md py-2 pl-10 pr-4 text-ink-900 focus:outline-none focus:ring-2 focus:ring-ink-900 placeholder-ink-400 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTools.map((tool) => (
          <div key={tool.id} className="group bg-paper border border-ink-200 rounded-lg p-6 hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                 <div className="w-12 h-12 rounded-full bg-ink-50 border border-ink-100 flex items-center justify-center text-xl font-serif font-bold text-ink-900 transition-colors">
                    {tool.name.charAt(0)}
                 </div>
                 <div>
                    <h3 className="font-bold text-ink-900 group-hover:text-primary-600 transition-colors">{tool.name}</h3>
                    <span className="text-xs text-ink-500">{tool.category}</span>
                 </div>
              </div>
            </div>
            
            <p className="text-sm text-ink-600 mb-6 flex-grow leading-relaxed">{tool.description}</p>
            
            <div className="mt-auto pt-4 border-t border-ink-50 flex items-center justify-between">
                <span className={`text-xs px-2 py-1 rounded font-semibold uppercase tracking-wider ${
                    tool.pricing === 'Paid' ? 'bg-red-50 text-red-700' :
                    tool.pricing === 'Freemium' ? 'bg-amber-50 text-amber-700' :
                    'bg-green-50 text-green-700'
                }`}>
                    {tool.pricing}
                </span>
                
                <a 
                    href={tool.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm font-medium text-ink-900 hover:text-primary-600 transition-colors"
                >
                    Open <ArrowUpRight size={16} />
                </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ToolDirectory;