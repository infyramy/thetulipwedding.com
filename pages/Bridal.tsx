import React from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import PageHero from '../components/PageHero';
import { WHATSAPP_NUMBER } from '../constants';

const Bridal: React.FC = () => {
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=Assalamualaikum, saya nak buat appointment untuk fitting baju pengantin. Bila available?`;

  return (
    <>
      <PageHero
                title="Koleksi Busana"
        description="Pilihan busana pengantin untuk majlis nikah dan persandingan."
        image="/assets/images/hero/hero-new2.jpg"
        imageAlt="Persalinan pengantin The Tulip Weddings"
      />

      <Section bgColor="silver">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center mb-24">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-medium mb-5 text-charcoal">Koleksi Pengantin</h2>
              <p className="text-gray-700 leading-relaxed text-base md:text-lg mb-7">
                Lihat pilihan persalinan yang tersedia dan berbincang dengan pasukan kami tentang warna serta gaya majlis anda.
              </p>
              <a href={waLink} target="_blank" rel="noreferrer">
                <Button variant="primary">Tempah janji temu</Button>
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="/assets/images/bridal/bridal-showcase-03.jpg" className="rounded-xl w-full h-80 object-cover" alt="Pilihan busana pengantin di butik The Tulip Weddings" loading="lazy" />
              <img src="/assets/images/bridal/bridal-boutique-02.jpg" className="rounded-xl w-full h-80 object-cover mt-10" alt="Pasangan pengantin dalam persalinan putih" loading="lazy" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
            <div className="order-2 md:order-1 grid grid-cols-2 gap-4">
              <img src="/assets/images/bridal/bridal-showcase-02.jpg" className="rounded-xl w-full h-80 object-cover mt-10" alt="Hiasan bunga untuk majlis perkahwinan" loading="lazy" />
              <img src="/assets/images/bridal/bridal-onsite-01.jpg" className="rounded-xl w-full h-80 object-cover" alt="Pasukan The Tulip Weddings di majlis" loading="lazy" />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="font-serif text-4xl md:text-5xl font-medium mb-5 text-charcoal">Persiapan Hari Majlis</h2>
              <p className="text-gray-700 leading-relaxed text-base md:text-lg mb-7">
                Pasukan kami membantu menyelaras persiapan di lokasi supaya anda boleh memberi perhatian kepada keluarga dan tetamu.
              </p>
              <a href={waLink} target="_blank" rel="noreferrer">
                <Button variant="outline">Tanya tentang busana</Button>
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Bridal;
