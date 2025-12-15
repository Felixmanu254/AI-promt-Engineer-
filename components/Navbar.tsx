import React from 'react';
import { ViewState } from '../types';
import { Book, Compass, Grid, PenTool, Library, Moon, Sun } from 'lucide-react';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isDark: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, isDark, toggleTheme }) => {
  return (
    <nav className="sticky top-0 z-50 bg-paper/95 backdrop-blur-sm border-b border-ink-200 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Brand */}
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => setView('home')}
          >
            <div className="w-10 h-10 bg-ink-900 text-paper flex items-center justify-center rounded-sm transition-colors duration-300">
              <span className="font-serif font-bold text-xl">Ai</span>
            </div>
            <div>
              <h1 className="font-serif font-bold text-lg text-ink-900 leading-tight group-hover:text-primary-600 transition-colors">
                The Handbook
              </h1>
              <p className="text-xs text-ink-500 font-sans tracking-wide">Prompt Engineering Guide</p>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1 items-center">
            <NavButton 
              active={currentView === 'home'} 
              onClick={() => setView('home')} 
              icon={<Compass size={16} />} 
              label="Overview" 
            />
            <NavButton 
              active={currentView === 'guide'} 
              onClick={() => setView('guide')} 
              icon={<Book size={16} />} 
              label="Read Guide" 
            />
            <NavButton 
              active={currentView === 'tools'} 
              onClick={() => setView('tools')} 
              icon={<Grid size={16} />} 
              label="Tools" 
            />
            <NavButton 
              active={currentView === 'resources'} 
              onClick={() => setView('resources')} 
              icon={<Library size={16} />} 
              label="Resources" 
            />
            <NavButton 
              active={currentView === 'improver'} 
              onClick={() => setView('improver')} 
              icon={<PenTool size={16} />} 
              label="Playground" 
            />
            
            <div className="w-px h-6 bg-ink-200 mx-2"></div>
            
            <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-ink-500 hover:bg-ink-100 hover:text-ink-900 transition-colors"
                title="Toggle Theme"
            >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          {/* Mobile Nav */}
          <div className="md:hidden flex gap-2 items-center">
            <button onClick={toggleTheme} className="p-2 text-ink-600">
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => setView('guide')} className="p-2 text-ink-600">
                <Book size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavButton = ({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
      active
        ? 'bg-ink-900 text-paper shadow-sm'
        : 'text-ink-500 hover:bg-ink-50 hover:text-ink-900'
    }`}
  >
    {icon}
    {label}
  </button>
);

export default Navbar;