import React, { useMemo, useState } from 'react';
import {
  Wallet,
  Plus,
  Search,
  Trash2,
  Printer,
  X,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  FileText,
  Receipt
} from 'lucide-react';

const INCOME_CATEGORIES = ['Booking Fee', 'DP', 'Cicilan Termin', 'Pelunasan'];
const EXPENSE_CATEGORIES = [
  'Vendor Dekor & MUA',
  'Vendor Wardrobe / Attire',
  'Vendor Catering',
  'Vendor Entertainment & MC',
  'Vendor Dokumentasi',
  'Fee Crew WO',
  'Operasional Kantor'
];

function getTodayYmd() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

function formatMonthLabel(ym) {
  if (!ym || ym === 'ALL') return 'Semua Bulan';
  const [y, m] = ym.split('-').map(Number);
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  return `${months[(m || 1) - 1] || m} ${y}`;
}

export function FinancialReportView({
  entries = [],
  packages = [],
  bookings = [],
  woConfig,
  initialBookingId = null,
  onClearInitialBooking,
  onAddEntry,
  onDeleteEntry
}) {
  const initialBooking = useMemo(
    () => bookings.find((b) => b.id === initialBookingId) || null,
    [bookings, initialBookingId]
  );

  const [activeSubTab, setActiveSubTab] = useState('cashflow'); // 'cashflow' | 'profitability'
  const [search, setSearch] = useState('');
  const [monthFilter, setMonthFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [isModalOpen, setIsModalOpen] = useState(Boolean(initialBookingId));
  const [invoiceBooking, setInvoiceBooking] = useState(null);

  // Modal Form State
  const [txType, setTxType] = useState('income');
  const [date, setDate] = useState(() => getTodayYmd());
  const [selectedBookingId, setSelectedBookingId] = useState(initialBooking?.id || '');
  const [selectedPackageId, setSelectedPackageId] = useState(
    initialBooking?.packageId || packages[0]?.id || ''
  );
  const [coupleName, setCoupleName] = useState(initialBooking?.coupleName || '');
  const [eventDate, setEventDate] = useState(initialBooking?.eventDate || '');
  const [category, setCategory] = useState('DP');
  const [addonAmount, setAddonAmount] = useState(0);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  const closeModal = () => {
    setIsModalOpen(false);
    if (onClearInitialBooking) onClearInitialBooking();
  };

  const availableMonths = useMemo(() => {
    const set = new Set();
    entries.forEach((e) => {
      if (e.date && e.date.length >= 7) set.add(e.date.slice(0, 7));
    });
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, [entries]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter((e) => {
      const normalizedType = e.type === 'expense' ? 'expense' : 'income';
      if (typeFilter !== 'ALL' && normalizedType !== typeFilter) return false;
      if (monthFilter !== 'ALL' && !(e.date || '').startsWith(monthFilter)) return false;
      if (!q) return true;
      return (
        (e.coupleName || '').toLowerCase().includes(q) ||
        (e.packageName || '').toLowerCase().includes(q) ||
        (e.packageCode || '').toLowerCase().includes(q) ||
        (e.category || '').toLowerCase().includes(q) ||
        (e.note || '').toLowerCase().includes(q)
      );
    });
  }, [entries, search, monthFilter, typeFilter]);

  const summary = useMemo(() => {
    const income = filtered
      .filter((e) => e.type !== 'expense')
      .reduce((s, e) => s + Number(e.amount || 0), 0);
    const expense = filtered
      .filter((e) => e.type === 'expense')
      .reduce((s, e) => s + Number(e.amount || 0), 0);
    return {
      income,
      expense,
      netProfit: income - expense
    };
  }, [filtered]);

  // Rekap Kontrak, Sisa Tagihan & Margin Laba Bersih per Pengantin
  const eventProfitability = useMemo(() => {
    return [...bookings]
      .sort((a, b) => (b.eventDate || '').localeCompare(a.eventDate || ''))
      .map((b) => {
        const related = entries.filter(
          (e) =>
            e.bookingId === b.id ||
            (e.coupleName || '').toLowerCase() === (b.coupleName || '').toLowerCase()
        );
        const incomeList = related.filter((e) => e.type !== 'expense');
        const expenseList = related.filter((e) => e.type === 'expense');
        const totalPaid = incomeList.reduce((s, e) => s + Number(e.amount || 0), 0);
        const totalExpense = expenseList.reduce((s, e) => s + Number(e.amount || 0), 0);
        const totalContract = Number(b.totalContract || totalPaid || 0);
        const remaining = Math.max(0, totalContract - totalPaid);
        const netMargin = totalPaid - totalExpense;

        return {
          booking: b,
          incomeList,
          expenseList,
          totalContract,
          totalPaid,
          remaining,
          totalExpense,
          netMargin
        };
      });
  }, [bookings, entries]);

  const openModalWithType = (type) => {
    setTxType(type);
    setCategory(type === 'income' ? 'DP' : EXPENSE_CATEGORIES[0]);
    setDate(getTodayYmd());
    setSelectedBookingId('');
    setCoupleName('');
    setEventDate('');
    setAddonAmount(0);
    setAmount('');
    setNote('');
    setIsModalOpen(true);
  };

  const handleSelectBookingInForm = (bookingId) => {
    setSelectedBookingId(bookingId);
    const found = bookings.find((b) => b.id === bookingId);
    if (found) {
      setCoupleName(found.coupleName || '');
      setEventDate(found.eventDate || '');
      if (found.packageId) setSelectedPackageId(found.packageId);
    }
  };

  const selectedPkg = packages.find((p) => p.id === selectedPackageId);

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericAmount = Number(amount || 0);
    if (numericAmount <= 0) return;

    const payload =
      txType === 'income'
        ? {
            id: `FIN-${Date.now().toString().slice(-4)}`,
            type: 'income',
            date,
            bookingId: selectedBookingId || '',
            packageId: selectedPkg?.id || '',
            packageCode: selectedPkg?.code || 'CUSTOM',
            packageName: selectedPkg?.name || 'Paket Custom WO',
            coupleName: coupleName.trim() || 'Klien WO',
            eventDate,
            category,
            basePrice: Number(selectedPkg?.basePrice || 0),
            addonAmount: Number(addonAmount || 0),
            amount: numericAmount,
            note: note.trim()
          }
        : {
            id: `FIN-${Date.now().toString().slice(-4)}`,
            type: 'expense',
            date,
            bookingId: selectedBookingId || '',
            packageId: '',
            packageCode: 'OUT',
            packageName: category,
            coupleName: coupleName.trim() || 'Umum / Kantor',
            eventDate,
            category,
            amount: numericAmount,
            note: note.trim()
          };

    onAddEntry(payload);
    closeModal();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A7B43]">
            Arus Kas, Margin per Acara &amp; Invoice
          </span>
          <h1 className="font-serif text-3xl font-bold text-stone-900 mt-0.5">
            Laporan Keuangan WO
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Pantau pemasukan termin, pengeluaran vendor/crew, sisa tagihan, laba bersih per pasangan, &amp; cetak kwitansi resmi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => openModalWithType('income')}
            className="btn-glass-primary px-4 py-2.5 rounded-2xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Catat Pemasukan</span>
          </button>
          <button
            type="button"
            onClick={() => openModalWithType('expense')}
            className="px-4 py-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Catat Pengeluaran</span>
          </button>
          {activeSubTab === 'cashflow' && !invoiceBooking && (
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-glass px-3.5 py-2.5 rounded-2xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[#3F5E4D]" />
              <span>Cetak</span>
            </button>
          )}
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200/80 pb-3 no-print">
        <button
          type="button"
          onClick={() => setActiveSubTab('cashflow')}
          className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'cashflow'
              ? 'bg-[#3F5E4D] text-white shadow-xs'
              : 'bg-white border border-stone-200 text-stone-600 hover:border-[#3F5E4D]'
          }`}
        >
          <Wallet className="w-3.5 h-3.5" />
          <span>Arus Kas Bulanan ({entries.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('profitability')}
          className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'profitability'
              ? 'bg-[#3F5E4D] text-white shadow-xs'
              : 'bg-white border border-stone-200 text-stone-600 hover:border-[#3F5E4D]'
          }`}
        >
          <Receipt className="w-3.5 h-3.5" />
          <span>Margin &amp; Invoice per Pengantin ({bookings.length})</span>
        </button>
      </div>

      {/* SUBTAB 1: CASHFLOW */}
      {activeSubTab === 'cashflow' && (
        <>
          <div className="bg-white rounded-3xl p-4 border border-stone-200/80 flex flex-col md:flex-row gap-3 items-stretch md:items-center no-print">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari pasangan, paket, kategori vendor, atau catatan..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:border-[#3F5E4D]"
              />
            </div>

            <select
              value={monthFilter}
              onChange={(e) => setMonthFilter(e.target.value)}
              className="px-3.5 py-2.5 rounded-2xl bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-700"
            >
              <option value="ALL">Semua Bulan</option>
              {availableMonths.map((m) => (
                <option key={m} value={m}>
                  {formatMonthLabel(m)}
                </option>
              ))}
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3.5 py-2.5 rounded-2xl bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-700"
            >
              <option value="ALL">Semua Tipe</option>
              <option value="income">Pemasukan Saja</option>
              <option value="expense">Pengeluaran Saja</option>
            </select>
          </div>

          <div id={invoiceBooking ? undefined : 'printable-invoice'} className="space-y-5">
            <div className="hidden print:block pb-4 border-b border-stone-300">
              <h2 className="font-serif text-2xl font-bold">
                Laporan Keuangan — {woConfig?.name}
              </h2>
              <p className="text-xs text-stone-500">
                Periode: {formatMonthLabel(monthFilter)}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-3xl p-5 border border-emerald-200/80 shadow-2xs space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-emerald-700">
                  <TrendingUp className="w-4 h-4" />
                  <span>Total Pemasukan</span>
                </div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-emerald-800">
                  Rp{summary.income.toLocaleString('id-ID')}
                </p>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-rose-200/80 shadow-2xs space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-rose-700">
                  <TrendingDown className="w-4 h-4" />
                  <span>Total Pengeluaran</span>
                </div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-rose-800">
                  Rp{summary.expense.toLocaleString('id-ID')}
                </p>
              </div>

              <div className="bg-[#EEF3EF] rounded-3xl p-5 border border-[#CBD9CF] shadow-2xs space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-[#3F5E4D]">
                  <Wallet className="w-4 h-4" />
                  <span>Laba Bersih ({formatMonthLabel(monthFilter)})</span>
                </div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#3F5E4D]">
                  Rp{summary.netProfit.toLocaleString('id-ID')}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-stone-200/80 overflow-hidden shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-stone-50 border-b border-stone-200/80 text-[10.5px] uppercase tracking-wider text-stone-500">
                    <tr>
                      <th className="px-4 py-3">Tanggal</th>
                      <th className="px-4 py-3">Tipe &amp; Kategori</th>
                      <th className="px-4 py-3">Pasangan / Event</th>
                      <th className="px-4 py-3">Keterangan</th>
                      <th className="px-4 py-3 text-right">Nominal</th>
                      <th className="px-4 py-3 text-right no-print">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {filtered.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-4 py-10 text-center text-stone-400">
                          Belum ada catatan transaksi pada filter ini.
                        </td>
                      </tr>
                    ) : (
                      filtered.map((e) => {
                        const isExpense = e.type === 'expense';
                        return (
                          <tr key={e.id} className="hover:bg-stone-50/70">
                            <td className="px-4 py-3.5 whitespace-nowrap font-medium text-stone-600">
                              {e.date}
                            </td>
                            <td className="px-4 py-3.5">
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-bold border ${
                                  isExpense
                                    ? 'bg-rose-50 text-rose-700 border-rose-200'
                                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                }`}
                              >
                                {isExpense ? 'Keluar' : 'Masuk'} • {e.category}
                              </span>
                            </td>
                            <td className="px-4 py-3.5">
                              <p className="font-bold text-stone-900">{e.coupleName}</p>
                              <p className="text-[11px] text-stone-500">
                                {e.packageCode ? `${e.packageCode} — ` : ''}
                                {e.packageName}
                              </p>
                            </td>
                            <td className="px-4 py-3.5 text-stone-600 max-w-xs">
                              <p className="line-clamp-2">{e.note || '-'}</p>
                            </td>
                            <td
                              className={`px-4 py-3.5 text-right font-bold whitespace-nowrap ${
                                isExpense ? 'text-rose-700' : 'text-emerald-700'
                              }`}
                            >
                              {isExpense ? '-' : '+'}Rp
                              {Number(e.amount || 0).toLocaleString('id-ID')}
                            </td>
                            <td className="px-4 py-3.5 text-right no-print">
                              <button
                                type="button"
                                onClick={() => onDeleteEntry(e.id)}
                                className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                                title="Hapus transaksi"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}

      {/* SUBTAB 2: PER-EVENT PROFITABILITY & INVOICE */}
      {activeSubTab === 'profitability' && (
        <div className="space-y-4 no-print">
          <div className="bg-white rounded-3xl border border-stone-200/80 overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-stone-50 border-b border-stone-200/80 text-[10.5px] uppercase tracking-wider text-stone-500">
                  <tr>
                    <th className="px-4 py-3">Pasangan &amp; Acara</th>
                    <th className="px-4 py-3 text-right">Kontrak</th>
                    <th className="px-4 py-3 text-right">Sudah Masuk</th>
                    <th className="px-4 py-3 text-right">Sisa Tagihan</th>
                    <th className="px-4 py-3 text-right">Biaya Vendor/Crew</th>
                    <th className="px-4 py-3 text-right">Laba Bersih</th>
                    <th className="px-4 py-3 text-right">Invoice</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {eventProfitability.map((row) => (
                    <tr key={row.booking.id} className="hover:bg-stone-50/70">
                      <td className="px-4 py-3.5">
                        <p className="font-bold text-stone-900">
                          {row.booking.coupleName}{' '}
                          <span className="font-mono text-[10px] text-stone-400">
                            ({row.booking.id})
                          </span>
                        </p>
                        <p className="text-[11px] text-stone-500">
                          {row.booking.eventDate} • {row.booking.packageCode}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold text-stone-700 whitespace-nowrap">
                        Rp{row.totalContract.toLocaleString('id-ID')}
                      </td>
                      <td className="px-4 py-3.5 text-right font-bold text-emerald-700 whitespace-nowrap">
                        Rp{row.totalPaid.toLocaleString('id-ID')}
                      </td>
                      <td className="px-4 py-3.5 text-right font-bold text-[#9A7B43] whitespace-nowrap">
                        {row.remaining === 0
                          ? 'Lunas ✓'
                          : `Rp${row.remaining.toLocaleString('id-ID')}`}
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold text-rose-700 whitespace-nowrap">
                        Rp{row.totalExpense.toLocaleString('id-ID')}
                      </td>
                      <td
                        className={`px-4 py-3.5 text-right font-bold whitespace-nowrap ${
                          row.netMargin >= 0 ? 'text-[#3F5E4D]' : 'text-rose-700'
                        }`}
                      >
                        Rp{row.netMargin.toLocaleString('id-ID')}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => setInvoiceBooking(row)}
                          className="px-3 py-1.5 rounded-xl bg-[#EEF3EF] hover:bg-[#CBD9CF]/70 text-[#3F5E4D] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Kwitansi</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MODAL INVOICE / KWITANSI RESMI SIAP CETAK */}
      {invoiceBooking && (
        <div
          onClick={() => setInvoiceBooking(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#E6D7B9]"
          >
            <div className="px-6 py-4 bg-[#EEF3EF] border-b border-[#CBD9CF] flex items-center justify-between no-print">
              <h2 className="font-serif text-xl font-bold text-[#1F2421]">
                Kwitansi &amp; Rekap Termin — {invoiceBooking.booking.coupleName}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-glass-primary px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInvoiceBooking(null)}
                  className="p-1.5 rounded-full hover:bg-white/70 text-[#3F5E4D] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div id="printable-invoice" className="p-6 sm:p-8 space-y-6 text-xs text-stone-800">
              {/* Brand Letterhead */}
              <div className="flex items-center justify-between gap-4 pb-4 border-b-2 border-[#3F5E4D]/25">
                <div className="flex items-center gap-3">
                  <img
                    src={woConfig?.logoUrl || '/images/wo-logo.svg'}
                    alt={woConfig?.name}
                    className="w-14 h-14 rounded-xl bg-[#FAF8F3] p-1 border border-[#E6D7B9] object-contain"
                  />
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#1F2421]">
                      {woConfig?.name}
                    </h3>
                    <p className="text-[11px] text-[#9A7B43] font-semibold">
                      {woConfig?.tagline}
                    </p>
                    <p className="text-[10.5px] text-stone-500 mt-0.5">
                      {woConfig?.address} • WA: {woConfig?.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
                    INVOICE / KWITANSI
                  </p>
                  <p className="font-mono text-sm font-bold text-[#3F5E4D]">
                    {invoiceBooking.booking.id}
                  </p>
                  <p className="text-[10.5px] text-stone-500">Status: {invoiceBooking.booking.status}</p>
                </div>
              </div>

              {/* Client Info */}
              <div className="grid grid-cols-2 gap-4 bg-[#FAF8F3] p-4 rounded-2xl border border-[#E6D7B9]/80">
                <div>
                  <p className="text-[10px] font-bold uppercase text-stone-400">Ditujukan Kepada</p>
                  <p className="font-serif text-lg font-bold text-[#1F2421]">
                    {invoiceBooking.booking.coupleName}
                  </p>
                  <p className="text-[11px] text-stone-600">{invoiceBooking.booking.venue}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase text-stone-400">Detail Paket &amp; Acara</p>
                  <p className="font-bold text-[#3F5E4D]">{invoiceBooking.booking.packageName}</p>
                  <p className="text-[11px] text-stone-600">
                    Tanggal Acara: <strong>{invoiceBooking.booking.eventDate}</strong>
                  </p>
                </div>
              </div>

              {/* Termin History Table */}
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                  Rincian Pembayaran Termin Diterima
                </p>
                <table className="w-full text-left border border-stone-200 rounded-xl overflow-hidden">
                  <thead className="bg-stone-50 text-[10.5px] uppercase text-stone-500 border-b border-stone-200">
                    <tr>
                      <th className="px-3 py-2">Tanggal</th>
                      <th className="px-3 py-2">Termin</th>
                      <th className="px-3 py-2">Keterangan</th>
                      <th className="px-3 py-2 text-right">Nominal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {invoiceBooking.incomeList.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-3 py-4 text-center text-stone-400">
                          Belum ada pembayaran termin tercatat.
                        </td>
                      </tr>
                    ) : (
                      invoiceBooking.incomeList.map((inc) => (
                        <tr key={inc.id}>
                          <td className="px-3 py-2">{inc.date}</td>
                          <td className="px-3 py-2 font-semibold">{inc.category}</td>
                          <td className="px-3 py-2 text-stone-600">{inc.note || '-'}</td>
                          <td className="px-3 py-2 text-right font-bold text-emerald-700">
                            Rp{Number(inc.amount || 0).toLocaleString('id-ID')}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Totals */}
              <div className="border-t border-stone-200 pt-4 space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-stone-500">Total Nilai Kontrak Paket</span>
                  <span className="font-bold">
                    Rp{invoiceBooking.totalContract.toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Total Pembayaran Masuk</span>
                  <span className="font-bold text-emerald-700">
                    Rp{invoiceBooking.totalPaid.toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-stone-200 text-base">
                  <span className="font-bold text-[#1F2421]">Sisa Pelunasan</span>
                  <span className="font-serif text-2xl font-bold text-[#3F5E4D]">
                    {invoiceBooking.remaining === 0
                      ? 'LUNAS'
                      : `Rp${invoiceBooking.remaining.toLocaleString('id-ID')}`}
                  </span>
                </div>
              </div>

              <p className="text-[10.5px] text-stone-400 pt-3 border-t border-stone-100 text-center">
                Dokumen ini diterbitkan secara resmi oleh {woConfig?.name} • Simpan kode{' '}
                <strong>{invoiceBooking.booking.id}</strong> untuk cek progres persiapan di website kami.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Modal Input Transaksi */}
      {isModalOpen && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 no-print"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#E6D7B9]"
          >
            <div className="px-6 py-4 bg-[#EEF3EF] border-b border-[#CBD9CF] flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-[#1F2421]">
                {txType === 'income'
                  ? 'Catat Pemasukan Paket WO'
                  : 'Catat Pengeluaran Vendor / Crew'}
              </h2>
              <button
                type="button"
                onClick={closeModal}
                className="p-1.5 rounded-full hover:bg-white/70 text-[#3F5E4D] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setTxType('income');
                    setCategory('DP');
                  }}
                  className={`py-2 rounded-xl border font-bold cursor-pointer ${
                    txType === 'income'
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-stone-50 text-stone-600 border-stone-200'
                  }`}
                >
                  Pemasukan (Termin)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTxType('expense');
                    setCategory(EXPENSE_CATEGORIES[0]);
                  }}
                  className={`py-2 rounded-xl border font-bold cursor-pointer ${
                    txType === 'expense'
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-stone-50 text-stone-600 border-stone-200'
                  }`}
                >
                  Pengeluaran (Vendor/Crew)
                </button>
              </div>

              {/* Link directly to a Client Booking */}
              <div className="space-y-1">
                <label className="font-semibold text-stone-700 block">
                  Tautkan ke Jadwal Pasangan (Agar Sisa Tagihan &amp; Laba Otomatis Terhitung)
                </label>
                <select
                  value={selectedBookingId}
                  onChange={(e) => handleSelectBookingInForm(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
                >
                  <option value="">-- Umum / Input Manual --</option>
                  {bookings.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.id} — {b.coupleName} ({b.eventDate})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">
                    Tanggal Transaksi *
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">
                    {txType === 'income' ? 'Kategori Termin *' : 'Kategori Pengeluaran *'}
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
                  >
                    {(txType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map(
                      (c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              {txType === 'income' && (
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">
                    Pilih Paket dari Katalog
                  </label>
                  <select
                    value={selectedPackageId}
                    onChange={(e) => setSelectedPackageId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
                  >
                    {packages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.code} — {p.name} (Rp{(p.basePrice || 0).toLocaleString('id-ID')})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">
                    Nama Pasangan / Event
                  </label>
                  <input
                    type="text"
                    value={coupleName}
                    onChange={(e) => setCoupleName(e.target.value)}
                    placeholder={
                      txType === 'income' ? 'Contoh: Nadia & Farhan' : 'Pasangan / Umum Kantor'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">
                    Tanggal Acara (Opsional)
                  </label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {txType === 'income' && (
                  <div className="space-y-1">
                    <label className="font-semibold text-stone-700 block">
                      Biaya Add-on (Rp)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={addonAmount}
                      onChange={(e) => setAddonAmount(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
                    />
                  </div>
                )}

                <div className={txType === 'income' ? 'space-y-1' : 'space-y-1 sm:col-span-2'}>
                  <label className="font-semibold text-stone-700 block">
                    Nominal Dibayar / Dikeluarkan (Rp) *
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Contoh: 15000000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 font-bold"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-stone-700 block">Catatan</label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Rincian termin, nama vendor, atau keterangan lain..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2.5 rounded-xl border border-stone-200 text-stone-600 font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="btn-glass-primary px-5 py-2.5 rounded-xl font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Simpan Transaksi</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
