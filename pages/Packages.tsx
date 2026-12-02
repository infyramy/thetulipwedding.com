import React, { useState } from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import PageHero from '../components/PageHero';
import { WHATSAPP_NUMBER } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  MessageCircle,
  Sparkles,
  Home,
  Tent,
  Crown
} from 'lucide-react';

// Categories for Tabs
const CATEGORIES = [
  {
    id: 'hall',
    label: 'Pakej Dewan & Villa',
    icon: Home,
    subtitle: 'Pakej mengikut lokasi dewan',
    description: "Kami menawarkan pilihan dewan eksklusif yang selesa dan lengkap dengan penghawa dingin. Sesuai untuk majlis resepsi yang gah dan dihadiri ramai tetamu.",
  },
  {
    id: 'catering',
    label: 'Pakej Rumah/Kanopi',
    icon: Tent,
    subtitle: 'Katering & Kelengkapan Khemah',
    description: "Raikan hari bahagia di halaman rumah sendiri dengan pakej kanopi lengkap. Kami sediakan segalanya dari khemah Arabian, katering, hingga ke pelamin.",
  },
  {
    id: 'bridal',
    label: 'Bridal & Mekap',
    icon: Crown,
    subtitle: 'Busana, Mekap & Pelamin',
    description: "Serlahkan seri pengantin anda dengan koleksi busana terkini dan sentuhan mekap dari MUA berpengalaman kami. Pakej bajet hingga premium tersedia.",
  },
];

