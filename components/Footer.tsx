import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin, MessageCircle, User, Calendar, Play } from 'lucide-react';
import { APP_NAME, CONTACT_EMAIL, NAV_LINKS, WHATSAPP_NUMBER, SOCIAL_LINKS } from '../constants';

type SocialPost = {
  id: string;
  url: string;
  thumbnail?: string;
  caption?: string;
  likes?: number;
  views?: number;
  isVideo?: boolean;
  type: 'instagram' | 'tiktok';
  timestamp?: number;
};

type SocialFeedCache = {
  lastUpdated: string | null;
  instagram: SocialPost[];
  tiktok: SocialPost[];
};

const Footer: React.FC = () => {
  const [form, setForm] = useState({ name: '', date: '', type: 'Pakej Lengkap' });
  const [feedPosts, setFeedPosts] = useState<SocialPost[]>([]);
  const [feedLoading, setFeedLoading] = useState(true);
  const [feedError, setFeedError] = useState<string | null>(null);
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=Assalamualaikum, saya nak tanya tentang servis The Tulip Weddings`;

  const loadFeed = async (signal?: AbortSignal) => {
    setFeedLoading(true);
    setFeedError(null);

    try {
      const response = await fetch('/social-feed.json', { signal });
      if (!response.ok) {
        throw new Error('Feed tidak dapat dimuatkan sekarang.');
      }

      const data: SocialFeedCache = await response.json();
      const merged = [...(data.instagram || []), ...(data.tiktok || [])]
        .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
        .slice(0, 12);

      setFeedPosts(merged);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }

      setFeedPosts([]);
      setFeedError('Feed media sosial tidak dapat dimuatkan. Anda masih boleh lihat akaun rasmi kami di Instagram dan TikTok.');
    } finally {
      setFeedLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    loadFeed(controller.signal);

    return () => controller.abort();
  }, []);

  const handleExpressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const date = form.date.trim();
    if (!name) return;

    const text = [
      'Assalamualaikum, saya nak check tarikh kosong untuk majlis.',
      '',
      '*Enquiry Dari Footer Website*',
      '',
      `Nama: ${name}`,
      `Tarikh: ${date || 'Belum ada'}`,
      `Minat: ${form.type}`,
      '',
      'Boleh check kekosongan?'
    ].join('\n');

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* SOCIAL MEDIA FEED (SCROLLING GRID) */}
      <div className="w-full bg-surface border-t border-gray-200 overflow-hidden py-14 relative z-40">
        <div className="container mx-auto px-4 mb-9">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="font-serif text-3xl md:text-4xl font-medium text-charcoal mb-2">Foto dan video majlis</h3>
              <p className="text-gray-600 text-sm max-w-lg">Sorotan majlis daripada Instagram kami. Ikuti akaun rasmi untuk melihat hantaran terbaharu.</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
              <a
                href={SOCIAL_LINKS.INSTAGRAM}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto flex justify-center items-center gap-2 bg-white text-charcoal border border-gray-200 px-5 py-3 rounded-xl font-medium hover:border-primaryDark hover:text-primaryDark transition-colors duration-200"
              >
                <Instagram size={18} />
                <span>@thetulip_wedding</span>
              </a>
              <a
                href={SOCIAL_LINKS.TIKTOK}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto flex justify-center items-center gap-2 bg-white text-charcoal border border-gray-200 px-5 py-3 rounded-xl font-medium hover:border-primaryDark hover:text-primaryDark transition-colors duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>
                <span>@dtulip_wedding</span>
              </a>
            </div>
          </div>
        </div>

        {/* SCROLLING FEED PREVIEW — reads from /social-feed.json (scraped cache) */}
        {feedLoading ? (
          <div className="flex gap-4 px-4 overflow-hidden" aria-live="polite" aria-label="Sedang memuatkan feed media sosial">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="w-48 h-48 md:w-56 md:h-56 shrink-0 rounded-2xl bg-gray-100 animate-pulse" />
            ))}
          </div>
        ) : feedPosts.length > 0 ? (
          <div
            className="relative w-full overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            }}
          >
            {/* Duplicate array for seamless infinite loop */}
            <div className="flex gap-4 w-max animate-marquee hover:[animation-play-state:paused] px-4">
              {[...feedPosts, ...feedPosts].map((post, idx) => {
                const isIG = post.type === 'instagram';
                const link = post.url;
                const thumb = post.thumbnail;
                return (
                  <a
                    key={`${post.id}-${idx}`}
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Buka post ${isIG ? 'Instagram' : 'TikTok'} ${post.caption ? `: ${post.caption.slice(0, 80)}` : ''}`}
                    className="relative group w-48 h-48 md:w-56 md:h-56 shrink-0 rounded-2xl overflow-hidden cursor-pointer bg-gray-100 block shadow-sm hover:shadow-xl transition-all duration-300"
                  >
                    {/* Thumbnail */}
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={post.caption || 'Social post'}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                        crossOrigin="anonymous"
                      />
                    ) : (
                      <div className="w-full h-full bg-silver flex items-center justify-center">
                        {isIG ? <Instagram className="text-primaryDark w-10 h-10" /> : <Play className="text-charcoal w-10 h-10" />}
                      </div>
                    )}

                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2 p-3">
                      {isIG ? (
                        <Instagram className="text-white w-7 h-7" />
                      ) : (
                        <svg className="text-white w-7 h-7" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05z" /></svg>
                      )}
                      {post.caption && (
                        <p className="text-white text-[10px] text-center leading-tight line-clamp-2 opacity-90">{post.caption}</p>
                      )}
                    </div>

                    {/* Platform badge */}
                    <div aria-hidden="true" className={`absolute top-2 left-2 w-5 h-5 rounded-full flex items-center justify-center ${isIG ? 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600' : 'bg-black'
                      }`}>
                      {isIG
                        ? <Instagram className="text-white" size={10} />
                        : <svg className="text-white" width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05z" /></svg>
                      }
                    </div>

                    {/* Video indicator */}
                    {post.isVideo && (
                      <div aria-hidden="true" className="absolute top-2 right-2">
                        <Play className="text-white drop-shadow" size={14} fill="white" />
                      </div>
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="container mx-auto px-4">
            <div className="bg-silver border border-gray-200 rounded-xl p-8 text-center" role="status" aria-live="polite">
              <Instagram className="text-gray-400 mx-auto mb-3" size={32} />
              <p className="text-gray-600 text-sm font-medium">{feedError ? 'Feed tidak tersedia buat masa ini.' : 'Feed belum dimuatkan.'}</p>
              <p className="text-gray-500 text-xs mt-1 max-w-md mx-auto">
                {feedError || 'Jalankan '}
                {!feedError && <code className="bg-gray-100 px-1.5 py-0.5 rounded text-pink-600">npm run scrape</code>}
                {!feedError && ' untuk memuatkan post Instagram & TikTok.'}
              </p>
              {feedError && (
                <button
                  type="button"
                  onClick={() => loadFeed()}
                  className="mt-4 inline-flex items-center justify-center rounded-xl bg-charcoal px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-charcoalLight"
                >
                  Cuba Lagi
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Availability form */}
      <section className="relative bg-charcoal">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-8 border-b border-white/10 py-12 sm:py-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
            <div>
              <h2 className="font-serif text-3xl font-medium leading-tight text-white sm:text-4xl">
                Rancang Majlis Anda
              </h2>
              <p className="mt-3 max-w-sm text-base leading-relaxed text-gray-300">
                Terus semak kekosongan tarikh majlis anda:
              </p>
            </div>

            <form onSubmit={handleExpressSubmit} className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="footer-name" className="mb-2 block text-sm font-medium text-white">Nama anda</label>
                  <input
                    id="footer-name"
                    type="text"
                    inputMode="text"
                    placeholder="Nama"
                    className="min-h-12 w-full rounded-lg border border-white/20 bg-white px-4 py-3 text-base text-charcoal placeholder:text-gray-500 focus:border-white focus:outline-none focus:ring-2 focus:ring-pink-300"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    autoComplete="name"
                    maxLength={80}
                    required
                  />
                </div>
                <div className="min-w-0">
                  <label htmlFor="footer-date" className="mb-2 block text-sm font-medium text-white">Tarikh majlis</label>
                  <input
                    id="footer-date"
                    type="text"
                    placeholder="Tarikh Majlis"
                    className="min-h-12 w-full rounded-lg border border-white/20 bg-white px-4 py-3 text-base text-charcoal placeholder:text-gray-500 focus:border-white focus:outline-none focus:ring-2 focus:ring-pink-300"
                    value={form.date}
                    onChange={e => setForm({ ...form, date: e.target.value })}
                    autoComplete="off"
                    maxLength={80}
                    aria-describedby="footer-date-help"
                  />
                </div>
              </div>

              <p id="footer-date-help" className="text-sm leading-relaxed text-gray-300">
                Contoh: 12 Disember 2027 atau hujung tahun 2027.
              </p>
              <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-xl bg-primaryDark px-6 py-3 text-base font-medium text-white transition-colors hover:bg-pink-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                <MessageCircle size={18} aria-hidden="true" /> Semak Tarikh
              </button>
            </form>
          </div>
        </div>

        {/* MAIN FOOTER LINKS */}
        <footer className="w-full pt-10 pb-6 border-t border-white/5 relative z-40">
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* Brand */}
              <div className="space-y-4">
                <Link to="/" className="block">
                  <img
                    src="/assets/images/logo/logo-tulip-icon.svg"
                    alt={APP_NAME}
                    className="h-12 w-auto opacity-90 hover:opacity-100 transition-opacity"
                  />
                </Link>
                <p className="text-gray-300 text-sm leading-relaxed max-w-sm">
                  Pakej perkahwinan, katering, busana, pelamin dan dewan di Batu Pahat, Johor.
                </p>
                <div className="flex space-x-3 pt-1">
                  <a href={SOCIAL_LINKS.INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Buka Instagram The Tulip Weddings" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-pink-600 hover:border-pink-600 hover:text-white transition-all text-gray-400">
                    <Instagram size={14} />
                  </a>
                  <a href={SOCIAL_LINKS.FACEBOOK} target="_blank" rel="noreferrer" aria-label="Buka Facebook The Tulip Weddings" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-pink-600 hover:border-pink-600 hover:text-white transition-all text-gray-400">
                    <Facebook size={14} />
                  </a>
                  <a href={SOCIAL_LINKS.TIKTOK} target="_blank" rel="noreferrer" aria-label="Buka TikTok The Tulip Weddings" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-pink-600 hover:border-pink-600 hover:text-white transition-all text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-serif text-base font-bold mb-4 text-white tracking-wide">Menu</h4>
                <ul className="space-y-2">
                  {NAV_LINKS.map(link => (
                    <li key={link.name}>
                      <Link to={link.path} className="text-gray-300 hover:text-white text-sm transition-colors flex items-center gap-2 group">
                        <span className="w-1 h-1 bg-pink-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="font-serif text-base font-bold mb-4 text-white tracking-wide">Hubungi</h4>
                <ul className="space-y-3 text-xs text-gray-400 font-light">
                  <li className="flex items-start gap-3">
                    <MapPin size={14} className="text-pink-600 shrink-0 mt-0.5" />
                    <span>Jalan Parit Botak, Parit Daun, Parit Raja,<br />Batu Pahat, Malaysia, 86400</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone size={14} className="text-pink-600 shrink-0" />
                    <span>+6012 770 7912</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail size={14} className="text-pink-600 shrink-0" />
                    <span>{CONTACT_EMAIL}</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-300">
              <p>&copy; {new Date().getFullYear()} {APP_NAME}. Hak cipta terpelihara.</p>
              <div className="flex space-x-6 mt-2 md:mt-0">
                <Link to="/privacy-policy" className="hover:text-white transition-colors">Dasar Privasi</Link>
                <Link to="/terms-of-service" className="hover:text-white transition-colors">Terma Perkhidmatan</Link>
              </div>
            </div>
          </div>
        </footer>
      </section>

      {/* FIXED FLOATING WHATSAPP CTA */}
      <a
        href={waLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Buka WhatsApp The Tulip Weddings"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group"
      >
        <div className="hidden md:flex flex-col items-end mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="bg-white text-charcoal px-3 py-1.5 rounded-lg shadow-lg text-xs font-semibold mb-1">
            WhatsApp kami
          </span>
        </div>
        <div className="relative">
          <div className="w-14 h-14 bg-primaryDark hover:bg-pink-800 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-300 transform hover:scale-105 border-2 border-white/40">
            <MessageCircle size={28} fill="white" />
          </div>
        </div>
      </a>
    </>
  );
};

export default Footer;
