import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Home from './components/sections/Home';
import About from './components/sections/About';
import Philosophy from './components/sections/Philosophy';
import Experience from './components/sections/Experience';
import Education from './components/sections/Education';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';
import { Section } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>(Section.HOME);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const renderSection = () => {
    switch (activeSection) {
      case Section.HOME:
        return <Home onNavigate={setActiveSection} />;
      case Section.ABOUT:
        return <About />;
      case Section.PHILOSOPHY:
        return <Philosophy />;
      case Section.EXPERIENCE:
        return <Experience />;
      case Section.EDUCATION:
        return <Education />;
      case Section.SKILLS:
        return <Skills />;
      case Section.CONTACT:
        return <Contact />;
      default:
        return <Home onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className={`min-h-screen relative font-sans transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Background Layer with 8K Lotus Flower */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{
          // Using a high-quality lotus image from unsplash as placeholder for the "8k" request
          backgroundImage: `url('https://images.unsplash.com/photo-1591206369811-4eeb2f04bc95?q=80&w=2560&auto=format&fit=crop')` 
        }}
      />
      
      {/* Overlay to create "Low Transparency" feel and ensure text readability */}
      <div className="fixed inset-0 z-0 bg-royal-900/80 mix-blend-multiply" />
      <div className="fixed inset-0 z-0 bg-black/40" />

      {/* Content Layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
        
        <main className="flex-grow py-8 px-4 overflow-y-auto">
          {renderSection()}
        </main>
        
        <footer className="text-center py-6 text-gold-500/60 text-sm font-serif backdrop-blur-sm bg-black/20">
          <p>© {new Date().getFullYear()} Reiner Joseph B. Oliveros. All Rights Reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;