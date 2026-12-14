import React, { useMemo, useState } from 'react';
import {
  X,
  Search,
  CheckCircle2,
  Circle,
  CalendarHeart,
  MapPin,
  Wallet,
  MessageCircle,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { ONE_STOP_DIVISIONS } from '../../data/packageData';
import { WO_CONFIG } from '../../data/woConfigData';

function formatDateId(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

function getStatusBadge(status) {
  if (status === 'Lunas') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  if (status === 'DP') return 'bg-amber-50 text-amber-800 border-amber-200';
  if (status === 'Selesai') return 'bg-stone-100 text-stone-700 border-stone-200';
  return 'bg-blue-50 text-blue-700 border-blue-200';
}

export function ClientTrackerModal({
  bookings = [],
  financeEntries = [],
  woConfig = WO_CONFIG,
  initialCode = '',
  onClose
}) {
  const [query, setQuery] = useState(initialCode || '');
  const [searchedCode, setSearchedCode] = useState(initialCode || '');

  const cfg = { ...WO_CONFIG, ...woConfig };

  const matchedBooking = useMemo(() => {
    const q = searchedCode.trim().toLowerCase();
    if (!q) return null;
    return (
      bookings.find(
        (b) =>
          (b.id || '').toLowerCase() === q ||
          (b.coupleName || '').toLowerCase().includes(q)
      ) || null
    );
  }, [bookings, searchedCode]);

  const paymentStats = useMemo(() => {
    if (!matchedBooking) return null;
    const relatedIncome = financeEntries.filter(
      (e) =>
        e.type !== 'expense' &&
        (e.bookingId === matchedBooking.id ||
          (e.coupleName || '').toLowerCase() === (matchedBooking.coupleName || '').toLowerCase())
    );
    const paid = relatedIncome.reduce((s, e) => s + Number(e.amount || 0), 0);
    const total = Number(matchedBooking.totalContract || 0);
    const remaining = Math.max(0, total - paid);
    const percent = total > 0 ? Math.min(100, Math.round((paid / total) * 100)) : 0;

    return {
      relatedIncome,
      paid,
      total,
      remaining,
      percent
    };
  }, [matchedBooking, financeEntries]);

  const checklistProgress = useMemo(() => {
    if (!matchedBooking) return { done: 0, total: ONE_STOP_DIVISIONS.length, percent: 0 };
    const ck = matchedBooking.checklist || {};
    const done = ONE_STOP_DIVISIONS.filter((d) => Boolean(ck[d.key])).length;
    return {
      done,
      total: ONE_STOP_DIVISIONS.length,
      percent: Math.round((done / ONE_STOP_DIVISIONS.length) * 100)
    };
  }, [matchedBooking]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchedCode(query);
  };

  const waFollowUpUrl = matchedBooking
    ? `https://api.whatsapp.com/send?phone=${cfg.whatsappNumber}&text=${encodeURIComponent(
        `Halo ${cfg.admin1Name || 'Admin'} ${cfg.name},\nSaya *${matchedBooking.coupleName}* (Kode Booking: *${matchedBooking.id}*).\nSaya baru saja mengecek progres persiapan acara kami di website dan ingin menanyakan detail lanjutan / konfirmasi termin. Terima kasih!`
      )}`
    : '';

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#1C221E]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FAF8F3] rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-[#E6D7B9] flex flex-col"
      >
        {/* Header */}
        <div className="bg-white px-5 sm:px-6 py-4 border-b border-[#E6D7B9]/80 flex items-center justify-between gap-3 flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-2xl bg-[#EEF3EF] border border-[#CBD9CF] text-[#3F5E4D] flex items-center justify-center">
              <CalendarHeart className="w-4 h-4" />
            </span>
            <div>
              <h2 className="font-serif text-xl font-bold text-[#1F2421] leading-tight">
                Cek Status &amp; Progres Pernikahan
              </h2>
              <p className="text-[11px] text-stone-500">
                Pantau status termin pembayaran &amp; kesiapan 6 divisi {cfg.name}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup tracker"
            className="w-8 h-8 rounded-full bg-stone-100 hover:bg-[#EEF3EF] text-stone-600 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-xs">
          {/* Search Bar */}
          <form onSubmit={handleSubmit} className="space-y-2.5">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Masukkan Kode Booking (mis. BKG-201) atau Nama Pasangan..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#E6D7B9] text-xs sm:text-sm focus:outline-none focus:border-[#3F5E4D]"
                />
              </div>
              <button
                type="submit"
                className="btn-glass-primary px-5 py-2.5 rounded-2xl text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                Lacak Progres
              </button>
            </div>

            {/* Demo Sample Chips */}
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-stone-500">
              <span>Coba kode demo:</span>
              {bookings.slice(0, 3).map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setQuery(b.id);
                    setSearchedCode(b.id);
                  }}
                  className="px-2.5 py-0.5 rounded-full bg-white border border-[#E6D7B9] hover:border-[#3F5E4D] text-[#3F5E4D] font-semibold cursor-pointer transition-colors"
                >
                  {b.id} ({b.coupleName})
                </button>
              ))}
            </div>
          </form>

          {/* Not Found State */}
          {searchedCode && !matchedBooking && (
            <div className="bg-white rounded-3xl p-6 border border-amber-200 text-center space-y-2">
              <AlertCircle className="w-7 h-7 text-amber-500 mx-auto" />
              <p className="font-serif text-lg font-bold text-[#1F2421]">
                Kode &ldquo;{searchedCode}&rdquo; belum ditemukan
              </p>
              <p className="text-stone-500">
                Pastikan penulisan kode booking (contoh: BKG-201) atau nama pasangan sudah sesuai.
              </p>
            </div>
          )}

          {/* Matched Booking Portal View */}
          {matchedBooking && paymentStats && (
            <div className="space-y-4 animate-fadeIn">
              {/* Event Identity Card */}
              <div className="bg-white rounded-3xl p-5 border border-[#E6D7B9] space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10.5px] font-bold text-[#9A7B43]">
                      {matchedBooking.id} • {matchedBooking.packageCode}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#1F2421] leading-tight">
                      {matchedBooking.coupleName}
                    </h3>
                    <p className="text-xs font-semibold text-[#3F5E4D] mt-0.5">
                      {matchedBooking.packageName}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-bold border ${getStatusBadge(
                      matchedBooking.status
                    )}`}
                  >
                    Status: {matchedBooking.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-stone-100 text-stone-600">
                  <div className="flex items-center gap-2">
                    <CalendarHeart className="w-4 h-4 text-[#3F5E4D] flex-shrink-0" />
                    <span className="font-semibold">
                      {formatDateId(matchedBooking.eventDate)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#9A7B43] flex-shrink-0" />
                    <span className="truncate">{matchedBooking.venue}</span>
                  </div>
                </div>
              </div>

              {/* Payment Termin Progress */}
              <div className="bg-[#1C221E] text-white rounded-3xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Wallet className="w-4 h-4 text-[#DFC38D]" />
                    <h4 className="font-serif text-lg font-bold">
                      Ringkasan Pembayaran Termin
                    </h4>
                  </div>
                  <span className="text-xs font-bold text-[#DFC38D]">
                    {paymentStats.percent}% Terbayar
                  </span>
                </div>

                <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
                  <div
                    style={{ width: `${paymentStats.percent}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-[#B5945B] to-emerald-400 transition-all duration-500"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1 text-[11px]">
                  <div className="bg-white/5 rounded-2xl p-3">
                    <p className="text-stone-400">Total Kontrak</p>
                    <p className="font-bold text-white text-xs sm:text-sm mt-0.5">
                      Rp{paymentStats.total.toLocaleString('id-ID')}
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-2xl p-3">
                    <p className="text-stone-400">Sudah Masuk</p>
                    <p className="font-bold text-emerald-300 text-xs sm:text-sm mt-0.5">
                      Rp{paymentStats.paid.toLocaleString('id-ID')}
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-2xl p-3">
                    <p className="text-stone-400">Sisa Pelunasan</p>
                    <p className="font-bold text-[#DFC38D] text-xs sm:text-sm mt-0.5">
                      Rp{paymentStats.remaining.toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>
              </div>

              {/* 6-Division One Stop Solution Preparation Timeline */}
              <div className="bg-white rounded-3xl p-5 border border-[#E6D7B9] space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#B5945B]" />
                    <h4 className="font-serif text-lg font-bold text-[#1F2421]">
                      Progres Persiapan 6 Divisi
                    </h4>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EEF3EF] text-[#3F5E4D] text-[11px] font-bold">
                    {checklistProgress.done} / {checklistProgress.total} Selesai ({checklistProgress.percent}%)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ONE_STOP_DIVISIONS.map((div) => {
                    const isDone = Boolean(matchedBooking.checklist?.[div.key]);
                    return (
                      <div
                        key={div.key}
                        className={`p-3 rounded-2xl border flex items-center gap-2.5 ${
                          isDone
                            ? 'bg-[#EEF3EF]/80 border-[#CBD9CF] text-[#1F2421]'
                            : 'bg-stone-50/70 border-stone-200/80 text-stone-500'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-[#3F5E4D] flex-shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-stone-300 flex-shrink-0" />
                        )}
                        <div className="min-w-0">
                          <p className="font-semibold leading-tight">{div.label}</p>
                          <p className="text-[10px] mt-0.5">
                            {isDone ? 'Terkonfirmasi Siap' : 'Dalam Proses / Dijadwalkan'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Assigned Vendors & Attire Read-Only Summary */}
              {matchedBooking.assignedVendors?.length > 0 && (
                <div className="bg-white rounded-3xl p-5 border border-[#E6D7B9] space-y-3">
                  <h4 className="font-serif text-lg font-bold text-[#1F2421]">
                    Vendor &amp; Attire Terjadwal
                  </h4>
                  <div className="divide-y divide-stone-100">
                    {matchedBooking.assignedVendors.map((pv) => (
                      <div
                        key={pv.id}
                        className="py-2.5 flex items-center justify-between gap-2 text-[11.5px]"
                      >
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase text-[#9A7B43]">
                            {pv.division} • {pv.source}
                          </p>
                          <p className="font-semibold text-[#1F2421] truncate">
                            {pv.vendorName}
                          </p>
                        </div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex-shrink-0 border ${
                            pv.status === 'Confirmed'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : pv.status === 'DP Vendor'
                                ? 'bg-amber-50 text-amber-800 border-amber-200'
                                : 'bg-stone-50 text-stone-500 border-stone-200'
                          }`}
                        >
                          {pv.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Direct WA Button */}
              <a
                href={waFollowUpUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 px-4 rounded-2xl bg-[#1FA855] hover:bg-[#198E47] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Hubungi Admin {cfg.name} via WhatsApp</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