// Specific Package Data for "Ideas"
const PACKAGES_LIST = [
  // --- HALL PACKAGES (Based on Dewan) ---
  {
    id: 'h1',
    category: 'hall',
    title: 'Villa Barokah',
    price: 'RM 19,500',
    pax: '',
    featured: true,
    image: '/assets/images/hall/villa-barokah/villa-barokah-exterior.png',
    desc: 'Pakej perkahwinan lengkap di villa dengan pilihan jumlah tetamu mengikut keperluan majlis anda.',
    includes: [
      'Sewa Dewan & Bilik Persiapan Pengantin',
      'Katering Lengkap Mengikut Jumlah Tetamu',
      'Set Buffet Line & Pramusaji',
      'Meja & Kerusi Tetamu',
      'Pelamin Dewan Standard (30 × 16 Kaki)',
      'Set Meja Makan Beradab VIP',
      'Busana Sanding Lelaki & Perempuan',
      'Solekan Nikah & Sanding',
      'Fotografi Nikah & Sanding',
      'Album, Bingkai Foto & Softcopy Tanpa Had',
      'Sesi Fotografi Outdoor',
      'Karpet Laluan & Hiasan Bunga',
      'Set Meja & Kerusi Nikah',
      'Aksesori Pengantin & Pintu Gerbang Standard',
      'Kemudahan Tempat Letak Kereta'
    ]
  },
  {
    id: 'h2',
    category: 'hall',
    title: 'Dewan Intimate',
    price: 'RM 14,600',
    pax: '',
    image: '/assets/images/hall/laman-puteri/laman-puteri-01.jpg',
    desc: 'Pakej perkahwinan dalam suasana intim dan selesa di dewan berhawa dingin sepenuhnya.',
    includes: [
      'Sewa Dewan Berhawa Dingin',
      'Katering Mengikut Jumlah Tetamu',
      'Pelamin Dewan',
      'Busana Songket atau Moden',
      'Solekan Pengantin',
      'Set Meja Makan Beradab VIP',
      'Fotografi Nikah & Sanding',
      'Kek Pengantin Dua Tingkat',
      'Pengacara Majlis & Sistem PA'
    ]
  },
  {
    id: 'h3',
    category: 'hall',
    title: 'GRAND GLASS HALL',
    price: 'RM 21,500',
    pax: '',
    image: '/assets/images/hall/kluang-glasshouse/kluang-glasshouse-01.jpg',
    desc: 'Sesuai untuk majlis sederhana dengan bajet yang berpatutan namun tetap nampak mewah.',
    includes: [
      'Katering Lengkap',
      '1 Set Buffet Line',
      'Pelamin Dewan Standard',
      'Busana Sanding L&P',
      'Makeup Sanding',
      'Photography Event',
      'PA System Basic'
    ]
  },

  // --- CATERING / KANOPI PACKAGES ---
  {
    id: 'c1',
    category: 'catering',
    title: 'Pakej Rumah Meriah',
    price: 'RM 20,500',
    pax: '1000 Pax',
    featured: true,
    image: '/assets/images/hero/kanopi-setup-02.jpg',
    desc: 'Pakej lengkap untuk majlis besar di laman rumah. Kami sediakan segalanya dari A-Z.',
    includes: [
      '6 Set Khemah Arabian (Scallop)',
      'Katering 1000 Pax',
      'Pelamin Rumah/Khemah',
      'Busana & Makeup Sanding',
      'Kerusi & Meja Tetamu (Sarung)',
      'Photography Same Day',
      'Teh Tarik Corner (Free Gift)'
    ]
  },
  {
    id: 'c2',
    category: 'catering',
    title: 'Pakej Rumah Standard',
    price: 'RM 18,500',
    pax: '800 Pax',
    image: '/assets/images/hero/kanopi-setup-04.jpg',
    desc: 'Pilihan ideal untuk majlis sederhana meriah dengan kelengkapan yang cukup selesa.',
    includes: [
      '5 Set Khemah Arabian',
      'Katering 800 Pax',
      'Pelamin Rumah',
      'Busana & Makeup',
      'Meja Makan Beradab',
      'PA System & DJ',
      'Kek Pengantin'
    ]
  },
  {
    id: 'c3',
    category: 'catering',
    title: 'Pakej Ekonomi',
    price: 'RM 15,200',
    pax: '500 Pax',
    image: '/assets/images/hero/hero-new2.jpg',
    desc: 'Bajet rendah? Tiada masalah. Pakej ini lengkap keperluan asas majlis.',
    includes: [
      '4 Set Khemah Arabian',
      'Katering 500 Pax',
      'Pelamin Mini / Rumah',
      'Busana Sanding L&P',
      'Makeup Sanding',
      'Set Meja Pengantin',
      'Photography'
    ]
  },

  // --- BRIDAL PACKAGES ---
  {
    id: 'b1',
    category: 'bridal',
    title: 'Bridal + Photo Combo',
    price: 'RM 2,500',
    pax: 'Combo',
    featured: true,
    image: '/assets/images/bridal/bridal-boutique-02.jpg',
    desc: 'Gabungan servis paling penting. Anda cari tempat & makanan, kami uruskan penampilan & kenangan.',
    includes: [
      'Sepasang Baju Sanding (L&P)',
      'Makeup Sanding Professional',
      'Aksesori Lengkap (Tanjak/Sampin)',
      'Photographer (Unlimited Shoot)',
      'Custom Album & Frame',
      'Softcopy Pendrive'
    ]
  },
  {
    id: 'b2',
    category: 'bridal',
    title: 'Bridal Basic',
    price: 'RM 1,500',
    pax: 'Starter',
    image: '/assets/images/hero/hero-wedding-04.jpg',
    desc: 'Untuk pasangan yang mahukan busana & solekan sahaja tanpa pening kepala.',
    includes: [
      'Sepasang Baju Sanding (L&P)',
      'Makeup Sanding (1x)',
      'Aksesori & Bunga Tangan',
      'Fitting & Alteration',
      'Kasut Pengantin (P)'
    ]
  },
  {
    id: 'b3',
    category: 'bridal',
    title: 'Pelamin Tunang / Nikah',
    price: 'RM 800+',
    pax: 'Decor',
    image: '/assets/images/bridal/decoration-pelamin-01.jpg',
    desc: 'Hiasan pelamin mini untuk majlis pertunangan atau akad nikah di rumah.',
    includes: [
      'Pelamin Mini (8-10ft)',
      'Kerusi/Bantal Nikah',
      'Hiasan Bunga Artificial',
      'Spotlight Pencahayaan',
      'Carpet Bulu/Ambal'
    ]
  }
];

