import React, { useMemo, useState } from 'react';
import {
  Camera,
  Building2,
  Handshake,
  Shirt,
  MapPin,
  Users,
  Sparkles,
  ArrowRight,
  MessageCircle,
  X
} from 'lucide-react';
import { WO_CONFIG } from '../../data/woConfigData';

export function PortfolioSection({ portfolio = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [activeItem, setActiveItem] = useState(null);

  const categories = useMemo(() => {
    const set = new Set(['Semua']);
    portfolio.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [portfolio]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'Semua') return portfolio;
    return portfolio.filter((p) => p.category === selectedCategory);
  }, [portfolio, selectedCategory]);

  return (
    <section
      id="portofolio-section"
      className="py-14 sm:py-20 bg-white border-b border-[#E6D7B9]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A7B43]">
              <Camera className="w-3.5 h-3.5" />
              <span>Portofolio Pernikahan</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] leading-tight">
              Dokumentasi Nyata <span className="italic text-[#3F5E4D]">Momen Bahagia Klien</span>
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Rangkaian hasil karya dekorasi, busana @seruni.attire, dan eksekusi Hari-H di berbagai gedung favorit Kota Padang.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#3F5E4D] text-white shadow-xs'
                    : 'bg-[#FAF8F3] text-stone-600 border border-[#E6D7B9] hover:border-[#3F5E4D]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <article
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group bg-[#FAF8F3] rounded-3xl overflow-hidden border border-[#E6D7B9]/80 shadow-2xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EEF3EF]">
                <img
                  src={item.image || '/images/qatalog/jbq_01_akad_blush_studio.jpg'}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#1C221E]/80 backdrop-blur-md text-white text-[10px] font-bold">
                  {item.category}
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 text-[#3F5E4D] text-[10px] font-bold">
                  {item.pax}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold text-[#9A7B43]">
                    {item.couple} • {item.date}
                  </p>
                  <h3 className="font-serif text-xl font-bold text-[#1F2421] group-hover:text-[#3F5E4D] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <p className="pt-2.5 border-t border-[#E6D7B9]/60 text-[11px] text-stone-500 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#3F5E4D] flex-shrink-0" />
                  <span className="truncate font-medium">{item.venue}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Portfolio Lightbox Modal */}
      {activeItem && (
        <div
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-50 bg-[#1C221E]/75 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#E6D7B9]"
          >
            <div className="relative aspect-[16/10] bg-stone-900">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white hover:bg-black/80 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span className="px-2.5 py-0.5 rounded-full bg-[#EEF3EF] text-[#3F5E4D] font-bold">
                  {activeItem.category}
                </span>
                <span className="text-[#9A7B43] font-bold">
                  {activeItem.couple} • {activeItem.date}
                </span>
                <span className="text-stone-400">• {activeItem.pax}</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#1F2421]">
                {activeItem.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {activeItem.summary}
              </p>
              <p className="text-xs font-semibold text-[#3F5E4D] flex items-center gap-1.5 pt-1">
                <MapPin className="w-4 h-4" />
                <span>Venue: {activeItem.venue}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function VendorAndVenueSection({
  venues = [],
  vendors = [],
  attires = [],
  packages = [],
  woConfig = WO_CONFIG,
  onSelectPackage
}) {
  const [activeTab, setActiveTab] = useState('venues'); // 'venues' | 'vendors' | 'attires'
  const cfg = { ...WO_CONFIG, ...woConfig };

  const handleOpenVenuePackage = (pkgCode) => {
    const found = packages.find(
      (p) => (p.code || '').toLowerCase() === (pkgCode || '').toLowerCase()
    );
    if (found && onSelectPackage) {
      onSelectPackage(found);
    }
  };

  const makeInquiryWa = (subject) =>
    `https://api.whatsapp.com/send?phone=${cfg.whatsappNumber}&text=${encodeURIComponent(
      `Halo ${cfg.admin1Name || 'Admin'} ${cfg.name}, saya ingin tanya informasi & ketersediaan untuk *${subject}*. Mohon infonya ya!`
    )}`;

  return (
    <section
      id="vendor-venue-section"
      className="py-14 sm:py-20 bg-[#F4EFE6]/65 border-b border-[#E6D7B9]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A7B43]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Direktori Venue &amp; Vendor Terkurasi</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] leading-tight">
              Gedung Rekanan Padang &amp;{' '}
              <span className="italic text-[#3F5E4D]">Vendor One Stop Solution</span>
            </h2>
          </div>

          {/* Tab Switcher */}
          <div className="inline-flex p-1.5 rounded-2xl bg-white border border-[#E6D7B9] self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('venues')}
              className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'venues'
                  ? 'bg-[#3F5E4D] text-white shadow-xs'
                  : 'text-stone-600 hover:text-[#3F5E4D]'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Venue Padang ({venues.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('vendors')}
              className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'vendors'
                  ? 'bg-[#3F5E4D] text-white shadow-xs'
                  : 'text-stone-600 hover:text-[#3F5E4D]'
              }`}
            >
              <Handshake className="w-3.5 h-3.5" />
              <span>Vendor Rekanan ({vendors.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('attires')}
              className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'attires'
                  ? 'bg-[#3F5E4D] text-white shadow-xs'
                  : 'text-stone-600 hover:text-[#3F5E4D]'
              }`}
            >
              <Shirt className="w-3.5 h-3.5" />
              <span>Koleksi Attire ({attires.length})</span>
            </button>
          </div>
        </div>

        {/* VENUES GRID */}
        {activeTab === 'venues' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fadeIn">
            {venues.map((v) => {
              const linkedPkg = packages.find(
                (p) => (p.code || '').toLowerCase() === (v.recommendedPackage || '').toLowerCase()
              );
              return (
                <div
                  key={v.id}
                  className="bg-white rounded-3xl overflow-hidden border border-[#E6D7B9]/80 shadow-2xs hover:shadow-md transition-all grid grid-cols-1 sm:grid-cols-12"
                >
                  <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto bg-[#EEF3EF]">
                    <img
                      src={v.image || '/images/qatalog/jbq_02_minang_maroon_couple_studio.jpg'}
                      alt={v.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#1C221E]/80 text-white text-[10px] font-bold">
                      {v.type}
                    </span>
                  </div>

                  <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold text-[#9A7B43] flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{v.area}</span>
                      </p>
                      <h3 className="font-serif text-xl font-bold text-[#1F2421] leading-snug">
                        {v.name}
                      </h3>
                      <p className="text-[11px] font-semibold text-[#3F5E4D] inline-flex items-center gap-1 bg-[#EEF3EF] px-2.5 py-0.5 rounded-full">
                        <Users className="w-3 h-3" />
                        <span>Kapasitas {v.capacity}</span>
                      </p>
                      <p className="text-xs text-stone-600 leading-relaxed pt-1">
                        {v.highlights}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center gap-2">
                      {linkedPkg && (
                        <button
                          type="button"
                          onClick={() => handleOpenVenuePackage(v.recommendedPackage)}
                          className="btn-glass-primary px-3.5 py-2 rounded-xl text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>Lihat Paket {linkedPkg.code}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <a
                        href={makeInquiryWa(`Venue ${v.name}`)}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-bold inline-flex items-center gap-1 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#1FA855]" />
                        <span>Cek Jadwal Gedung</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* VENDORS GRID */}
        {activeTab === 'vendors' && (
          <div className="space-y-4 animate-fadeIn">
            <p className="text-xs text-stone-600 bg-white/80 px-4 py-2.5 rounded-2xl border border-[#E6D7B9]/70">
              Berikut daftar unit <strong>In-House</strong> dan <strong>Vendor Rekanan</strong> yang bekerja sama dengan {cfg.name} — dapat dipilih sebagai bagian dari Paket All-In maupun dikonsultasikan secara terpisah.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {vendors.map((vnd) => (
                <div
                  key={vnd.id}
                  className="bg-white rounded-3xl p-5 border border-[#E6D7B9]/80 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#EEF3EF] text-[#3F5E4D] text-[10.5px] font-bold">
                        {vnd.category}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                          vnd.status === 'In-House'
                            ? 'bg-[#F8F3E8] text-[#9A7B43] border-[#E6D7B9]'
                            : 'bg-stone-50 text-stone-600 border-stone-200'
                        }`}
                      >
                        {vnd.status}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#1F2421] leading-snug">
                      {vnd.name}
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {vnd.specialty}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-stone-500 truncate">
                      {vnd.instagram || cfg.instagram}
                    </span>
                    <a
                      href={makeInquiryWa(`Vendor ${vnd.name} (${vnd.category})`)}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#3F5E4D] hover:text-[#1FA855] font-bold inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#1FA855]" />
                      <span>Tanya Vendor</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ATTIRE COLLECTION GRID (@seruni.attire) */}
        {activeTab === 'attires' && (
          <div className="space-y-4 animate-fadeIn">
            <p className="text-xs text-stone-600 bg-white/80 px-4 py-2.5 rounded-2xl border border-[#E6D7B9]/70">
              Koleksi busana resmi <strong>@seruni.attire</strong> — tersedia untuk dipilih dalam Paket All-In maupun disewa terpisah (pengantin, orang tua, &amp; keluarga).
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {attires.map((atr) => (
                <div
                  key={atr.id}
                  className="bg-white rounded-3xl overflow-hidden border border-[#E6D7B9]/80 shadow-2xs hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-[#EEF3EF] overflow-hidden">
                    <img
                      src={atr.image || '/images/qatalog/jbq_01_akad_blush_studio.jpg'}
                      alt={atr.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#1C221E]/80 text-white text-[10px] font-bold">
                      {atr.code} • {atr.category}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F8F3E8] border border-[#E6D7B9] text-[#9A7B43] text-[10px] font-bold">
                        {atr.availability}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-[#1F2421] leading-snug">
                        {atr.name}
                      </h3>
                      <p className="text-xs text-stone-600 leading-relaxed">{atr.note}</p>
                    </div>
                    <div className="pt-3 border-t border-stone-100">
                      <a
                        href={makeInquiryWa(`Koleksi Attire ${atr.name} (${atr.code}) @seruni.attire`)}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full py-2.5 px-3.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#1FA855]" />
                        <span>Tanya / Pilih Busana Ini via WA</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
