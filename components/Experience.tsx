import React from 'react';
import { Section } from './Section';
import { EXPERIENCE } from '../constants';
import { Briefcase } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <Section id="experience" title="Career Trajectory" subtitle="My professional journey through the tech industry.">
      <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
        {EXPERIENCE.map((job, index) => (
          <div key={job.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            
            {/* Icon */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-700 bg-slate-900 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 group-hover:border-emerald-500 group-hover:text-emerald-400 transition-colors text-slate-500 z-10">
              <Briefcase size={18} />
            </div>
            
            {/* Card */}
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-sm hover:border-slate-700 transition-all">
              <div className="flex flex-col sm:flex-row justify-between mb-4">
                 <div>
                    <h3 className="font-bold text-white text-lg">{job.role}</h3>
                    <div className="text-emerald-500 font-medium">{job.company}</div>
                 </div>
                 <time className="font-mono text-sm text-slate-500 mt-1 sm:mt-0">{job.period}</time>
              </div>
              <ul className="space-y-2">
                {job.description.map((item, i) => (
                  <li key={i} className="text-slate-400 text-sm leading-relaxed flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-600 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
