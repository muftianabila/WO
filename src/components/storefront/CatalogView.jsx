import React, { useMemo, useState } from 'react';
import {
  Search,
  ArrowLeft,
  Users,
  Sparkles,
  ArrowRight,
  SlidersHorizontal
} from 'lucide-react';
import { PACKAGE_CATEGORIES } from '../../data/packageData';

const PAX_FILTERS = [
  { id: 'ALL', label: 'Semua Kapasitas' },
  { id: 'SMALL', label: '≤ 150 Pax (Intimate)' },
  { id: 'MEDIUM', label: '151 – 400 Pax' },
  { id: 'LARGE', label: '> 400 Pax (Grand)' }
];

export function CatalogView({ packages = [], onSelectPackage, onBackToHome }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedPax, setSelectedPax] = useState('ALL');

  const filteredPackages = useMemo(() => {
    const q = search.trim().toLowerCase();
    return packages.filter((pkg) => {
      if (selectedCategory !== 'ALL' && pkg.category !== selectedCategory) return false;

      const pax = Number(pkg.paxCount || 0);
      if (selectedPax === 'SMALL' && pax > 150) return false;
      if (selectedPax === 'MEDIUM' && (pax <= 150 || pax > 400)) return false;
      if (selectedPax === 'LARGE' && pax <= 400) return false;

      if (!q) return true;
      return (
        (pkg.name || '').toLowerCase().includes(q) ||
        (pkg.code || '').toLowerCase().includes(q) ||
        (pkg.category || '').toLowerCase().includes(q) ||
        (pkg.description || '').toLowerCase().includes(q)
      );
    });
  }, [packages, search, selectedCategory, selectedPax]);

  return (
    <section className="py-10 sm:py-14 bg-[#FAF8F3] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-[#3F5E4D] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Beranda</span>
            </button>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421]">
              Katalog Paket <span className="italic text-[#3F5E4D]">Wedding Organizer</span>
            </h1>
            <p className="text-xs sm:text-sm text-stone-600">
              Filter berdasarkan konsep acara &amp; kapasitas tamu (pax), lalu klik paket untuk simulasi add-on dan cek tanggal via WhatsApp.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#E6D7B9] text-xs font-semibold text-[#3F5E4D]">
            <Sparkles className="w-3.5 h-3.5 text-[#B5945B]" />
            <span>{filteredPackages.length} Paket Ditampilkan</span>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#E6D7B9]/80 shadow-2xs space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-7 relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama paket atau kode (misal: WO-01, Intimate, Minang)..."
                className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-[#FAF8F3] border border-[#E6D7B9]/80 text-xs sm:text-sm focus:outline-none focus:border-[#3F5E4D]"
              />
            </div>

            <div className="md:col-span-5 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#3F5E4D] flex-shrink-0" />
              <select
                value={selectedPax}
                onChange={(e) => setSelectedPax(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF8F3] border border-[#E6D7B9]/80 text-xs sm:text-sm font-medium text-stone-700 focus:outline-none focus:border-[#3F5E4D]"
              >
                {PAX_FILTERS.map((f) => (
                  <option key={f.id} value={f.id}>
                    Kapasitas: {f.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === 'ALL'
                  ? 'bg-[#3F5E4D] text-white shadow-xs'
                  : 'bg-[#FAF8F3] text-stone-600 border border-[#E6D7B9]/80 hover:border-[#3F5E4D]'
              }`}
            >
              Semua Kategori
            </button>
            {PACKAGE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#3F5E4D] text-white shadow-xs'
                    : 'bg-[#FAF8F3] text-stone-600 border border-[#E6D7B9]/80 hover:border-[#3F5E4D]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Package Grid */}
        {filteredPackages.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 border border-[#E6D7B9]/70 text-center space-y-3">
            <p className="font-serif text-2xl font-bold text-[#1F2421]">
              Paket tidak ditemukan
            </p>
            <p className="text-xs text-stone-500">
              Coba ubah kata kunci pencarian, kategori, atau filter kapasitas tamu.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedCategory('ALL');
                setSelectedPax('ALL');
              }}
              className="btn-glass-subtle px-5 py-2 rounded-full text-xs font-semibold cursor-pointer"
            >
              Reset Semua Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPackages.map((pkg) => (
              <article
                key={pkg.id}
                onClick={() => onSelectPackage(pkg)}
                className="bg-white rounded-3xl border border-[#E6D7B9]/80 overflow-hidden shadow-2xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EEF3EF]">
                  <img
                    src={pkg.images?.[0] || '/images/qatalog/jbq_01_akad_blush_studio.jpg'}
                    alt={pkg.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex gap-1.5">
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
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-[#3F5E4D] bg-[#EEF3EF] px-2.5 py-0.5 rounded-full">
                        {pkg.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-stone-500 font-medium">
                        <Users className="w-3.5 h-3.5 text-[#9A7B43]" />
                        {pkg.paxLabel} • {pkg.crewCount} Crew
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-[#1F2421] group-hover:text-[#3F5E4D] transition-colors leading-snug">
                      {pkg.name}
                    </h3>

                    <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-stone-100 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
                        Harga Dasar
                      </p>
                      <p className="font-serif text-2xl font-bold text-[#3F5E4D]">
                        Rp{(pkg.basePrice || 0).toLocaleString('id-ID')}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#9A7B43] inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      Lihat Detail <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
