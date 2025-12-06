import React from 'react';
import SectionLayout from '../SectionLayout';
import { EDUCATION, RESEARCH_WORK } from '../../constants';
import { GraduationCap, ScrollText, Calendar, School } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <SectionLayout title="Educational Background">
        <div className="space-y-12">
            
            {/* Timeline Layout */}
            <div className="relative border-l-2 border-gold-500/30 ml-3 md:ml-6 pl-6 md:pl-10 space-y-10 py-2">
                {EDUCATION.map((edu, idx) => (
                    <div key={idx} className="relative group">
                        {/* Timeline Dot */}
                        <div className="absolute -left-[33px] md:-left-[49px] top-6 h-4 w-4 rounded-full border-2 border-gold-400 bg-royal-900 group-hover:bg-gold-400 transition-colors duration-300 shadow-[0_0_10px_rgba(250,204,21,0.5)]"></div>
                        
                        <div className="bg-royal-800/40 p-6 rounded-xl border border-white/5 hover:border-gold-500/30 transition-all duration-300 hover:transform hover:-translate-y-1 shadow-lg">
                            <div className="flex flex-col md:flex-row gap-4 md:items-start justify-between mb-2">
                                {/* Level Badge */}
                                <div className="order-2 md:order-1">
                                    <span className="inline-block px-3 py-1 bg-gold-600/20 text-gold-400 text-xs font-bold uppercase tracking-wider rounded border border-gold-500/20 mb-2">
                                        {edu.level}
                                    </span>
                                    <h3 className="text-xl md:text-2xl font-bold text-white leading-tight">
                                        {edu.school}
                                    </h3>
                                </div>
                                
                                {/* Year */}
                                <div className="order-1 md:order-2 flex items-center gap-2 text-gold-500/80 bg-black/20 px-3 py-1 rounded-full w-fit h-fit">
                                    <Calendar size={14} />
                                    <span className="font-mono text-sm">{edu.year}</span>
                                </div>
                            </div>

                            {/* Degree/Strand if available */}
                            {edu.degree && (
                                <div className="flex items-start gap-3 mt-3 text-gray-200">
                                    <GraduationCap className="w-5 h-5 text-gold-400 flex-shrink-0 mt-1" />
                                    <p className="text-base md:text-lg font-serif italic border-l-2 border-gold-500/20 pl-3">
                                        {edu.degree}
                                    </p>
                                </div>
                            )}

                            {/* Fallback Icon for levels without degree (JHS/Elem) just for visuals */}
                            {!edu.degree && (
                                <div className="flex items-center gap-3 mt-3 text-gray-400">
                                    <School className="w-4 h-4 text-gold-500/50" />
                                    <span className="text-sm italic">Basic Education Completion</span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Research Work Section */}
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-royal-800 to-royal-900 p-8 border border-gold-500/30 mt-8 group">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 p-8 bg-gold-400/10 rounded-full blur-2xl group-hover:bg-gold-400/20 transition-colors duration-500"></div>
                
                <h3 className="text-xl font-serif text-gold-400 mb-6 flex items-center gap-2 border-b border-gold-500/20 pb-2 w-fit">
                    <ScrollText className="w-6 h-6" /> Academic Research
                </h3>
                
                <div className="relative z-10 flex flex-col items-center text-center">
                    <span className="text-4xl text-gold-500/30 font-serif absolute -top-4 -left-2">"</span>
                    <blockquote className="text-lg md:text-2xl italic text-gray-100 font-serif leading-relaxed px-6">
                        {RESEARCH_WORK}
                    </blockquote>
                    <span className="text-4xl text-gold-500/30 font-serif absolute -bottom-8 -right-2">"</span>
                </div>
            </div>

        </div>
    </SectionLayout>
  );
};

export default Education;