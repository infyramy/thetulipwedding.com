import React from 'react';
import Section from '../components/Section';
import PageHero from '../components/PageHero';

const PrivacyPolicy: React.FC = () => {
  return (
    <>
      <PageHero
        title="Dasar Privasi"
        description="Cara kami mengendalikan maklumat anda apabila anda menghubungi The Tulip Weddings."
      />

      <Section bgColor="white">
        <div className="container mx-auto px-4 max-w-3xl text-gray-700 leading-8 space-y-8">
          <div>
            <h2 className="font-serif text-2xl font-bold text-charcoal mb-3">Maklumat yang dikumpulkan</h2>
            <p>
              Kami hanya mengumpulkan maklumat yang anda berikan secara sukarela, seperti nama, nombor telefon,
              tarikh majlis, dan butiran pertanyaan apabila anda menghubungi kami melalui borang atau WhatsApp.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-charcoal mb-3">Tujuan penggunaan</h2>
            <p>
              Maklumat ini digunakan untuk membalas pertanyaan, menyemak ketersediaan tarikh, berkongsi pakej yang
              relevan, dan membantu proses perbincangan jualan dan tempahan.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-charcoal mb-3">Perkongsian data</h2>
            <p>
              Kami tidak menjual data peribadi anda. Data hanya dikongsi dengan ahli pasukan atau rakan vendor yang
              berkaitan apabila diperlukan untuk menguruskan pertanyaan atau majlis anda.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-charcoal mb-3">Hubungi kami</h2>
            <p>
              Jika anda ingin mengemas kini atau memadam maklumat yang telah dikongsi, hubungi kami terus melalui
              WhatsApp atau emel rasmi The Tulip Weddings.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
};

export default PrivacyPolicy;
