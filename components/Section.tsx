import React from 'react';

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  bgColor?: 'white' | 'silver' | 'primary' | 'black' | 'transparent' | 'charcoal' | 'beige';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  addHeaderSpace?: boolean;
}

const Section: React.FC<SectionProps> = ({ 
  id, 
  className = '', 
  children, 
  bgColor = 'white',
  padding = 'lg',
  addHeaderSpace = false
}) => {
  const colors = {
    white: 'bg-white text-charcoal',
    silver: 'bg-silver text-charcoal',
    beige: 'bg-silver text-charcoal',
    primary: 'bg-primary text-charcoal',
    black: 'bg-charcoal text-white',
    charcoal: 'bg-charcoal text-white',
    transparent: 'bg-transparent'
  };

  const paddings = {
    none: '',
    sm: 'py-12 md:py-16',
    md: 'py-20 md:py-24',
    lg: 'py-20 md:py-28'
  };

  // Ensure enough space for fixed header without gaps
  const headerSpacing = addHeaderSpace ? 'pt-32 md:pt-44' : '';

  return (
    <section
      id={id}
      className={`${colors[bgColor]} ${paddings[padding]} ${headerSpacing} ${className} relative w-full`}
    >
      {children}
    </section>
  );
};

export default Section;
