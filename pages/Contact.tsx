import React from 'react';
import Section from '../components/Section';
import FAQ from '../components/FAQ';
import PageHero from '../components/PageHero';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from '../constants';

const Contact: React.FC = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Assalamualaikum, saya ingin bertanya tentang pakej atau tarikh majlis.')}`;

  return (
    <>
      <PageHero
        title="Hubungi Kami"
        description="Ada soalan tentang pakej atau tarikh majlis? Pasukan kami sedia membantu anda merancang langkah seterusnya."
        image="/assets/images/hero/hero-contact-bg.jpg"
        imageAlt="Butik The Tulip Weddings"
      />

      <Section bgColor="silver" padding="md">
        <div className="container mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <section aria-labelledby="contact-details-title" className="min-w-0">
            <div className="mb-8 max-w-xl">
              <h2 id="contact-details-title" className="font-serif text-3xl font-medium leading-tight text-charcoal md:text-4xl">
                Mari berbincang tentang majlis anda
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gray-700">
                Tanya tentang pakej, dewan atau tarikh yang anda inginkan. Hubungi kami melalui saluran pilihan anda.
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-primaryDark px-6 py-4 text-center font-semibold text-white transition-colors hover:bg-rose-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primaryDark sm:w-auto"
            >
              <MessageCircle size={20} aria-hidden="true" />
              Tanya di WhatsApp
              <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>

            <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="group flex min-h-16 items-center gap-4 py-4 text-charcoal transition-colors hover:text-primaryDark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaryDark"
              >
                <Phone size={19} className="shrink-0 text-primaryDark" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm text-gray-600">Telefon / WhatsApp</span>
                  <span className="mt-0.5 block font-medium">+60 12 770 7912</span>
                </span>
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group flex min-h-16 items-center gap-4 py-4 text-charcoal transition-colors hover:text-primaryDark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaryDark"
              >
                <Mail size={19} className="shrink-0 text-primaryDark" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm text-gray-600">E-mel</span>
                  <span className="mt-0.5 block break-all font-medium">{CONTACT_EMAIL}</span>
                </span>
              </a>
            </div>

            <div className="mt-8">
              <div className="mb-3 flex items-start gap-3">
                <MapPin size={19} className="mt-0.5 shrink-0 text-primaryDark" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-charcoal">Lokasi Operasi</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">
                    Pusat Perniagaan Parit Raja,<br />
                    Mukim 11, Jalan Parit Botak,<br />
                    86400 Batu Pahat, Johor
                  </p>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <iframe
                  title="Peta lokasi The Tulip Weddings di Parit Raja, Batu Pahat"
                  src="https://maps.google.com/maps?q=The%20Tulip%20Wedding%20%26%20Events,%20Parit%20Raja,%20Batu%20Pahat&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <a
                  href="https://share.google/bI6q4Xwu6g96qfxzy"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primaryDark underline decoration-primaryDark/40 underline-offset-4 hover:decoration-primaryDark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaryDark"
                >
                  Buka di Google Maps <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <p className="text-sm text-gray-600">Meliputi seluruh Johor kecuali Mersing</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="faq-title" className="min-w-0 lg:pt-1">
            <FAQ />
          </section>
        </div>
      </Section>
    </>
  );
};

export default Contact;
