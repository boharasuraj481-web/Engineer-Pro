import React from 'react';
import { Section } from './Section';
import { PERSONAL_INFO } from '../constants';
import { User } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <Section id="about" title="About Me">
      <div className="flex flex-col md:flex-row items-center gap-12">
        {/* Abstract Profile Visual */}
        <div className="relative w-48 h-48 md:w-64 md:h-64 shrink-0 mx-auto md:mx-0">
          <div className="absolute inset-0 bg-emerald-500 rounded-full blur-[40px] opacity-20 animate-pulse" />
          <div className="relative w-full h-full bg-slate-900 border-2 border-slate-800 rounded-full flex items-center justify-center overflow-hidden shadow-2xl shadow-black/50">
             <User size={80} className="text-slate-600" />
          </div>
        </div>

        <div className="flex-1 space-y-6 text-center md:text-left">
          <p className="text-slate-300 text-lg leading-relaxed">
            {PERSONAL_INFO.about}
          </p>
          
          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto md:mx-0 pt-4">
            <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 hover:border-emerald-500/30 transition-colors">
               <div className="text-3xl font-bold text-white mb-1">8+</div>
               <div className="text-sm text-slate-500">Years Experience</div>
            </div>
            <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 hover:border-emerald-500/30 transition-colors">
               <div className="text-3xl font-bold text-white mb-1">50+</div>
               <div className="text-sm text-slate-500">Projects Completed</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
