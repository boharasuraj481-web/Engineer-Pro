import React from 'react';

interface SectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ id, title, subtitle, children, className = '' }) => {
  return (
    <section id={id} className={`py-20 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto ${className}`}>
      {(title || subtitle) && (
        <div className="mb-16 text-center">
          {title && (
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              {subtitle}
            </p>
          )}
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-6 rounded-full" />
        </div>
      )}
      {children}
    </section>
  );
};
