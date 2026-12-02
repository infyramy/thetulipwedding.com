import React from 'react';
import Section from '../components/Section';
import PageHero from '../components/PageHero';
import { VENDORS } from '../constants';

const Vendors: React.FC = () => {
  return (
    <>
      <PageHero
        title="Rakan Vendor"
        description="Kenali penyedia perkhidmatan yang bekerjasama dengan The Tulip Weddings."
        image="/assets/images/contact/boutique-exterior-02.jpg"
        imageAlt="Bahagian luar butik The Tulip Weddings"
      />

      <Section bgColor="silver">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-x-12 sm:grid-cols-2">
            {VENDORS.map((vendor) => (
              <article key={vendor.id} className="border-t border-gray-300 py-7">
                <h2 className="font-serif text-2xl font-medium text-charcoal">{vendor.name}</h2>
                <p className="mt-1 text-sm font-medium text-primaryDark">{vendor.type}</p>
                <p className="mt-4 text-sm leading-relaxed text-gray-700">{vendor.description}</p>
                <p className="mt-5 text-sm font-semibold text-charcoal">Harga bermula dari {vendor.startPrice}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
};

export default Vendors;
