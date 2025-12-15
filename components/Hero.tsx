import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { Button } from './Button';
import { PERSONAL_INFO } from '../constants';

export const Hero: React.FC = () => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - navHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-slate-950">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-emerald-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10">
            <span className="text-emerald-400 text-sm font-medium tracking-wide uppercase">Available for Hire</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-8">
          Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">Fast</span>.<br />
          Scale <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">Smart</span>.
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-slate-400 leading-relaxed">
          I'm <span className="text-white font-semibold">{PERSONAL_INFO.name}</span>, a {PERSONAL_INFO.title}. 
          {PERSONAL_INFO.tagline}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" onClick={scrollToProjects}>
            View Work <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button variant="secondary" size="lg">
            Download CV <Download className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};
