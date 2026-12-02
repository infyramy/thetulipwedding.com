import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, Check, Star, CalendarCheck, MapPin, Utensils, Building2, Gift, Flower2 } from 'lucide-react';
import Section from '../components/Section';
import Hero from '../components/Hero';
import TestimonialSlider from '../components/TestimonialSlider';
import Button from '../components/Button';
import { TESTIMONIALS, WHATSAPP_NUMBER } from '../constants';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=Assalamualaikum, saya nak tanya pasal pakej perkahwinan. Boleh tolong terangkan sikit?`;

  const services = [
    { label: "Katering", sub: "Beriani dan lauk pengantin", icon: Utensils },
    { label: "Dewan", sub: "Pilihan dewan di Batu Pahat", icon: Building2 },
    { label: "Dulang Hantaran", sub: "Gubahan dulang hantaran", icon: Gift },
    { label: "Pelamin", sub: "Rekaan moden dan tradisional", icon: Flower2 },
  ];

  const summaryPackages = [
    {
      title: "Villa Barokah",
      price: "RM 19,500",
      pax: "500 pax",
      description: "Majlis lengkap di Villa Barokah dengan pilihan kapasiti tetamu mengikut keperluan anda.",
      features: [
        "Dewan, bilik persiapan dan parking",
        "Katering dan makan beradab",
        "Pelamin, busana dan solekan",
        "Fotografi serta sesi outdoor"
      ],
      link: "/packages",
      linkText: "Lihat Pakej",
      locations: ["Dewan", "Batu Pahat"],
      image: "/assets/images/hall/villa-barokah/villa-barokah-exterior.png"
    },
    {
      title: "Pakej Bridal Sahaja",
      price: "RM 2,000",
      pax: null,
      description: "Nikah, sanding kecil, majlis rumah atau kanopi.",
      features: [
        "Pelamin (Rumah/Kanopi/Dewan)",
        "Makeup Nikah & Sanding",
        "Baju Sanding L&P",
        "Hiasan Makan Beradab",
        "Aksesori & Kelengkapan"
      ],
      link: "/packages",
      linkText: "Lihat Detail",
      locations: ["Rumah", "Kanopi", "Dewan"],
      image: "/assets/images/bridal/bridal-boutique-02.jpg"
    },
    {
      title: "Bridal + Katering",
      price: "RM 15,200",
      pax: "500 Pax",
      description: "Majlis rumah atau kanopi dengan katering lengkap.",
      features: [
        "Pelamin & Hiasan Lengkap",
        "Makeup & Baju Sanding L&P",
        "Fotografi (Nikah & Sanding)",
        "Katering Menu Lengkap",
        "Set Makan Beradab",
        "Kanopi, Meja & Kerusi"
      ],
      link: "/packages",
      linkText: "Lihat Pakej",
      locations: ["Rumah", "Kanopi"],
      image: "/assets/images/hero/kanopi-setup-02.jpg"
    },
    {
      title: "Bridal + Katering + Dewan",
      price: "RM 17,500",
      pax: "500 Pax",
      description: "Harga pakej tertakluk kepada dewan pilihan anda.",
      features: [
        "Pelamin Dewan Grand",
        "Makeup & Baju Sanding L&P",
        "Fotografi Event Lengkap",
        "Katering & Buffet Line",
        "Set Makan Beradab VIP",
        "Pintu Gerbang & Walkway"
      ],
      link: "/hall",
      linkText: "Lihat Dewan",
      locations: ["Dewan"],
      image: "/assets/images/hero/hero-wedding-03.jpg"
    }
  ];

  return (
    <>
      <Hero />

      <Section bgColor="transparent" padding="none" className="-mt-16 md:-mt-20 relative z-40 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 max-w-6xl mx-auto rounded-2xl border border-gray-200 bg-surface px-5 py-6 md:px-8 md:py-8">
            {services.map((service, index) => (
              <div key={service.label} className={`px-3 py-3 md:px-5 ${index > 0 ? 'md:border-l border-gray-200' : ''}`}>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-pink-50 text-primaryDark">
                  <service.icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="font-serif text-xl md:text-2xl font-medium text-charcoal">{service.label}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{service.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section bgColor="silver" padding="lg">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12 md:mb-14">
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-charcoal mb-4">Pakej Perkahwinan</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Pilihan untuk majlis di rumah, kanopi atau dewan, mengikut bajet dan jumlah tetamu.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 max-w-7xl mx-auto">
            {summaryPackages.map((pkg) => (
              <article key={pkg.title} className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-surface">
                <div className="h-48 overflow-hidden bg-gray-200">
                  <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <h3 className="font-serif text-2xl font-medium leading-tight text-charcoal">{pkg.title}</h3>
                  <div className="mt-5 border-b border-gray-200 pb-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">{pkg.priceLabel ?? "Bermula dari"}</p>
                    <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
                      <span className="text-2xl font-semibold text-primaryDark">{pkg.price}</span>
                      {pkg.pax && <span className="text-sm text-gray-600">({pkg.pax})</span>}
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-gray-700">{pkg.description}</p>
                  <ul className="mt-5 space-y-3">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm leading-relaxed text-gray-700">
                        <Check size={16} className="mt-0.5 shrink-0 text-primaryDark" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-xs text-gray-600">{pkg.locations.join(' · ')}</p>
                  <div className="mt-auto pt-6 flex flex-col gap-2">
                    <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Assalamualaikum, saya berminat dengan ${encodeURIComponent(pkg.title)}. Boleh bagi details lanjut?`} target="_blank" rel="noreferrer">
                      <Button fullWidth size="sm" variant="primary">
                        <MessageCircle size={16} className="mr-2" /> Tanya di WhatsApp
                      </Button>
                    </a>
                    <Link to={pkg.link} className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-charcoal hover:text-primaryDark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaryDark">
                      {pkg.linkText} <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-gray-700 text-sm mb-3">Perlukan pilihan yang sesuai dengan bajet dan jumlah tetamu?</p>
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-primaryDark bg-primaryDark px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-primaryDark/10 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-rose-800 hover:shadow-lg hover:shadow-primaryDark/20 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primaryDark"
            >
              Hubungi kami di WhatsApp
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1 group-active:translate-x-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Section>

      {/* TRUST INDICATORS - RESPONSIVE GRID */}
      <Section padding="sm" className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 divide-x-0 md:divide-x divide-gray-100 max-w-6xl mx-auto">
            {/* Item 1 */}
            <div className="flex flex-row items-center justify-center gap-3 p-4">
              <span className="text-pink-600 font-bold text-3xl font-serif shrink-0">10+</span>
              <span className="text-xs uppercase tracking-widest text-gray-500 font-bold text-left leading-tight">Tahun<br className="md:hidden" /> Pengalaman</span>
            </div>
            {/* Item 2 */}
            <div className="flex flex-row items-center justify-center gap-3 p-4">
              <span className="text-pink-600 font-bold text-3xl font-serif shrink-0">10K+</span>
              <span className="text-xs uppercase tracking-widest text-gray-500 font-bold text-left leading-tight">Majlis<br className="md:hidden" /> Dijayakan</span>
            </div>
            {/* Item 3 */}
            <div className="flex flex-row items-center justify-center gap-3 p-4">
              <span className="text-pink-600 font-bold text-3xl font-serif shrink-0">100%</span>
              <span className="text-xs uppercase tracking-widest text-gray-500 font-bold text-left leading-tight">Bumiputera<br className="md:hidden" /> Muslim</span>
            </div>
            {/* Item 4 */}
            <div className="flex flex-row items-center justify-center gap-3 p-4">
              <span className="text-pink-600 font-bold text-3xl font-serif shrink-0">4.9</span>
              <span className="text-xs uppercase tracking-widest text-gray-500 font-bold text-left leading-tight">Google<br className="md:hidden" /> Review</span>
            </div>
          </div>
        </div>
      </Section>

      {/* About / Intro */}
      <Section bgColor="white" padding="lg">
        {/* CHANGED: md:flex-row instead of lg:flex-row to ensure side-by-side on tablets */}
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
              <img
                src="/assets/images/bridal/decoration-pelamin-02.jpg"
                alt="Dewan Wedding"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md px-6 py-4 rounded-xl shadow-lg border border-white/50 max-w-xs">
                <p className="font-serif italic text-charcoal text-lg">"Servis tiptop, makanan sedap. Tetamu puji."</p>
                <div className="flex gap-1 mt-2">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} fill="#DB2777" className="text-pink-600" />)}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="w-full md:w-1/2 space-y-6">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-medium text-charcoal leading-tight mb-6">
                Perancangan Majlis, Jelas Dari Awal
              </h2>
            </div>
            <p className="text-gray-600 text-xl leading-relaxed font-light">
              Kami menguruskan majlis perkahwinan di Batu Pahat dan seluruh Johor. <strong className="text-charcoal font-medium">Tiada caj tersembunyi.</strong>
            </p>

            {/* Features & CTA - One Line Side by Side on Large Screens */}
            <div className="flex flex-col xl:flex-row items-start xl:items-center gap-6 mt-8">
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-pink-50 flex items-center justify-center text-pink-600 shrink-0"><CalendarCheck size={16} /></div>
                  <span className="text-sm font-bold text-gray-700 whitespace-nowrap">Pengurusan Masa & Tentatif Tersusun</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-pink-50 flex items-center justify-center text-pink-600 shrink-0"><MapPin size={16} /></div>
                  <span className="text-sm font-bold text-gray-700 whitespace-nowrap">Cover Seluruh Johor</span>
                </div>
              </div>

              <div className="xl:ml-auto mt-4 xl:mt-0">
                <a href={waLink} target="_blank" rel="noreferrer">
                  <Button size="md" variant="primary" className="whitespace-nowrap">
                    <MessageCircle size={18} className="mr-2" /> Hubungi Konsultan Kami
                  </Button>
                </a>
              </div>
            </div>

          </div>
        </div>
      </Section>

      <Section bgColor="silver" padding="lg">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primaryDark">Dari akad hingga bersanding</p>
              <h2 className="font-serif text-4xl font-medium leading-tight text-charcoal md:text-5xl">Setiap detik ada ceritanya</h2>
            </div>
            <p className="max-w-lg text-base leading-relaxed text-gray-600 md:text-lg">
              Kami bantu susun perjalanan majlis dengan teliti — supaya keluarga boleh hadir dan menikmati hari istimewa bersama.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-[1.35fr_0.65fr]">
            <figure className="group relative min-h-[360px] overflow-hidden rounded-[1.75rem] bg-charcoal md:min-h-[520px]">
              <img
                src="/assets/images/weddings/couple-on-pelamin.jpeg"
                alt="Pasangan pengantin tersenyum bersama di pelamin berhiaskan bunga merah dan putih"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent" />
              <figcaption className="absolute bottom-0 left-0 p-6 text-white md:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">Hari persandingan</p>
                <h3 className="mt-2 font-serif text-3xl font-medium md:text-4xl">Satu pentas, satu kenangan</h3>
              </figcaption>
            </figure>

            <figure className="group relative min-h-[360px] overflow-hidden rounded-[1.75rem] bg-charcoal md:min-h-[520px]">
              <img
                src="/assets/images/weddings/akad-ceremony.jpeg"
                alt="Pengantin lelaki melafazkan akad di hadapan jurunikah dan ahli keluarga"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-[50%_center] transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />
              <figcaption className="absolute bottom-0 left-0 p-6 text-white md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">Detik akad</p>
                <h3 className="mt-2 font-serif text-3xl font-medium md:text-4xl">Tenang, teratur, bermakna</h3>
              </figcaption>
            </figure>
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section padding="lg" bgColor="transparent" className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/assets/images/hero/hero-wedding-02.jpg" alt="Testimonial Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-10">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white drop-shadow-lg">Testimoni</h2>
            <div className="w-16 h-1 bg-pink-500 mx-auto mt-4"></div>
            <p className="text-white/80 mt-4 max-w-xl mx-auto font-light">
              Dengar pengalaman pasangan yang menggunakan perkhidmatan kami.
            </p>
          </div>
          <TestimonialSlider testimonials={TESTIMONIALS} />
        </div>
      </Section>
    </>
  );
};

export default Home;
