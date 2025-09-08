import React from 'react';

const Section = ({ title, children, className = '' }) => {
  return (
    <section className={`mb-8 section-compact ${className}`}>
      <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-primary-500 text-print-lg">
        {title}
      </h2>
      {children}
    </section>
  );
};

export default Section;
