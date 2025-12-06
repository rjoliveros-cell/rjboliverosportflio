import React from 'react';

interface SectionLayoutProps {
  title: string;
  children: React.ReactNode;
}

const SectionLayout: React.FC<SectionLayoutProps> = ({ title, children }) => {
  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-8 animate-fade-in-up">
      <div className="backdrop-blur-md bg-royal-900/80 border border-gold-400/30 rounded-2xl shadow-2xl p-6 md:p-10 text-white">
        <h2 className="text-3xl md:text-4xl font-serif text-gold-400 border-b-2 border-gold-500/50 pb-4 mb-8 text-center uppercase tracking-widest">
          {title}
        </h2>
        <div className="space-y-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default SectionLayout;