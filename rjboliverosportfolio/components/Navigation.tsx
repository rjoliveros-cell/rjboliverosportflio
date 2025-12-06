import React, { useState } from 'react';
import { Section } from '../types';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  activeSection: Section;
  setActiveSection: (section: Section) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeSection, setActiveSection }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = Object.values(Section);

  const handleNavClick = (item: Section) => {
    setActiveSection(item);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-lg bg-royal-900/90 border-b border-gold-500/30 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 cursor-pointer" onClick={() => handleNavClick(Section.HOME)}>
             {/* Logo / Initials */}
             <div className="w-12 h-12 rounded-full border-2 border-gold-400 flex items-center justify-center bg-royal-800">
                <span className="text-gold-400 font-serif font-bold text-xl">RO</span>
             </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => handleNavClick(item)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 font-serif tracking-wide
                    ${activeSection === item 
                      ? 'text-royal-900 bg-gold-400 shadow-[0_0_15px_rgba(250,204,21,0.5)]' 
                      : 'text-gray-300 hover:text-gold-400 hover:bg-royal-800'
                    }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gold-400 hover:text-white hover:bg-royal-800 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-royal-900 border-b border-gold-500/30">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium font-serif
                  ${activeSection === item 
                    ? 'text-royal-900 bg-gold-400' 
                    : 'text-gray-300 hover:text-gold-400 hover:bg-royal-800'
                  }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;