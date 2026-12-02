import React from 'react';
import Section from '../components/Section';
import PageHero from '../components/PageHero';

const TermsOfService: React.FC = () => {
  return (
    <>
      <PageHero
        title="Terma Perkhidmatan"
        description="Ringkasan syarat apabila anda menggunakan laman ini dan berurusan dengan The Tulip Weddings."
      />

      <Section bgColor="white">
        <div className="container mx-auto px-4 max-w-3xl text-gray-700 leading-8 space-y-8">
          <div>
            <h2 className="font-serif text-2xl font-bold text-charcoal mb-3">Penggunaan laman</h2>
            <p>
              Kandungan laman ini disediakan untuk tujuan maklumat umum. Butiran pakej, harga, dan ketersediaan tarikh
              tertakluk kepada perubahan dan pengesahan semasa perbincangan rasmi.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-charcoal mb-3">Pertanyaan dan tempahan</h2>
            <p>
              Menghantar pertanyaan melalui laman ini atau WhatsApp tidak dianggap sebagai pengesahan tempahan.
              Tempahan hanya dianggap sah selepas pengesahan bertulis daripada pihak kami dan pemenuhan syarat bayaran
              atau dokumen yang dipersetujui.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-charcoal mb-3">Bahan visual dan kandungan</h2>
            <p>
              Semua gambar, teks, dan bahan penjenamaan di laman ini adalah milik The Tulip Weddings atau digunakan
              dengan kebenaran yang sesuai. Ia tidak boleh disalin atau digunakan semula tanpa izin.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-charcoal mb-3">Perubahan syarat</h2>
            <p>
              Kami boleh mengemas kini syarat ini dari semasa ke semasa untuk memastikan ia selari dengan operasi
              perniagaan dan keperluan pelanggan semasa.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
};

export default TermsOfService;
