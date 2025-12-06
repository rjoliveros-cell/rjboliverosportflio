import React from 'react';
import SectionLayout from '../SectionLayout';
import { PERSONAL_INFO } from '../../constants';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <SectionLayout title="Get In Touch">
      <div className="grid md:grid-cols-2 gap-12">
        
        {/* Contact Info */}
        <div className="space-y-8">
            <div className="space-y-6">
                <h3 className="text-2xl font-serif text-white">Contact Information</h3>
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-gold-400 rounded-lg text-royal-900">
                        <Mail size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gold-400 font-bold uppercase">Email</p>
                        <a href={`mailto:${PERSONAL_INFO.email}`} className="text-gray-300 hover:text-white transition-colors">{PERSONAL_INFO.email}</a>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="p-3 bg-gold-400 rounded-lg text-royal-900">
                        <Phone size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gold-400 font-bold uppercase">Phone</p>
                        <p className="text-gray-300">{PERSONAL_INFO.phone}</p>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="p-3 bg-gold-400 rounded-lg text-royal-900">
                        <MapPin size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gold-400 font-bold uppercase">Address</p>
                        <p className="text-gray-300">{PERSONAL_INFO.address}</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Contact Form Placeholder */}
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <h3 className="text-2xl font-serif text-white mb-4">Send a Message</h3>
            
            <div>
                <label className="block text-gold-400 text-sm mb-1">Name</label>
                <input type="text" className="w-full bg-royal-800/50 border border-gold-500/30 rounded-lg p-3 text-white focus:outline-none focus:border-gold-400 transition-colors" placeholder="Your Name" />
            </div>

            <div>
                <label className="block text-gold-400 text-sm mb-1">Email</label>
                <input type="email" className="w-full bg-royal-800/50 border border-gold-500/30 rounded-lg p-3 text-white focus:outline-none focus:border-gold-400 transition-colors" placeholder="your@email.com" />
            </div>

            <div>
                <label className="block text-gold-400 text-sm mb-1">Message</label>
                <textarea rows={4} className="w-full bg-royal-800/50 border border-gold-500/30 rounded-lg p-3 text-white focus:outline-none focus:border-gold-400 transition-colors" placeholder="How can I help you?"></textarea>
            </div>

            <button className="w-full py-3 bg-gold-500 hover:bg-gold-400 text-royal-900 font-bold rounded-lg transition-all shadow-lg transform hover:-translate-y-1">
                Send Message
            </button>
        </form>

      </div>
    </SectionLayout>
  );
};

export default Contact;