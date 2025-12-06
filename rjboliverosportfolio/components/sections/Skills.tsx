import React from 'react';
import SectionLayout from '../SectionLayout';
import { SKILLS } from '../../constants';

const Skills: React.FC = () => {
  return (
    <SectionLayout title="Skills & Competencies">
      <div className="grid md:grid-cols-2 gap-6">
        {SKILLS.map((skillGroup, idx) => (
            <div key={idx} className="bg-royal-800/40 rounded-xl p-6 border border-white/10 hover:border-gold-500/40 transition-colors">
                <h3 className="text-xl font-serif text-gold-400 mb-4 border-b border-white/10 pb-2">
                    {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, sIdx) => (
                        <span 
                            key={sIdx} 
                            className="px-3 py-1 bg-white/10 text-gray-200 text-sm rounded-full border border-white/5 hover:bg-gold-500/20 hover:text-gold-300 hover:border-gold-500/50 transition-all cursor-default"
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        ))}
      </div>
    </SectionLayout>
  );
};

export default Skills;