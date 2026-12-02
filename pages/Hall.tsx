import React from 'react';
import Section from '../components/Section';
import HallCard from '../components/HallCard';
import Map from '../components/Map';
import PageHero from '../components/PageHero';
import { HALLS } from '../constants';

const Hall: React.FC = () => {
  return (
    <>
      <PageHero
        title="Dewan Eksklusif"
        description="Pilihan dewan untuk meraikan majlis bersama keluarga dan sahabat di Batu Pahat."
        image="/assets/images/hero/hero-hall-bg.jpg"
        imageAlt="Dewan majlis The Tulip Weddings"
      />

      <Section bgColor="silver">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-16">
            {HALLS.map(hall => (
              <HallCard key={hall.id} hall={hall} />
            ))}
          </div>
        </div>
      </Section>

      <Section bgColor="white" className="text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-charcoal">Lokasi Strategik</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-xl font-light">
            Dewan kami terletak di lokasi strategik Batu Pahat, mudah diakses dari lebuhraya dan dikelilingi kemudahan penginapan untuk tetamu jauh.
          </p>
          <div className="w-full h-96 bg-gray-100 rounded-[2.5rem] overflow-hidden shadow-xl border border-gray-200 relative">
            <Map halls={HALLS} />
          </div>
        </div>
      </Section>
    </>
  );
};

export default Hall;
