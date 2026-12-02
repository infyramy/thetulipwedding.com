import React from 'react';
import Section from '../components/Section';
import GalleryGrid from '../components/GalleryGrid';
import PageHero from '../components/PageHero';
import { GALLERY_ITEMS } from '../constants';

const Gallery: React.FC = () => {
  return (
    <>
      <PageHero
        title="Galeri Majlis"
        description="Lihat suasana majlis yang pernah kami uruskan."
        image="/assets/images/hero/hero-wedding-10.jpg"
        imageAlt="Majlis perkahwinan The Tulip Weddings"
      />

      <Section bgColor="silver" padding="none" className="pb-32 pt-12">
        <div className="container mx-auto px-4">
          <GalleryGrid items={GALLERY_ITEMS} />
        </div>
      </Section>
    </>
  );
};

export default Gallery;
