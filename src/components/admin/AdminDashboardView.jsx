import React, { useMemo } from 'react';
import {
  Package,
  CalendarHeart,
  TrendingUp,
  TrendingDown,
  Wallet,
  Flame,
  ArrowRight,
  ExternalLink,
  MapPin
} from 'lucide-react';

import { ONE_STOP_DIVISIONS } from '../../data/packageData';

const DEFAULT_MONTH = new Date().toISOString().slice(0, 7);

function formatDateId(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

export function AdminDashboardView({
  packages = [],
  bookings = [],
  financeEntries = [],
  woConfig,
  onNavigate,
  onOpenPublicWeb
}) {
  const activePackagesCount = packages.filter((p) => p.status !== 'Inactive').length;

  const upcomingBookings = useMemo(() => {
    return [...bookings]
      .filter((b) => b.status !== 'Selesai')
      .sort((a, b) => (a.eventDate || '').localeCompare(b.eventDate || ''));
  }, [bookings]);

  const topPackage = useMemo(() => {
    if (!packages.length) return null;
    return [...packages].sort((a, b) => (b.timesBooked || 0) - (a.timesBooked || 0))[0];
  }, [packages]);

  // Hitung Pemasukan, Pengeluaran, dan Laba Bersih untuk bulan terbaru yang ada datanya (atau bulan berjalan)
  const monthlySummary = useMemo(() => {
    const months = financeEntries
      .map((e) => (e.date || '').slice(0, 7))
      .filter((m) => m.length === 7)
      .sort((a, b) => b.localeCompare(a));
    const activeMonth = months[0] || DEFAULT_MONTH;

    const monthEntries = financeEntries.filter((e) => (e.date || '').startsWith(activeMonth));
    const income = monthEntries
      .filter((e) => e.type !== 'expense')
      .reduce((sum, e) => sum + Number(e.amount || 0), 0);
    const expense = monthEntries
      .filter((e) => e.type === 'expense')
      .reduce((sum, e) => sum + Number(e.amount || 0), 0);

    return {
      month: activeMonth,
      income,
      expense,
      netProfit: income - expense
    };
  }, [financeEntries]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A7B43]">
            Ringkasan Operasional WO
          </span>
          <h1 className="font-serif text-3xl font-bold text-stone-900 mt-0.5">
            Selamat Datang, Admin {woConfig?.name}
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Pantau jadwal pernikahan terdekat, paket terlaris, dan arus kas bulanan dalam satu layar.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenPublicWeb}
          className="self-start sm:self-auto btn-glass px-4 py-2.5 rounded-2xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
        >
          <ExternalLink className="w-3.5 h-3.5 text-[#3F5E4D]" />
          <span>Buka Katalog Publik</span>
        </button>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
              Paket Aktif
            </span>
            <span className="w-9 h-9 rounded-2xl bg-[#EEF3EF] text-[#3F5E4D] flex items-center justify-center">
              <Package className="w-4 h-4" />
            </span>
          </div>
          <p className="font-serif text-3xl font-bold text-stone-900">
            {activePackagesCount}{' '}
            <span className="text-sm font-sans font-normal text-stone-400">
              / {packages.length}
            </span>
          </p>
          <button
            type="button"
            onClick={() => onNavigate('packages')}
            className="text-[11px] font-semibold text-[#3F5E4D] inline-flex items-center gap-1 hover:underline cursor-pointer"
          >
            Kelola Paket &amp; Add-on <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
              Acara Terjadwal
            </span>
            <span className="w-9 h-9 rounded-2xl bg-[#F8F3E8] text-[#9A7B43] flex items-center justify-center">
              <CalendarHeart className="w-4 h-4" />
            </span>
          </div>
          <p className="font-serif text-3xl font-bold text-stone-900">
            {upcomingBookings.length}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('bookings')}
            className="text-[11px] font-semibold text-[#9A7B43] inline-flex items-center gap-1 hover:underline cursor-pointer"
          >
            Lihat Jadwal Lock Date <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-2xs space-y-2 sm:col-span-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
              Paket Terlaris (Most Booked)
            </span>
            <span className="w-9 h-9 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <Flame className="w-4 h-4" />
            </span>
          </div>
          {topPackage ? (
            <>
              <p className="font-serif text-2xl font-bold text-stone-900 truncate">
                {topPackage.name}
              </p>
              <p className="text-xs text-stone-500">
                Kode <strong className="text-[#3F5E4D]">{topPackage.code}</strong> •{' '}
                {topPackage.category} •{' '}
                <strong className="text-stone-800">{topPackage.timesBooked || 0}x dibooking</strong>
              </p>
            </>
          ) : (
            <p className="text-xs text-stone-400">Belum ada data paket.</p>
          )}
        </div>
      </div>

      {/* Monthly Financial Highlight (Pemasukan, Pengeluaran, Laba Bersih) */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200/80 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-2xl font-bold text-stone-900">
              Ringkasan Keuangan ({monthlySummary.month})
            </h2>
            <p className="text-xs text-stone-500">
              Total pemasukan termin (Booking Fee/DP/Pelunasan) dikurangi pengeluaran vendor &amp; crew.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('finance')}
            className="self-start sm:self-auto px-4 py-2 rounded-xl bg-[#EEF3EF] text-[#3F5E4D] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#CBD9CF]/60 transition-colors cursor-pointer"
          >
            <span>Buka Laporan Lengkap</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-emerald-700">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Total Pemasukan</span>
            </div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-emerald-800">
              Rp{monthlySummary.income.toLocaleString('id-ID')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/80 space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-rose-700">
              <TrendingDown className="w-3.5 h-3.5" />
              <span>Total Pengeluaran</span>
            </div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-rose-800">
              Rp{monthlySummary.expense.toLocaleString('id-ID')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#EEF3EF] border border-[#CBD9CF] space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-[#3F5E4D]">
              <Wallet className="w-3.5 h-3.5" />
              <span>Laba Bersih</span>
            </div>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-[#3F5E4D]">
              Rp{monthlySummary.netProfit.toLocaleString('id-ID')}
            </p>
          </div>
        </div>
      </div>

      {/* Upcoming Weddings & Internal Team Progress Monitor */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200/80 shadow-2xs space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-2xl font-bold text-stone-900">
              Monitoring Progres Proyek Aktif (Tim WO)
            </h2>
            <p className="text-xs text-stone-500">
              Pantau kesiapan Checklist, Timeline, &amp; 6 Divisi One Stop Solution untuk acara terdekat.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('bookings')}
            className="text-xs font-semibold text-[#3F5E4D] hover:underline cursor-pointer"
          >
            Buka Semua Proyek
          </button>
        </div>

        {upcomingBookings.length === 0 ? (
          <p className="text-xs text-stone-400 py-6 text-center">
            Belum ada acara terjadwal.
          </p>
        ) : (
          <div className="divide-y divide-stone-100">
            {upcomingBookings.slice(0, 4).map((b) => {
              const divDone = ONE_STOP_DIVISIONS.filter((d) => Boolean(b.checklist?.[d.key])).length;
              const divPct = Math.round((divDone / ONE_STOP_DIVISIONS.length) * 100);
              const tasksList = b.tasks || [];
              const taskPct = tasksList.length
                ? Math.round((tasksList.filter((t) => t.done).length / tasksList.length) * 100)
                : divPct;
              const tlList = b.timeline || [];
              const tlPct = tlList.length
                ? Math.round((tlList.filter((t) => t.status === 'Selesai').length / tlList.length) * 100)
                : divPct;
              const readiness = Math.round((divPct + taskPct + tlPct) / 3);

              return (
                <div
                  key={b.id}
                  className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-600">
                        {b.id}
                      </span>
                      <span className="font-semibold text-sm text-stone-900">
                        {b.coupleName}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#FAF8F3] border border-[#E6D7B9] text-[10.5px] font-semibold text-[#3F5E4D]">
                        {b.packageCode}
                      </span>
                      <span className="text-[11px] text-stone-400">
                        PO: {b.projectOfficer || 'Nadia Kusuma'}
                      </span>
                    </div>
                    <p className="text-xs text-stone-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#9A7B43] flex-shrink-0" />
                      <span className="truncate">{b.venue}</span>
                      <span>•</span>
                      <strong className="text-stone-700 whitespace-nowrap">
                        {formatDateId(b.eventDate)}
                      </strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-4 lg:w-72 flex-shrink-0">
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between text-[10.5px] font-bold">
                        <span className="text-stone-500">Kesiapan Proyek</span>
                        <span className="text-[#3F5E4D]">{readiness}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                        <div
                          style={{ width: `${readiness}%` }}
                          className="h-full rounded-full bg-[#3F5E4D] transition-all"
                        />
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10.5px] font-bold flex-shrink-0 ${
                        b.status === 'Lunas'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : b.status === 'DP'
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : 'bg-blue-50 text-blue-800 border border-blue-200'
                      }`}
                    >
                      {b.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
