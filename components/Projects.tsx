import React from 'react';
import { Section } from './Section';
import { PROJECTS } from '../constants';
import { Github, ExternalLink } from 'lucide-react';

export const Projects: React.FC = () => {
  return (
    <Section id="projects" title="Featured Work" subtitle="A selection of projects that demonstrate my passion for building.">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project) => (
          <div key={project.id} className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-emerald-500/50 transition-all hover:-translate-y-1">
            <div className="aspect-video w-full overflow-hidden relative">
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                 {project.github && (
                   <a href={project.github} className="p-3 bg-slate-800 rounded-full text-white hover:bg-emerald-500 transition-colors">
                     <Github size={20} />
                   </a>
                 )}
                 {project.link && (
                   <a href={project.link} className="p-3 bg-slate-800 rounded-full text-white hover:bg-emerald-500 transition-colors">
                     <ExternalLink size={20} />
                   </a>
                 )}
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-slate-400 text-sm mb-4 line-clamp-3 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="px-2 py-1 bg-slate-800 text-xs font-medium text-emerald-400 rounded">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
