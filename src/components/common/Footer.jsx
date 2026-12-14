import React from 'react';
import { WO_CONFIG } from '../../data/woConfigData';
import { MapPin, Clock, MessageCircle, ExternalLink } from 'lucide-react';

function InstagramIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export function Footer({ woConfig = WO_CONFIG }) {
  const cfg = { ...WO_CONFIG, ...woConfig };
  const mapsQuery = encodeURIComponent(cfg.address || cfg.city);

  const wa1Url = `https://api.whatsapp.com/send?phone=${cfg.whatsappNumber}&text=${encodeURIComponent(
    `Halo ${cfg.admin1Name || 'Admin Planner 1'} ${cfg.name}, saya ingin cek ketersediaan tanggal & paket pernikahan.`
  )}`;
  const wa2Url = cfg.whatsappNumber2
    ? `https://api.whatsapp.com/send?phone=${cfg.whatsappNumber2}&text=${encodeURIComponent(
        `Halo ${cfg.admin2Name || 'Admin Planner 2'} ${cfg.name}, saya ingin konsultasi paket custom & vendor pernikahan.`
      )}`
    : null;

  return (
    <footer className="bg-[#1C221E] text-stone-300 pt-14 sm:pt-16 pb-20 sm:pb-12 border-t border-stone-800/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-9 lg:gap-10 pb-10 sm:pb-12 border-b border-white/10">
          {/* Column 1: Brand Identity */}
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src={cfg.logoUrl || '/images/logo-pesona-wedding.png'}
                alt={`Logo ${cfg.name}`}
                className="w-14 h-14 object-cover rounded-full bg-black ring-2 ring-[#DFC38D]/60 flex-shrink-0 shadow-sm"
              />
              <div className="min-w-0">
                <h3 className="font-serif text-2xl font-bold tracking-wide text-white leading-tight">
                  {cfg.name}
                </h3>
                <p className="text-[11px] text-[#DFC38D] font-medium mt-0.5 uppercase tracking-wider">
                  {cfg.tagline}
                </p>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed font-light max-w-md">
              {cfg.heroDesc}
            </p>

            <div className="pt-1 space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-stone-500">
                Media Sosial Resmi
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {cfg.instagram && (
                  <a
                    href={cfg.instagramUrl || 'https://www.instagram.com'}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-[#3F5E4D]/35 border border-white/10 hover:border-[#DFC38D]/40 text-xs text-stone-200 hover:text-[#DFC38D] transition-colors"
                  >
                    <InstagramIcon className="w-3.5 h-3.5 text-[#DFC38D] flex-shrink-0" />
                    <span>{cfg.instagram}</span>
                  </a>
                )}

                {cfg.attireInstagram && (
                  <a
                    href={cfg.attireInstagramUrl || 'https://www.instagram.com/pesona_attire/'}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-[#3F5E4D]/35 border border-white/10 hover:border-[#DFC38D]/40 text-xs text-stone-200 hover:text-[#DFC38D] transition-colors"
                  >
                    <InstagramIcon className="w-3.5 h-3.5 text-[#9BC4AC] flex-shrink-0" />
                    <span>{cfg.attireInstagram}</span>
                  </a>
                )}

                {cfg.linktreeUrl && (
                  <a
                    href={cfg.linktreeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-[#3F5E4D]/35 border border-white/10 hover:border-[#DFC38D]/40 text-xs text-stone-200 hover:text-[#DFC38D] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#DFC38D] flex-shrink-0" />
                    <span>Linktree Resmi</span>
                  </a>
                )}

                {cfg.tiktok && (
                  <a
                    href={cfg.tiktokUrl || 'https://www.tiktok.com'}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-[#3F5E4D]/35 border border-white/10 hover:border-[#DFC38D]/40 text-xs text-stone-200 hover:text-[#DFC38D] transition-colors"
                  >
                    <TikTokIcon className="w-3.5 h-3.5 text-[#9BC4AC] flex-shrink-0" />
                    <span>{cfg.tiktok}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Column 2: Galeri & Kontak WA */}
          <div className="space-y-3 md:col-span-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#DFC38D]">
              Galeri &amp; Kontak WA
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#9BC4AC] flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="leading-relaxed block">{cfg.address}</span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#DFC38D] hover:text-white transition-colors"
                  >
                    <span>Buka Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-[#9BC4AC] flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{cfg.openingHours}</span>
              </li>
              <li className="pt-1 space-y-1.5">
                <a
                  href={wa1Url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-stone-300 hover:text-emerald-300 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>{cfg.admin1Name}: {cfg.whatsappDisplay}</span>
                </a>
                {wa2Url && cfg.whatsappDisplay2 && (
                  <a
                    href={wa2Url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-stone-300 hover:text-emerald-300 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span>{cfg.admin2Name}: {cfg.whatsappDisplay2}</span>
                  </a>
                )}
              </li>
            </ul>
          </div>

          {/* Column 3: Kategori Paket */}
          <div className="space-y-3 md:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#DFC38D]">
              Kategori Paket
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>All-In Ballroom Wedding</li>
              <li>Adat Minang &amp; Tradisional</li>
              <li>Intimate Garden &amp; Villa</li>
              <li>Akad Nikah &amp; WO Hari-H</li>
            </ul>
          </div>

          {/* Column 4: Layanan Utama */}
          <div className="space-y-3 md:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#DFC38D]">
              Layanan Utama
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>Full Wedding Planning</li>
              <li>Manajemen Rundown &amp; Vendor</li>
              <li>Technical Meeting Keluarga</li>
              <li>Free Konsultasi 1-on-1</li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-2 sm:pr-44">
          <p className="text-center sm:text-left">
            &copy; 2026 {cfg.name}. Seluruh Hak Cipta Dilindungi.
          </p>
          <p className="text-stone-500 whitespace-nowrap">{cfg.city}</p>
        </div>
      </div>
    </footer>
  );
}
