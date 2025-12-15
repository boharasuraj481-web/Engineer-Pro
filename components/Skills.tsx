import React, { useEffect, useRef } from 'react';
import { Section } from './Section';
import { SKILLS } from '../constants';

export const Skills: React.FC = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Animate the Card
          entry.target.classList.remove('opacity-0', 'translate-y-8');
          entry.target.classList.add('opacity-100', 'translate-y-0');
          
          // Animate the pills inside the card
          const pills = entry.target.querySelectorAll('.skill-pill');
          pills.forEach((pill, idx) => {
            const el = pill as HTMLElement;
            // Add a slight delay based on index for stagger effect
            setTimeout(() => {
              el.classList.remove('opacity-0', 'translate-y-4');
              el.classList.add('opacity-100', 'translate-y-0');
            }, 100 + (idx * 50)); // Start after card starts animating
          });

          // Stop observing once animated
          observerRef.current?.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe all card refs
    cardRefs.current.forEach((card) => {
      if (card) observerRef.current?.observe(card);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <Section title="Technical Arsenal" subtitle="The tools and technologies I use to bring ideas to life.">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {SKILLS.map((skillGroup, index) => (
          <div 
            key={skillGroup.category} 
            ref={(el) => { cardRefs.current[index] = el }}
            // Initial state: opacity-0 and translate-y-8
            className="opacity-0 translate-y-8 transition-all duration-700 ease-out bg-slate-900/50 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 hover:bg-slate-900"
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-800 pb-2">
              {skillGroup.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skillGroup.items.map((skill) => (
                <span 
                  key={skill} 
                  className="skill-pill opacity-0 translate-y-4 transition-all duration-500 ease-out px-3 py-1 bg-slate-800 text-slate-300 text-sm rounded-md font-medium border border-slate-700 hover:text-emerald-400 hover:border-emerald-500/50 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
