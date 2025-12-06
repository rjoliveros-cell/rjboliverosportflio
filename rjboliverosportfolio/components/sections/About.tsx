import React from 'react';
import SectionLayout from '../SectionLayout';
import { PERSONAL_INFO } from '../../constants';
import { User, Flag, Heart, Globe } from 'lucide-react';

const About: React.FC = () => {
  return (
    <SectionLayout title="About Me">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <h3 className="text-2xl font-serif text-gold-400 mb-2">Professional Profile</h3>
          <p className="text-lg leading-relaxed text-gray-200 text-justify">
            {PERSONAL_INFO.profile}
          </p>
        </div>
        
        <div className="bg-royal-800/50 p-6 rounded-xl border border-gold-500/20 h-fit">
          <h3 className="text-xl font-serif text-gold-400 mb-4 border-b border-gold-500/30 pb-2">Personal Details</h3>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-gray-300">
              <User className="text-gold-400 w-5 h-5" />
              <span><strong className="text-white">Born:</strong> {PERSONAL_INFO.details.birthday}</span>
            </li>
            <li className="flex items-center gap-3 text-gray-300">
              <Flag className="text-gold-400 w-5 h-5" />
              <span><strong className="text-white">Citizenship:</strong> {PERSONAL_INFO.details.citizenship}</span>
            </li>
            <li className="flex items-center gap-3 text-gray-300">
              <Heart className="text-gold-400 w-5 h-5" />
              <span><strong className="text-white">Status:</strong> {PERSONAL_INFO.details.civilStatus}</span>
            </li>
            <li className="flex items-center gap-3 text-gray-300">
              <Globe className="text-gold-400 w-5 h-5" />
              <span><strong className="text-white">Language:</strong> {PERSONAL_INFO.details.languages}</span>
            </li>
          </ul>
        </div>
      </div>
    </SectionLayout>
  );
};

export default About;