import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MessageCircle, Pause, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Button from './Button';
import { WHATSAPP_NUMBER } from '../constants';

type HeroSlide = {
  image: string;
  alt: string;
  position: string;
  kicker: string;
  title: [string, string];
  description: string;
  layout: 'left' | 'right' | 'top';
};

const SLIDES: HeroSlide[] = [
  {
    image: '/assets/images/weddings/bride-getting-ready.jpeg',
    alt: 'Pengantin perempuan bersiap dengan busana putih dan jambangan bunga',
    position: '62% center',
    kicker: 'Majlis lengkap · Batu Pahat, Johor',
    title: ['Pesona Cinta', 'Raja Sehari'],
    description: 'Pakar pengurusan majlis perkahwinan lengkap di Batu Pahat dan seluruh Johor — dari dewan dan katering hingga busana dan pelamin.',
    layout: 'left',
  },
  {
    image: '/assets/images/weddings/couple-on-pelamin.jpeg',
    alt: 'Pasangan pengantin tersenyum bersama di pelamin berhiaskan bunga merah dan putih',
    position: 'center',
    kicker: 'Suasana persandingan',
    title: ['Diraikan dengan indah,', 'dikenang selamanya'],
    description: 'Reka suasana persandingan yang serasi dengan cerita dan citarasa anda.',
    layout: 'right',
  },
  {
    image: '/assets/images/hero/hero-wedding-03.jpg',
    alt: 'Keluarga dan jurunikah berkumpul di pelamin semasa majlis akad',
    position: 'center 58%',
    kicker: 'Detik akad bersama keluarga',
    title: ['Satu lafaz,', 'seumur hidup'],
    description: 'Susunan kemas, agar keluarga menikmati detik istimewa.',
    layout: 'top',
  },
];

const Hero: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isInteracting, setIsInteracting] = useState(false);
  const selected = SLIDES[activeSlide];
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=Assalamualaikum, saya nak check tarikh kosong untuk majlis tahun 2027. Boleh?`;
  const textAlignment = selected.layout === 'right'
    ? 'md:ml-auto md:text-right'
    : selected.layout === 'top'
      ? 'md:mx-auto md:text-center'
      : 'md:mr-auto md:text-left';
  const textPlacement = selected.layout === 'top' ? 'md:-mt-8 md:self-start' : '';
  const buttonsAlignment = selected.layout === 'right'
    ? 'md:justify-end'
    : selected.layout === 'top'
      ? 'md:justify-center'
      : 'md:justify-start';

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotionPreference = () => setIsPlaying(!media.matches);
    syncMotionPreference();
    media.addEventListener('change', syncMotionPreference);
    return () => media.removeEventListener('change', syncMotionPreference);
  }, []);

  useEffect(() => {
    if (!isPlaying || isInteracting) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % SLIDES.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [isPlaying, isInteracting, activeSlide]);

  const changeSlide = (index: number) => {
    setActiveSlide((index + SLIDES.length) % SLIDES.length);
  };

  return (
    <section
      className="relative flex min-h-[82svh] w-full items-center overflow-hidden bg-charcoal px-5 pb-28 pt-28 text-left sm:px-8 md:min-h-[90svh] md:pb-32 md:pt-32 lg:px-12"
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocusCapture={() => setIsInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsInteracting(false);
      }}
      aria-label="Galeri dan pengenalan The Tulip Weddings"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={selected.image}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          <img
            src={selected.image}
            alt=""
            style={{ objectPosition: selected.position }}
            className="h-full w-full object-cover"
          />
          <div className={`absolute inset-0 ${selected.layout === 'right'
            ? 'bg-gradient-to-l from-charcoal/90 via-charcoal/55 to-charcoal/5'
            : selected.layout === 'top'
              ? 'bg-gradient-to-b from-charcoal/85 via-charcoal/40 to-charcoal/10'
              : 'bg-gradient-to-r from-charcoal/85 via-charcoal/50 to-charcoal/5'}`} />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-charcoal/20" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 mx-auto flex min-h-[50svh] w-full max-w-7xl items-center md:min-h-[56svh]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selected.image}
            className={`w-full ${selected.layout === 'top' ? 'max-w-4xl' : 'max-w-3xl'} text-white ${textAlignment} ${textPlacement}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-white/85 sm:text-sm">
              {selected.kicker}
            </p>
            <h1 className={`font-serif text-4xl font-medium leading-[1.02] tracking-tight sm:text-5xl ${selected.layout === 'top' ? 'md:text-5xl lg:text-6xl' : 'md:text-7xl lg:text-8xl'}`}>
              {selected.title[0]}
              <span className="mt-1 block italic text-[#F4A2BC] drop-shadow-md">{selected.title[1]}</span>
            </h1>
            {selected.layout !== 'top' && (
              <p className={`mt-7 max-w-xl text-base leading-relaxed text-gray-100 sm:text-lg md:mt-8 md:text-xl ${selected.layout === 'right' ? 'md:ml-auto md:mr-0' : 'md:ml-0 md:mr-auto'}`}>
                {selected.description}
              </p>
            )}

            {selected.layout !== 'top' && (
              <div className={`mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4 ${buttonsAlignment}`}>
                <a href={waLink} target="_blank" rel="noreferrer" className="w-full sm:w-auto">
                  <Button size="md" variant="white" className="w-full sm:min-w-48">
                    <MessageCircle className="mr-2" size={18} />
                    Semak Tarikh 2027
                  </Button>
                </a>
                <Link to="/packages" className="w-full sm:w-auto">
                  <Button size="md" variant="outline" className="w-full border-white/70 text-white hover:bg-white hover:text-charcoal sm:min-w-48">
                    Lihat Pakej
                  </Button>
                </Link>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-28 left-5 right-5 z-20 mx-auto flex max-w-7xl items-center justify-between text-white sm:left-8 sm:right-8 md:bottom-32 lg:left-12 lg:right-12">
        <div className="flex items-center gap-3" aria-label={`Foto ${activeSlide + 1} daripada ${SLIDES.length}`}>
          {SLIDES.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              onClick={() => changeSlide(index)}
              aria-label={`Papar foto ${index + 1}: ${slide.kicker}`}
              aria-pressed={activeSlide === index}
              className={`h-2 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${activeSlide === index ? 'w-9 bg-white' : 'w-2 bg-white/55 hover:bg-white/90'}`}
            />
          ))}
          <span className="ml-1 text-xs font-medium tracking-widest text-white/80">0{activeSlide + 1} / 0{SLIDES.length}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((playing) => !playing)}
            aria-label={isPlaying ? 'Hentikan tayangan slaid' : 'Mainkan tayangan slaid'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-charcoal/25 text-white backdrop-blur-sm transition hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => changeSlide(activeSlide - 1)}
            aria-label="Foto hero sebelumnya"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-charcoal/25 text-white backdrop-blur-sm transition hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ChevronLeft size={19} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => changeSlide(activeSlide + 1)}
            aria-label="Foto hero seterusnya"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-charcoal/25 text-white backdrop-blur-sm transition hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ChevronRight size={19} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
