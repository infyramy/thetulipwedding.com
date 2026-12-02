
import React, { useState } from 'react';
import { Hall } from '../types';
import { MapPin, MessageCircle, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import Button from './Button';
import { WHATSAPP_NUMBER } from '../constants';

interface HallCardProps {
  hall: Hall;
}

const HallCard: React.FC<HallCardProps> = ({ hall }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=Assalamualaikum, saya berminat dengan dewan ${encodeURIComponent(hall.name)}. Boleh check tarikh kosong dan harga pakej?`;

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCurrentImageIndex((prev) => (prev + 1) % hall.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCurrentImageIndex((prev) => (prev - 1 + hall.images.length) % hall.images.length);
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-surface md:flex-row">

      {/* Image Side - Fixed Height/Width Ratio */}
      <div className="relative h-72 shrink-0 overflow-hidden bg-gray-200 md:h-auto md:min-h-[30rem] md:w-1/2">
        <img
          src={hall.images[currentImageIndex]}
          alt={`${hall.name} - paparan ${currentImageIndex + 1}`}
          className="h-full w-full object-cover"
          loading="lazy"
        />

        {/* Slider Navigation */}
        {hall.images.length > 1 && (
          <div className="absolute inset-0 flex items-center justify-between px-4">
            <button
              onClick={prevImage}
              type="button"
              aria-label="Paparan dewan sebelumnya"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/75 text-white hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextImage}
              type="button"
              aria-label="Paparan dewan seterusnya"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/75 text-white hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}

        {/* Slider Dots */}
        {hall.images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {hall.images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Pilih paparan ${idx + 1}`}
                aria-pressed={idx === currentImageIndex}
                onClick={() => setCurrentImageIndex(idx)}
                className={`h-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${idx === currentImageIndex ? 'w-6 bg-white' : 'w-2.5 bg-white/70'}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Content Side */}
      <div className="flex flex-col p-6 md:w-1/2 md:p-8">
        <h3 className="font-serif text-3xl font-medium leading-tight text-charcoal md:text-4xl">
          {hall.name}
        </h3>

        <div className="mt-5 mb-6 flex items-start text-sm text-gray-700 md:text-base">
          <MapPin size={18} className="mr-2 mt-1 shrink-0 text-primaryDark" aria-hidden="true" />
          <div className="flex flex-col">
            <span className="font-semibold text-charcoal">{hall.location}</span>
            <span className="mt-1 text-sm leading-relaxed text-gray-600">{hall.address}</span>
            <span className="mt-2 text-sm font-semibold text-primaryDark">Kapasiti: {hall.capacity}</span>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap content-start items-start gap-2" aria-label={`Kemudahan ${hall.name}`}>
          {hall.facilities.map((fac) => (
            <span key={fac} className="inline-flex max-w-full items-start gap-1.5 rounded-full border border-primaryDark/15 bg-pink-50 px-3 py-1.5 text-sm font-medium leading-5 text-charcoal">
              <Check size={14} className="mt-0.5 shrink-0 text-primaryDark" aria-hidden="true" />
              <span className="break-words">{fac}</span>
            </span>
          ))}
        </div>

        <div className="mt-auto pt-6 border-t border-gray-100 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-600 mb-1">Anggaran harga</p>
            <p className="text-xl font-semibold text-charcoal">{hall.priceRange}</p>
          </div>
          <a href={waLink} target="_blank" rel="noreferrer" className="w-full xl:w-auto">
            <Button size="md" variant="primary" className="w-full gap-2 text-sm md:text-base">
              <MessageCircle size={18} aria-hidden="true" /> Tanya tentang dewan
            </Button>
          </a>
        </div>
      </div>
    </article>
  );
};

export default HallCard;
