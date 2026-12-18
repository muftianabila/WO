import React, { useMemo, useState } from 'react';
import {
  CalendarHeart,
  Plus,
  Search,
  MapPin,
  MessageCircle,
  Trash2,
  X,
  CheckCircle2,
  Circle,
  Wallet,
  FolderKanban
} from 'lucide-react';
import {
  ONE_STOP_DIVISIONS,
  createDefaultProjectRundown,
  createDefaultProjectTasks,
  createDefaultProjectTimeline,
  createDefaultProjectVendors
} from '../../data/packageData';
import { ProjectWorkspaceModal } from './ProjectWorkspaceModal';

const BOOKING_STATUSES = ['Prospek', 'DP', 'Lunas', 'Selesai'];

function formatDateId(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

function getStatusClass(status) {
  if (status === 'Lunas') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  if (status === 'DP') return 'bg-amber-50 text-amber-800 border-amber-200';
  if (status === 'Selesai') return 'bg-stone-100 text-stone-600 border-stone-200';
  return 'bg-blue-50 text-blue-700 border-blue-200';
}

export function BookingScheduleView({
  bookings = [],
  packages = [],
  vendors = [],
  attires = [],
  financeEntries = [],
  woConfig,
  initialPackageId = null,
  onClearInitialPackage,
  onAddBooking,
  onUpdateBookingStatus,
  onUpdateBookingProject,
  onToggleChecklist,
  onQuickRecordPayment,
  onDeleteBooking
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [isModalOpen, setIsModalOpen] = useState(Boolean(initialPackageId));
  const [activeWorkspaceId, setActiveWorkspaceId] = useState(null);

  // Form states
  const [coupleName, setCoupleName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [packageId, setPackageId] = useState(initialPackageId || packages[0]?.id || '');
  const [totalContract, setTotalContract] = useState(() => {
    const initialPkg = packages.find((p) => p.id === (initialPackageId || packages[0]?.id));
    return initialPkg ? String(initialPkg.basePrice || 0) : '';
  });
  const [venue, setVenue] = useState('');
  const [clientWhatsapp, setClientWhatsapp] = useState('');
  const [status, setStatus] = useState('DP');
  const [notes, setNotes] = useState('');

  const closeModal = () => {
    setIsModalOpen(false);
    if (onClearInitialPackage) onClearInitialPackage();
  };

  const filteredBookings = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...bookings]
      .filter((b) => {
        if (statusFilter !== 'ALL' && b.status !== statusFilter) return false;
        if (!q) return true;
        return (
          (b.id || '').toLowerCase().includes(q) ||
          (b.coupleName || '').toLowerCase().includes(q) ||
          (b.eventDate || '').includes(q) ||
          (b.venue || '').toLowerCase().includes(q) ||
          (b.packageName || '').toLowerCase().includes(q) ||
          (b.packageCode || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => (a.eventDate || '').localeCompare(b.eventDate || ''));
  }, [bookings, search, statusFilter]);

  const getPaidAmount = (booking) => {
    return financeEntries
      .filter(
        (e) =>
          e.type !== 'expense' &&
          (e.bookingId === booking.id ||
            (e.coupleName || '').toLowerCase() === (booking.coupleName || '').toLowerCase())
      )
      .reduce((sum, e) => sum + Number(e.amount || 0), 0);
  };

  const handlePackageChange = (nextPkgId) => {
    setPackageId(nextPkgId);
    const found = packages.find((p) => p.id === nextPkgId);
    if (found) {
      setTotalContract(String(found.basePrice || 0));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!coupleName.trim() || !eventDate) return;

    const chosenPkg = packages.find((p) => p.id === packageId);
    const cleanedWa = clientWhatsapp.replace(/[^0-9]/g, '');
    const normalizedWa = cleanedWa.startsWith('0')
      ? `62${cleanedWa.slice(1)}`
      : cleanedWa;

    onAddBooking({
      id: `BKG-${Date.now().toString().slice(-4)}`,
      coupleName: coupleName.trim(),
      eventDate,
      packageId: chosenPkg?.id || '',
      packageCode: chosenPkg?.code || 'CUSTOM',
      packageName: chosenPkg?.name || 'Paket Custom WO',
      venue: venue.trim() || 'Belum ditentukan',
      clientWhatsapp: normalizedWa,
      status,
      projectOfficer: 'Nadia Kusuma',
      totalContract: Number(totalContract || chosenPkg?.basePrice || 0),
      checklist: {
        dekorasi: false,
        attire: false,
        makeup: false,
        catering: false,
        entertainment: false,
        technicalMeeting: false
      },
      tasks: createDefaultProjectTasks(),
      timeline: createDefaultProjectTimeline(),
      assignedVendors: createDefaultProjectVendors(),
      rundown: createDefaultProjectRundown(),
      notes: notes.trim()
    });

    setCoupleName('');
    setEventDate('');
    setVenue('');
    setClientWhatsapp('');
    setStatus('DP');
    setNotes('');
    closeModal();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A7B43]">
            Sistem Internal Tim WO • Checklist, Timeline &amp; Rundown
          </span>
          <h1 className="font-serif text-3xl font-bold text-stone-900 mt-0.5">
            Proyek Pernikahan &amp; Monitoring Progres
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Klik &ldquo;Buka Ruang Proyek&rdquo; pada pasangan untuk mengelola Checklist Tugas, Timeline (H-90 s/d Hari-H), &amp; Master Rundown Hari-H.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="self-start sm:self-auto btn-glass-primary px-5 py-2.5 rounded-2xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Catat Jadwal Klien</span>
        </button>
      </div>

      {/* Quick Status Summary Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {BOOKING_STATUSES.map((st) => {
          const count = bookings.filter((b) => b.status === st).length;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter((prev) => (prev === st ? 'ALL' : st))}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                statusFilter === st
                  ? 'bg-[#3F5E4D] text-white border-[#3F5E4D] shadow-sm'
                  : 'bg-white border-stone-200/80 hover:border-[#3F5E4D]'
              }`}
            >
              <p
                className={`text-[10.5px] font-bold uppercase tracking-wider ${
                  statusFilter === st ? 'text-white/80' : 'text-stone-400'
                }`}
              >
                Status {st}
              </p>
              <p className="font-serif text-2xl font-bold mt-0.5">{count} Acara</p>
            </button>
          );
        })}
      </div>

      {/* Search & Filter */}
      <div className="bg-white rounded-3xl p-4 border border-stone-200/80 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kode (BKG-201), nama pasangan, tanggal, atau gedung..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:border-[#3F5E4D]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-2xl bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-700 focus:outline-none focus:border-[#3F5E4D]"
        >
          <option value="ALL">Semua Status ({bookings.length})</option>
          {BOOKING_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {/* Schedule List with 6-Division Checklist */}
      {filteredBookings.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 border border-stone-200/80 text-center space-y-2">
          <CalendarHeart className="w-8 h-8 text-stone-300 mx-auto" />
          <p className="font-serif text-xl font-bold text-stone-800">
            Belum ada jadwal acara yang cocok
          </p>
          <p className="text-xs text-stone-500">
            Klik &ldquo;Catat Jadwal Klien&rdquo; untuk mengunci tanggal acara pasangan baru.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((b) => {
            const checklist = b.checklist || {};
            const doneCount = ONE_STOP_DIVISIONS.filter((d) => Boolean(checklist[d.key])).length;
            const progressPct = Math.round((doneCount / ONE_STOP_DIVISIONS.length) * 100);
            const contract = Number(b.totalContract || 0);
            const paid = getPaidAmount(b);
            const remaining = Math.max(0, contract - paid);

            return (
              <div
                key={b.id}
                className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-2xs space-y-4"
              >
                {/* Top Row: Couple Info + Actions */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="w-16 h-16 rounded-2xl bg-[#EEF3EF] border border-[#CBD9CF] flex flex-col items-center justify-center flex-shrink-0 text-[#3F5E4D]">
                      <span className="text-[10px] font-bold uppercase">
                        {b.eventDate
                          ? new Date(`${b.eventDate}T00:00:00`).toLocaleDateString('id-ID', {
                              month: 'short'
                            })
                          : '-'}
                      </span>
                      <span className="font-serif text-2xl font-bold leading-none mt-0.5">
                        {b.eventDate ? b.eventDate.slice(8, 10) : '--'}
                      </span>
                    </div>

                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 font-mono text-[10px] font-bold">
                          {b.id}
                        </span>
                        <h3 className="font-serif text-xl font-bold text-stone-900">
                          {b.coupleName}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8F3] border border-[#E6D7B9] text-[10.5px] font-semibold text-[#3F5E4D]">
                          {b.packageCode} — {b.packageName}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 flex items-center gap-1.5 flex-wrap">
                        <MapPin className="w-3.5 h-3.5 text-[#9A7B43] flex-shrink-0" />
                        <span>{b.venue}</span>
                        <span className="text-stone-300">•</span>
                        <span className="font-semibold text-stone-700">
                          {formatDateId(b.eventDate)}
                        </span>
                      </p>
                      {b.notes && (
                        <p className="text-[11.5px] text-stone-500 italic">{b.notes}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 lg:flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => setActiveWorkspaceId(b.id)}
                      className="btn-glass-primary px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <FolderKanban className="w-3.5 h-3.5" />
                      <span>Ruang Proyek</span>
                    </button>

                    {onQuickRecordPayment && (
                      <button
                        type="button"
                        onClick={() => onQuickRecordPayment(b)}
                        className="px-3 py-1.5 rounded-xl bg-[#EEF3EF] hover:bg-[#CBD9CF]/70 text-[#3F5E4D] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Wallet className="w-3.5 h-3.5" />
                        <span>Catat Bayar</span>
                      </button>
                    )}

                    {b.clientWhatsapp && (
                      <a
                        href={`https://api.whatsapp.com/send?phone=${b.clientWhatsapp}&text=${encodeURIComponent(
                          `Halo Kak ${b.coupleName}, kami dari tim ${woConfig?.name || 'Seruni Wedding Organizer'} ingin update progres persiapan acara (${b.id}) tanggal ${formatDateId(b.eventDate)} di ${b.venue}.`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WA</span>
                      </a>
                    )}

                    <select
                      value={b.status}
                      onChange={(e) => onUpdateBookingStatus(b.id, e.target.value)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer focus:outline-none ${getStatusClass(
                        b.status
                      )}`}
                    >
                      {BOOKING_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => onDeleteBooking(b.id)}
                      title="Hapus jadwal"
                      className="p-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Middle Row: Mini Payment Bar */}
                {contract > 0 && (
                  <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-[#FAF8F3] border border-[#E6D7B9]/70 text-[11px]">
                    <div>
                      <span className="text-stone-400 block">Nilai Kontrak</span>
                      <span className="font-bold text-stone-800">
                        Rp{contract.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <div>
                      <span className="text-stone-400 block">Sudah Masuk</span>
                      <span className="font-bold text-emerald-700">
                        Rp{paid.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <div>
                      <span className="text-stone-400 block">Sisa Tagihan</span>
                      <span
                        className={`font-bold ${
                          remaining === 0 ? 'text-emerald-700' : 'text-[#9A7B43]'
                        }`}
                      >
                        {remaining === 0 ? 'Lunas ✓' : `Rp${remaining.toLocaleString('id-ID')}`}
                      </span>
                    </div>
                  </div>
                )}

                {/* Bottom Row: Interactive 6-Division One Stop Checklist */}
                <div className="pt-3 border-t border-stone-100 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-stone-700">
                      Checklist Persiapan 6 Divisi (Klik untuk update progres klien)
                    </span>
                    <span className="font-bold text-[#3F5E4D]">
                      {doneCount}/{ONE_STOP_DIVISIONS.length} Siap ({progressPct}%)
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {ONE_STOP_DIVISIONS.map((div) => {
                      const isDone = Boolean(checklist[div.key]);
                      return (
                        <button
                          key={div.key}
                          type="button"
                          onClick={() => onToggleChecklist && onToggleChecklist(b.id, div.key)}
                          className={`px-3 py-2 rounded-xl border text-left text-[11px] font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                            isDone
                              ? 'bg-[#EEF3EF] border-[#3F5E4D]/40 text-[#2F4A3B]'
                              : 'bg-stone-50/80 border-stone-200 text-stone-500 hover:border-[#3F5E4D]/50'
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#3F5E4D] flex-shrink-0" />
                          ) : (
                            <Circle className="w-3.5 h-3.5 text-stone-300 flex-shrink-0" />
                          )}
                          <span className="truncate">{div.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Project Workspace Modal (Checklist, Timeline, Rundown, Monitoring) */}
      {activeWorkspaceId && (
        <ProjectWorkspaceModal
          booking={bookings.find((x) => x.id === activeWorkspaceId)}
          woConfig={woConfig}
          vendors={vendors}
          attires={attires}
          paidAmount={
            bookings.find((x) => x.id === activeWorkspaceId)
              ? getPaidAmount(bookings.find((x) => x.id === activeWorkspaceId))
              : 0
          }
          onUpdateProject={onUpdateBookingProject}
          onClose={() => setActiveWorkspaceId(null)}
        />
      )}

      {/* Modal Tambah Jadwal Klien */}
      {isModalOpen && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#E6D7B9]"
          >
            <div className="px-6 py-4 bg-[#EEF3EF] border-b border-[#CBD9CF] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarHeart className="w-5 h-5 text-[#3F5E4D]" />
                <h2 className="font-serif text-xl font-bold text-[#1F2421]">
                  Catat Jadwal Acara Baru
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="p-1.5 rounded-full hover:bg-white/70 text-[#3F5E4D] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">
                    Nama Pasangan *
                  </label>
                  <input
                    type="text"
                    required
                    value={coupleName}
                    onChange={(e) => setCoupleName(e.target.value)}
                    placeholder="Contoh: Rina & Bagas"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:border-[#3F5E4D]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">
                    Tanggal Acara *
                  </label>
                  <input
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:border-[#3F5E4D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">
                    Paket WO Terpilih
                  </label>
                  <select
                    value={packageId}
                    onChange={(e) => handlePackageChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:border-[#3F5E4D]"
                  >
                    {packages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.code} — {p.name}
                      </option>
                    ))}
                    <option value="">Paket Custom (Non-Katalog)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">
                    Total Nilai Kontrak (Rp)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={totalContract}
                    onChange={(e) => setTotalContract(e.target.value)}
                    placeholder="78500000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">
                    Lokasi / Venue
                  </label>
                  <input
                    type="text"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="Convention Hall / Auditorium / Villa / Gedung"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:border-[#3F5E4D]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">
                    No. WhatsApp Klien
                  </label>
                  <input
                    type="text"
                    value={clientWhatsapp}
                    onChange={(e) => setClientWhatsapp(e.target.value)}
                    placeholder="0812xxxx / 62812xxxx"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:border-[#3F5E4D]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-stone-700 block">
                  Status Booking
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {BOOKING_STATUSES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatus(st)}
                      className={`py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        status === st
                          ? 'bg-[#3F5E4D] text-white border-[#3F5E4D]'
                          : 'bg-stone-50 text-stone-600 border-stone-200 hover:border-[#3F5E4D]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-stone-700 block">
                  Catatan Tambahan
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Tambah 100 pax catering, tema Maroon-Gold..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:border-[#3F5E4D]"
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
                  <span>Simpan Jadwal</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
