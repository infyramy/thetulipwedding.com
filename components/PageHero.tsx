import React from 'react';

interface PageHeroProps {
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
}

const PageHero: React.FC<PageHeroProps> = ({ title, description, image, imageAlt = '' }) => (
  <header className="relative flex min-h-[24rem] items-center justify-center overflow-hidden bg-charcoal px-4 pb-14 pt-28 text-center sm:min-h-[26rem] md:min-h-[30rem] md:pb-16 md:pt-36">
    {image && (
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={image}
          alt={imageAlt}
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
      </div>
    )}
    {image && (
      <div
        className="absolute inset-0 bg-gradient-to-b from-charcoal/75 via-charcoal/50 to-charcoal/70"
        aria-hidden="true"
      />
    )}
    <div className="relative z-10 mx-auto w-full max-w-4xl">
      <h1 className="font-serif text-4xl font-medium leading-[1.08] text-white sm:text-5xl md:text-6xl">
        {title}
      </h1>
      {description && (
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-100 sm:text-lg md:text-xl">
          {description}
        </p>
      )}
    </div>
  </header>
);

export default PageHero;
