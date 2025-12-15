import React from 'react';
import { USEFUL_RESOURCES } from '../constants';
import { ExternalLink, BookOpen, Layers, Video, FileText } from 'lucide-react';

const ResourcesList: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
        case 'Guide': return <BookOpen size={20} />;
        case 'Library': return <Layers size={20} />;
        case 'Course': return <Video size={20} />;
        default: return <FileText size={20} />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 min-h-screen">
      <div className="mb-12 border-b border-ink-200 pb-8 text-center md:text-left">
        <h2 className="text-4xl font-serif font-bold text-ink-900 mb-4">External Resources</h2>
        <p className="text-ink-500 text-lg max-w-2xl">
            A curated list of official documentation, community libraries, and courses to deepen your prompt engineering expertise.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {USEFUL_RESOURCES.map((resource) => (
          <a 
            key={resource.id} 
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-paper border border-ink-200 rounded-xl p-8 hover:shadow-xl hover:border-primary-200 transition-all duration-300 flex flex-col h-full hover:-translate-y-1 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity text-primary-500">
                <ExternalLink size={20} />
            </div>

            <div className="flex items-center gap-3 mb-6">
                 <div className="w-10 h-10 rounded-lg bg-ink-50 border border-ink-100 flex items-center justify-center text-ink-700 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                    {getIcon(resource.type)}
                 </div>
                 <span className="text-xs font-bold uppercase tracking-wider text-ink-400 border border-ink-100 px-2 py-0.5 rounded-full">
                    {resource.type}
                 </span>
            </div>
            
            <h3 className="font-bold text-xl text-ink-900 mb-3 group-hover:text-primary-700 transition-colors">
                {resource.title}
            </h3>
            
            <p className="text-ink-600 leading-relaxed mb-4">
                {resource.description}
            </p>
            
            <div className="mt-auto pt-4 flex items-center text-primary-600 text-sm font-medium opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                Visit Resource &rarr;
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ResourcesList;