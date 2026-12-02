import React, { useState, useEffect } from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import PageHero from '../components/PageHero';
import { Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { WHATSAPP_NUMBER } from '../constants';

const About: React.FC = () => {
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=Assalamualaikum, saya nak set appointment untuk konsultasi. Bila masa yang sesuai?`;

  const [currentImage, setCurrentImage] = useState(0);
  const showcaseImages = [
    "/assets/images/contact/boutique-exterior-01.jpg",
    "/assets/images/contact/boutique-exterior-02.jpg",
    "/assets/images/contact/boutique-baru.jpg"
  ];

  const teamImages = [
    "/assets/images/bridal/bridal-showcase-01.jpg",
    "/assets/images/bridal/bridal-showcase-02.jpg",
    "/assets/images/bridal/bridal-showcase-03.jpg",
    "/assets/images/contact/boutique-indoor.jpg",
    "/assets/images/contact/boutique-frontstore.jpg",
    "/assets/images/bridal/bridal-onsite-01.jpg",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % showcaseImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <PageHero
        title="Kenali Kami"
        description="Lebih daripada pengurusan majlis, kami membantu merancang perkahwinan di Batu Pahat dan seluruh Johor."
        image="/assets/images/contact/boutique-frontstore.jpg"
        imageAlt="Bahagian hadapan butik pengantin The Tulip Weddings"
      />

      {/* STORY SECTION - Focus on Customer Journey */}
      <Section bgColor="silver" className="relative overflow-hidden">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/2 relative">
            {/* Main Image Slideshow */}
            <div className="relative h-[24rem] overflow-hidden rounded-2xl border border-gray-200 bg-surface md:h-[30rem]">
              {showcaseImages.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt="Suasana Butik The Tulip"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${idx === currentImage ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-charcoal mb-6 tracking-tight">Tentang The Tulip</h2>
            <div className="text-gray-700 leading-relaxed text-base md:text-lg space-y-5">
              <p>
                Selamat datang ke <strong className="text-charcoal font-medium">The Tulip Wedding & Events</strong> (dahulu dikenali sebagai D'Tulip). Perjalanan kami bermula pada tahun 2015 secara kecil-kecilan, bermula dengan penyediaan buku tetamu dan servis 'Mini Pelamin'.
              </p>
              <p>
                Dari hiasan pelamin, perkhidmatan kami kini merangkumi butik pengantin, katering, fotografi dan dewan di Batu Pahat, Johor.
              </p>
              <p>
                Kami menghimpunkan keperluan utama majlis di bawah satu bumbung supaya keluarga boleh menguruskannya bersama satu pasukan.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* STATS & ACHIEVEMENTS - COMPACT VERSION */}
      <Section bgColor="white" padding="none" className="py-12 border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-6xl mx-auto">
            {/* Item 1 */}
            <div className="flex flex-row items-center justify-center gap-4 p-4 rounded-2xl hover:bg-pink-50/50 transition-colors">
              <span className="text-pink-600 font-bold text-4xl font-serif shrink-0">10+</span>
              <span className="text-xs uppercase tracking-widest text-gray-500 font-bold text-left leading-tight">Tahun<br className="block" /> Pengalaman</span>
            </div>
            {/* Item 2 */}
            <div className="flex flex-row items-center justify-center gap-4 p-4 rounded-2xl hover:bg-pink-50/50 transition-colors">
              <span className="text-pink-600 font-bold text-4xl font-serif shrink-0">10K+</span>
              <span className="text-xs uppercase tracking-widest text-gray-500 font-bold text-left leading-tight">Majlis<br className="block" /> Dijayakan</span>
            </div>
            {/* Item 3 */}
            <div className="flex flex-row items-center justify-center gap-4 p-4 rounded-2xl hover:bg-pink-50/50 transition-colors">
              <span className="text-pink-600 font-bold text-4xl font-serif shrink-0">100+</span>
              <div className="flex flex-col text-left">
                <span className="text-xs uppercase tracking-widest text-gray-500 font-bold leading-tight">Dulang<br className="block" /> Hantaran</span>
              </div>
            </div>
            {/* Item 4 */}
            <div className="flex flex-row items-center justify-center gap-4 p-4 rounded-2xl hover:bg-pink-50/50 transition-colors">
              <span className="text-pink-600 font-bold text-4xl font-serif shrink-0">100%</span>
              <span className="text-xs uppercase tracking-widest text-gray-500 font-bold text-left leading-tight">Komited &<br className="block" /> Amanah</span>
            </div>
          </div>
          <div className="text-center mt-4">
              <p className="text-xs text-gray-600">Rekod tertinggi kami.</p>
          </div>
        </div>
      </Section>

      {/* TEAM & CULTURE */}
      <Section bgColor="white" padding="lg">
        <div className="container mx-auto px-4">

          <div className="mb-12 max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-charcoal mb-5 tracking-tight">Pasukan The Tulip</h2>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              Pasukan kami mengendalikan urusan daripada fitting busana hingga susunan tentatif majlis.
            </p>
          </div>

          <div className="mb-16 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {teamImages.map((img) => (
              <div key={img} className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-200">
                <img src={img} alt="Suasana kerja The Tulip Weddings" loading="lazy" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-x-8 md:grid-cols-3 max-w-5xl mx-auto">
            <div className="border-t border-gray-300 py-6">
              <h3 className="font-serif text-2xl font-medium mb-3 text-charcoal">Konsultasi</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Kami mendengar bajet dan keperluan anda sebelum mencadangkan pilihan.</p>
            </div>
            <div className="border-t border-gray-300 py-6">
              <h3 className="font-serif text-2xl font-medium mb-3 text-charcoal">Pengurusan majlis</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Urusan fitting busana dan susunan tentatif majlis diselaraskan bersama pasukan kami.</p>
            </div>
            <div className="border-t border-gray-300 py-6">
              <h3 className="font-serif text-2xl font-medium mb-3 text-charcoal">Kru majlis</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Kru majlis dan katering menjaga adab serta keselesaan tetamu.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* NEW CTA SECTION - Premium Card Style */}
      <Section bgColor="silver" padding="lg">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative bg-charcoal rounded-2xl overflow-hidden max-w-5xl mx-auto"
          >
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-10 p-8 md:p-12">
              <div className="w-full md:w-2/3 text-center md:text-left">
                <h2 className="font-serif text-3xl md:text-5xl font-medium text-white mb-5 leading-tight">
                  Bincang Tentang Majlis Anda
                </h2>
                <p className="text-gray-200 text-base md:text-lg mb-7 max-w-xl mx-auto md:mx-0 leading-relaxed">
                  Atur sesi konsultasi untuk melihat koleksi dan membincangkan perancangan majlis anda.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <a href={waLink} target="_blank" rel="noreferrer">
                    <Button size="lg" variant="white" className="w-full sm:w-auto">
                      <Calendar size={18} className="mr-2 text-primaryDark" aria-hidden="true" /> Tempah janji temu
                    </Button>
                  </a>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </Section>
    </>
  );
};

export default About;
