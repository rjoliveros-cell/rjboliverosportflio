import React from 'react';
import SectionLayout from '../SectionLayout';
import { WORK_EXPERIENCE, LEADERSHIP } from '../../constants';
import { Briefcase, Users } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <SectionLayout title="Professional Experience">
      
      <div className="mb-12">
        <h3 className="text-2xl font-serif text-white mb-6 flex items-center gap-2">
            <Briefcase className="text-gold-400" /> Work History
        </h3>
        <div className="space-y-8 border-l-2 border-gold-500/30 ml-4 pl-8 relative">
            {WORK_EXPERIENCE.map((job) => (
            <div key={job.id} className="relative group">
                {/* Timeline dot */}
                <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-royal-900 bg-gold-400 group-hover:scale-125 transition-transform"></div>
                
                <div className="bg-royal-800/40 p-6 rounded-lg hover:bg-royal-800/60 transition-colors border border-transparent hover:border-gold-500/30">
                    <span className="inline-block px-3 py-1 bg-gold-500/20 text-gold-400 text-sm font-bold rounded-full mb-2 border border-gold-500/50">
                        {job.period}
                    </span>
                    <h4 className="text-xl font-bold text-white mb-1">{job.role}</h4>
                    <h5 className="text-lg text-gray-300 italic mb-4">{job.company}</h5>
                    
                    {job.details && job.details.length > 0 && (
                        <ul className="list-disc list-inside text-gray-300 space-y-1 text-sm md:text-base pl-2">
                            {job.details.map((detail, idx) => (
                                <li key={idx}>{detail}</li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
            ))}
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-serif text-white mb-6 flex items-center gap-2">
            <Users className="text-gold-400" /> Leadership & Affiliations
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
            {LEADERSHIP.map((item, idx) => (
                <div key={idx} className="bg-royal-800/40 p-4 rounded-lg border-l-4 border-gold-400">
                    <h4 className="font-bold text-white text-sm">{item.role}</h4>
                    <p className="text-gray-300 text-xs mt-1">{item.organization}</p>
                    <p className="text-gold-500 text-xs mt-2 text-right font-mono">{item.year}</p>
                </div>
            ))}
        </div>
      </div>

    </SectionLayout>
  );
};

export default Experience;