const Packages: React.FC = () => {
  const [activeTab, setActiveTab] = useState('hall');

  const filteredPackages = PACKAGES_LIST.filter(pkg => pkg.category === activeTab);

  const handleWhatsApp = (pkgName: string) => {
    const text = `Assalamualaikum, saya nak tanya pasal ${pkgName} ni. Boleh explain lebih detail tak?`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <>
      <PageHero
        title="Pakej & Harga"
        description="Pilihan pakej untuk majlis di Batu Pahat dan seluruh Johor. Hubungi kami untuk menyesuaikan pakej dengan bajet dan keperluan anda."
        image="/assets/images/hero/packages-header.jpg"
        imageAlt="Hiasan majlis perkahwinan The Tulip Weddings"
      />

      <Section bgColor="silver" padding="none" className="pb-24 pt-16 min-h-screen">
        <div className="container mx-auto px-4">



          {/* Filter Section Header */}
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-charcoal mb-4">Pilih Kategori Majlis</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Setiap kategori direka khusus untuk memenuhi keperluan lokasi dan saiz majlis yang berbeza.
            </p>
          </div>

          {/* Custom Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                type="button"
                aria-pressed={activeTab === cat.id}
                className={`flex items-center gap-3 px-5 py-3 rounded-xl transition-colors duration-200 border ${activeTab === cat.id
                  ? 'bg-charcoal text-white border-charcoal'
                  : 'bg-surface text-gray-700 border-gray-200 hover:border-primaryDark hover:text-primaryDark'
                  }`}
              >
                <cat.icon size={19} className={activeTab === cat.id ? 'text-pink-200' : 'text-gray-500'} aria-hidden="true" />
                <div className="text-left flex flex-col justify-center">
                  <span className="block font-bold text-sm md:text-base leading-none mb-0.5">{cat.label}</span>
                  <span className={`text-xs leading-none ${activeTab === cat.id ? 'text-gray-200' : 'text-gray-600 hidden md:block'}`}>
                    {activeTab === cat.id ? 'Sedang Dilihat' : cat.subtitle}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Footer Note - Moved Here */}
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <div className="border-y border-gray-200 py-4 text-left">
              <p className="text-sm leading-relaxed text-gray-700">
                Harga yang dipaparkan ialah harga permulaan. Pakej boleh disesuaikan mengikut bajet dan keperluan majlis. Hubungi kami untuk sebut harga.
              </p>
            </div>
          </div>

          {/* Packages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredPackages.map((pkg) => (
                <motion.div
                  key={pkg.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-surface"
                >
                  {/* Image Area */}
                  <div className="h-56 overflow-hidden relative bg-gray-200">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    {pkg.featured && (
                      <div className="absolute top-4 left-4 bg-surface px-3 py-1.5 text-xs font-semibold text-charcoal flex items-center gap-1.5">
                        <Sparkles size={13} className="text-primaryDark" aria-hidden="true" /> Pilihan pakej
                      </div>
                    )}
                    {pkg.pax && (
                      <div className="absolute bottom-4 left-4 z-20">
                        <span className="inline-block bg-charcoal/80 px-3 py-1.5 text-xs font-medium text-white">
                          {pkg.pax}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 pb-0 md:p-7 md:pb-0">
                    <h3 className="font-serif text-2xl font-medium text-charcoal leading-tight mb-3 min-h-[3.5rem]">
                      {pkg.title}
                    </h3>
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="text-sm text-gray-600 font-medium">Bermula dari</span>
                      <span className="text-2xl font-semibold text-primaryDark">{pkg.price}</span>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed mb-6 min-h-[3rem]">
                      {pkg.desc}
                    </p>
                    <div className="h-px w-full bg-gray-200"></div>
                  </div>

                  <div className="p-6 pt-5 flex-grow md:p-7 md:pt-5">
                    <p className="text-sm font-semibold text-charcoal mb-4">Termasuk dalam pakej</p>
                    <ul className="space-y-3 mb-8">
                      {pkg.includes.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-gray-600">
                          <div className="mt-0.5 w-5 h-5 flex items-center justify-center shrink-0 text-primaryDark">
                            <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                          </div>
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                    {'details' in pkg && pkg.details && (
                      <details className="mb-8 rounded-xl border border-gray-200 bg-white/70 px-4 py-3">
                        <summary className="cursor-pointer text-sm font-medium text-primaryDark marker:text-primaryDark">
                          Lihat butiran pakej penuh
                        </summary>
                        <ul className="mt-3 space-y-3 border-t border-gray-200 pt-3">
                          {pkg.details.map((item, idx) => (
                            <li key={idx} className="text-sm leading-relaxed text-gray-600">{item}</li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </div>

                  <div className="p-6 pt-0 mt-auto md:p-7 md:pt-0">
                    <Button
                      fullWidth
                      variant="primary"
                      onClick={() => handleWhatsApp(pkg.title)}
                    >
                      <MessageCircle size={18} className="mr-2" aria-hidden="true" /> Tanya tentang pakej
                    </Button>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </Section>
    </>
  );
};

export default Packages;
