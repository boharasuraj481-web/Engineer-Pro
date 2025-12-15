import React from 'react';
import { Section } from './Section';
import { Button } from './Button';
import { Mail, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

export const Contact: React.FC = () => {
  return (
    <Section id="contact" title="Get In Touch" className="mb-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        
        {/* Info */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-6">Let's build something amazing together.</h3>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-slate-300">
              <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-emerald-500">
                <Mail size={20} />
              </div>
              <div>
                <div className="text-sm text-slate-500">Email</div>
                <div className="font-medium">{PERSONAL_INFO.email}</div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-emerald-500">
                <MapPin size={20} />
              </div>
              <div>
                <div className="text-sm text-slate-500">Location</div>
                <div className="font-medium">{PERSONAL_INFO.location}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form className="bg-slate-900 p-8 rounded-2xl border border-slate-800 space-y-6">
           <div className="grid grid-cols-2 gap-6">
             <div className="space-y-2">
               <label htmlFor="name" className="text-sm font-medium text-slate-300">Name</label>
               <input type="text" id="name" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all" placeholder="John Doe" />
             </div>
             <div className="space-y-2">
               <label htmlFor="email" className="text-sm font-medium text-slate-300">Email</label>
               <input type="email" id="email" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all" placeholder="john@example.com" />
             </div>
           </div>
           
           <div className="space-y-2">
             <label htmlFor="subject" className="text-sm font-medium text-slate-300">Subject</label>
             <input type="text" id="subject" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all" placeholder="Project Inquiry" />
           </div>
           
           <div className="space-y-2">
             <label htmlFor="message" className="text-sm font-medium text-slate-300">Message</label>
             <textarea id="message" rows={4} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all resize-none" placeholder="Tell me about your project..." />
           </div>

           <Button type="submit" className="w-full">Send Message</Button>
        </form>

      </div>
    </Section>
  );
};
