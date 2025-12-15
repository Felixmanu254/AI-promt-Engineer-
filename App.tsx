import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import PromptGuide from './components/PromptGuide';
import ToolDirectory from './components/ToolDirectory';
import PromptImprover from './components/PromptImprover';
import ResourcesList from './components/ResourcesList';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [isDark, setIsDark] = useState(false);

  // Initialize theme from system preference
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
    }
  }, []);

  // Update DOM when theme changes
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Scroll to top when view changes
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="min-h-screen bg-ink-50 bg-subtle-mesh text-ink-900 flex flex-col font-sans selection:bg-primary-100 selection:text-primary-900 transition-colors duration-300">
      <Navbar 
        currentView={currentView} 
        setView={setCurrentView} 
        isDark={isDark}
        toggleTheme={toggleTheme}
      />
      
      <main className="flex-grow flex flex-col">
        {currentView === 'home' && (
            <Hero 
                onGetStarted={() => setCurrentView('guide')} 
                onExploreTools={() => setCurrentView('tools')}
            />
        )}
        
        {currentView === 'guide' && (
            <div className="animate-fade-in flex-grow">
                <PromptGuide />
            </div>
        )}

        {currentView === 'tools' && (
            <div className="animate-fade-in flex-grow">
                <ToolDirectory />
            </div>
        )}
        
        {currentView === 'resources' && (
            <div className="animate-fade-in flex-grow">
                <ResourcesList />
            </div>
        )}

        {currentView === 'improver' && (
            <div className="animate-fade-in flex-grow">
                <PromptImprover />
            </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;