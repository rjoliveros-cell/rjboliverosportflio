import React, { useState } from 'react';
import { PERSONAL_INFO } from '../../constants';
import { Section } from '../../types';
import { User } from 'lucide-react';

interface HomeProps {
    onNavigate: (section: Section) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-4 animate-fade-in relative z-10">
      <div className="relative mb-8 group mx-auto z-20">
        {/* Animated Glow Effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-gold-400 to-yellow-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
        
        {/* Profile Image Container */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-gold-400 bg-royal-800 shadow-[0_0_30px_rgba(234,179,8,0.5)] mx-auto flex items-center justify-center">
             {!imgError ? (
               <img 
                 src="/profile.png" 
                 alt="Reiner Joseph B. Oliveros"
                 onError={() => setImgError(true)}
                 className="w-full h-full object-cover object-center transform transition-transform duration-500 group-hover:scale-105"
               />
             ) : (
               <div className="flex flex-col items-center justify-center text-gold-400 p-4">
                  <User size={48} className="mb-2 opacity-50" />
                  <p className="text-xs font-mono text-center leading-tight">
                    Image not found.<br/>
                    Save file as:<br/>
                    <strong className="text-white">/profile.png</strong>
                  </p>
               </div>
             )}
        </div>
      </div>
      
      <div className="backdrop-blur-sm bg-royal-900/60 p-8 rounded-2xl border border-gold-500/20 shadow-2xl max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-serif text-gold-400 mb-4 font-bold tracking-tight drop-shadow-lg">
          {PERSONAL_INFO.name}
        </h1>
        <h2 className="text-xl md:text-2xl text-gray-200 font-light mb-6 uppercase tracking-widest border-b border-gold-500/30 pb-4 inline-block">
          {PERSONAL_INFO.title}
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8 font-text text-lg shadow-black drop-shadow-md">
          Welcome to my professional portfolio. I am dedicated to fostering academic excellence 
          and operational efficiency in educational institutions through strong leadership 
          and social studies instruction.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
                onClick={() => onNavigate(Section.ABOUT)}
                className="px-8 py-3 bg-gold-500 hover:bg-gold-400 text-royal-900 font-bold rounded-full transition-all transform hover:scale-105 shadow-lg uppercase tracking-wide text-sm"
            >
                View Profile
            </button>
            <button 
                onClick={() => onNavigate(Section.CONTACT)}
                className="px-8 py-3 border-2 border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-royal-900 font-bold rounded-full transition-all transform hover:scale-105 uppercase tracking-wide text-sm"
            >
                Get In Touch
            </button>
        </div>
      </div>
    </div>
  );
};

export default Home;