import React, { useRef, useState } from 'react';
import {
  Sparkles,
  Users,
  ClipboardCheck,
  CalendarHeart,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ChevronDown,
  MapPin,
  Clock,
  ExternalLink,
  Star,
  Flame
} from 'lucide-react';
import { WO_CONFIG, INITIAL_FAQS, INITIAL_TESTIMONIALS } from '../../data/woConfigData';

const ADVANTAGE_ICONS = [CalendarHeart, ClipboardCheck, Users, MessageCircle];

export function AdvantagesSection({ woConfig = WO_CONFIG, onOpenConsultation }) {
  const cfg = { ...WO_CONFIG, ...woConfig };
  const advantages = (cfg.advantages || WO_CONFIG.advantages).filter((a) => a.enabled !== false);

  return (
    <section
      id="keunggulan-section"
      className="py-14 sm:py-20 bg-[#FAF8F3] border-b border-[#E6D7B9]/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A7B43]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Mengapa Memilih Kami</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] leading-tight">
              Pendampingan Terstruktur untuk{' '}
              <span className="italic text-[#3F5E4D]">Hari Bahagia yang Tenang</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenConsultation}
            className="self-start md:self-auto btn-glass-subtle px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#1FA855]" />
            <span>Jadwalkan Free Konsultasi 1-on-1</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {advantages.map((item, idx) => {
            const Icon = ADVANTAGE_ICONS[idx % ADVANTAGE_ICONS.length];
            return (
              <div
                key={item.id || idx}
                className="bg-white rounded-3xl p-6 border border-[#E6D7B9]/70 shadow-2xs hover:shadow-md hover:border-[#CBD9CF] transition-all duration-300 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#EEF3EF] border border-[#CBD9CF] text-[#3F5E4D] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#1F2421] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-2 border-t border-stone-100 text-[10.5px] font-semibold text-[#9A7B43] uppercase tracking-wider">
                  Standar Layanan {cfg.name.split(' ')[0]}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FeaturedCatalogSection({
  packages = [],
  onSelectPackage,
  onOpenFullCatalog
}) {
  const sliderRef = useRef(null);

  const featuredPackages = [...packages].sort(
    (a, b) =>
      Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)) ||
      (b.timesBooked || 0) - (a.timesBooked || 0)
  );

  const scrollSlider = (dir) => {
    const el = sliderRef.current;
    if (!el) return;
    const step = Math.min(360, el.clientWidth * 0.82);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section
      id="paket-preview-section"
      className="py-14 sm:py-20 bg-[#F4EFE6]/60 border-b border-[#E6D7B9]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A7B43]">
              <Flame className="w-3.5 h-3.5" />
              <span>Paket Populer &amp; Most Booked</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] leading-tight">
              Pilihan Paket <span className="italic text-[#3F5E4D]">Wedding Organizer</span>
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 max-w-xl">
              Klik paket untuk melihat rincian fasilitas, simulasi add-on opsional, serta cek tanggal langsung via WhatsApp.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollSlider(-1)}
              aria-label="Geser kiri"
              className="w-10 h-10 rounded-full bg-white border border-[#E6D7B9] text-[#3F5E4D] hover:bg-[#EEF3EF] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollSlider(1)}
              aria-label="Geser kanan"
              className="w-10 h-10 rounded-full bg-white border border-[#E6D7B9] text-[#3F5E4D] hover:bg-[#EEF3EF] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenFullCatalog}
              className="btn-glass-primary px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Semua Paket</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Horizontal Card Slider */}
        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto no-scrollbar pb-3 snap-x snap-mandatory"
        >
          {featuredPackages.map((pkg) => (
            <article
              key={pkg.id}
              onClick={() => onSelectPackage(pkg)}
              className="snap-start flex-shrink-0 w-[290px] sm:w-[330px] bg-white rounded-3xl border border-[#E6D7B9]/80 overflow-hidden shadow-2xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EEF3EF]">
                <img
                  src={pkg.images?.[0] || '/images/qatalog/jbq_01_akad_blush_studio.jpg'}
                  alt={pkg.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-1 rounded-full bg-[#1C221E]/80 backdrop-blur-md text-white text-[10px] font-bold tracking-wider">
                    {pkg.code}
                  </span>
                  {pkg.isBestSeller && (
                    <span className="px-2.5 py-1 rounded-full bg-[#B5945B] text-white text-[10px] font-bold">
                      Best Seller
                    </span>
                  )}
                </div>
                <span
                  className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold backdrop-blur-md ${
                    pkg.status === 'Limited'
                      ? 'bg-amber-50/95 text-amber-800 border border-amber-200'
                      : 'bg-emerald-50/95 text-emerald-800 border border-emerald-200'
                  }`}
                >
                  {pkg.status === 'Limited' ? 'Slot Terbatas' : 'Tersedia'}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#3F5E4D] bg-[#EEF3EF] px-2.5 py-0.5 rounded-full">
                      {pkg.category}
                    </span>
                    <span className="text-stone-500 font-medium">
                      {pkg.paxLabel} • {pkg.crewCount} Crew
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#1F2421] group-hover:text-[#3F5E4D] transition-colors leading-snug line-clamp-2">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
                      Harga Mulai
                    </p>
                    <p className="font-serif text-xl font-bold text-[#3F5E4D]">
                      Rp{(pkg.basePrice || 0).toLocaleString('id-ID')}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#9A7B43] group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                    Detail &amp; Add-on <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqAndLocationSection({
  woConfig = WO_CONFIG,
  faqs = INITIAL_FAQS,
  testimonials = INITIAL_TESTIMONIALS
}) {
  const cfg = { ...WO_CONFIG, ...woConfig };
  const [openFaqId, setOpenFaqId] = useState(faqs[0]?.id || null);
  const mapsQuery = encodeURIComponent(cfg.address || cfg.city);

  return (
    <section id="faq-lokasi-section" className="py-14 sm:py-20 bg-[#FAF8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Testimonials Strip */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A7B43]">
              Cerita Pasangan Pengantin
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421]">
              Dipercaya oleh <span className="italic text-[#3F5E4D]">Ratusan Keluarga</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-3xl p-6 border border-[#E6D7B9]/75 shadow-2xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-[#B5945B]">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-[13px] text-stone-600 leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-3 border-t border-stone-100">
                  <p className="font-serif text-lg font-bold text-[#1F2421]">{t.name}</p>
                  <p className="text-[11px] text-[#3F5E4D] font-medium">{t.event}</p>
                  <p className="text-[10.5px] text-stone-400 mt-0.5">{t.packageName}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ + Office Location Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* FAQ Accordion */}
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A7B43]">
                Pertanyaan Umum (FAQ)
              </span>
              <h3 className="font-serif text-3xl font-semibold text-[#1F2421]">
                Informasi Penting Sebelum <span className="italic text-[#3F5E4D]">Lock Date</span>
              </h3>
            </div>

            <div className="space-y-3 pt-1">
              {faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-2xl border transition-all ${
                      isOpen
                        ? 'bg-white border-[#CBD9CF] shadow-xs'
                        : 'bg-white/75 border-[#E6D7B9]/70 hover:bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-semibold text-[#1F2421]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#3F5E4D] flex-shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-[13px] text-stone-600 leading-relaxed border-t border-stone-100 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Office / Gallery Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-[#E6D7B9] shadow-sm space-y-5">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#9A7B43]">
                Galeri &amp; Ruang Konsultasi
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#1F2421] mt-1">
                Kunjungi Kantor {cfg.name}
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Diskusikan konsep acara, referensi dekorasi, dan simulasi anggaran secara langsung bersama planner kami.
              </p>
            </div>

            <div className="space-y-3.5 text-xs text-stone-600">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF8F3] border border-[#E6D7B9]/60">
                <MapPin className="w-4 h-4 text-[#3F5E4D] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#1F2421]">Alamat Galeri</p>
                  <p className="mt-0.5 leading-relaxed">{cfg.address}</p>
                  <p className="text-[11px] text-[#9A7B43] font-medium mt-1">{cfg.city}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF8F3] border border-[#E6D7B9]/60">
                <Clock className="w-4 h-4 text-[#3F5E4D] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#1F2421]">Jam Konsultasi</p>
                  <p className="mt-0.5 leading-relaxed">{cfg.openingHours}</p>
                </div>
              </div>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
              target="_blank"
              rel="noreferrer"
              className="btn-glass-primary w-full py-3 rounded-2xl text-xs font-semibold flex items-center justify-center gap-2"
            >
              <span>Buka Lokasi di Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
