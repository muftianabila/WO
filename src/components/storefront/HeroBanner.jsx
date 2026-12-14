import React from 'react';
import { ArrowRight, Sparkles, MessageCircle, ShieldCheck, CalendarCheck2 } from 'lucide-react';
import { WO_CONFIG } from '../../data/woConfigData';

export function HeroBanner({
  woConfig = WO_CONFIG,
  packagesCount = 6,
  startingPrice = 12500000,
  onExploreCatalog,
  onOpenConsultation
}) {
  const cfg = { ...WO_CONFIG, ...woConfig };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F4EFE6] via-[#FAF8F3] to-[#FAF8F3] border-b border-[#E6D7B9]/60">
      {/* Subtle Botanical & Champagne Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#CBD9CF]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#E6D7B9]/35 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 border border-[#E6D7B9] shadow-2xs text-[11px] font-semibold text-[#3F5E4D]">
              <Sparkles className="w-3.5 h-3.5 text-[#B5945B]" />
              <span>{cfg.name} • {cfg.city}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-semibold text-[#1F2421] leading-[1.08] tracking-tight">
              {cfg.heroTitle}{' '}
              <span className="italic text-[#3F5E4D] font-medium">
                {cfg.heroHighlight}
              </span>{' '}
              {cfg.heroTitleSuffix}
            </h1>

            <p className="text-sm sm:text-[15.5px] text-stone-600 leading-relaxed max-w-xl">
              {cfg.heroDesc}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="btn-glass-primary px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Lihat Paket Pernikahan</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenConsultation}
                className="btn-glass px-5 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-[#2F4A3B] inline-flex items-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#1FA855]" />
                <span>Cek Tanggal &amp; Konsultasi WA</span>
              </button>
            </div>

            {/* Key Quick Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5 pt-4 border-t border-[#E6D7B9]/70 max-w-lg">
              <div>
                <p className="text-[10.5px] uppercase tracking-wider text-stone-500 font-semibold">
                  Pilihan Paket
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2421] mt-0.5">
                  {packagesCount}+
                </p>
                <p className="text-[11px] text-stone-500">All-In &amp; WO Only</p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wider text-stone-500 font-semibold">
                  Mulai Dari
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#3F5E4D] mt-0.5">
                  {startingPrice > 0
                    ? `Rp${(startingPrice / 1000000).toFixed(1).replace('.0', '')} Jt`
                    : 'Custom'}
                </p>
                <p className="text-[11px] text-stone-500">Bisa Simulasi Add-on</p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wider text-stone-500 font-semibold">
                  Lock Date DP
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#9A7B43] mt-0.5">
                  {cfg.dpPercent || 30}%
                </p>
                <p className="text-[11px] text-stone-500">Pelunasan H-{cfg.settlementDeadlineDays || 14}</p>
              </div>
            </div>
          </div>

          {/* Right Editorial Photo Collage */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-[28px] overflow-hidden shadow-xl border-4 border-white aspect-[4/5] bg-[#EEF3EF]">
                <img
                  src="/images/qatalog/jbq_01_akad_blush_studio.jpg"
                  alt="Pesona Wedding Organizer Showcase"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C221E]/70 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 glass-panel rounded-2xl p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#9A7B43]">
                      WhatsApp-First Planning
                    </p>
                    <p className="font-serif text-base sm:text-lg font-bold text-[#1F2421] leading-tight">
                      Free Konsultasi 1-on-1 &amp; Cek Tanggal
                    </p>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-[#3F5E4D] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <CalendarCheck2 className="w-5 h-5" />
                  </span>
                </div>
              </div>

              {/* Floating Trust Pill */}
              <div className="hidden sm:flex items-center gap-2.5 absolute -top-4 -left-5 bg-white/95 backdrop-blur-md border border-[#E6D7B9] rounded-2xl px-4 py-2.5 shadow-lg">
                <span className="w-8 h-8 rounded-xl bg-[#EEF3EF] text-[#3F5E4D] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-[#1F2421]">Tim Crew Profesional</p>
                  <p className="text-[10.5px] text-stone-500">Full Rundown &amp; Vendor Handling</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
