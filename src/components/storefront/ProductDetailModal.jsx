import React, { useMemo, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Users,
  ShieldCheck,
  CalendarHeart,
  MessageCircle,
  Link2,
  Check,
  PlusCircle,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CalendarCheck2,
  AlertTriangle,
  MapPin,
  FileCheck2
} from 'lucide-react';
import { WO_CONFIG } from '../../data/woConfigData';
import {
  createDefaultProjectRundown,
  createDefaultProjectTasks,
  createDefaultProjectTimeline,
  createDefaultProjectVendors
} from '../../data/packageData';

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

export function ProductDetailModal({
  pkg,
  addons = [],
  attires = [],
  vendors = [],
  bookings = [],
  woConfig = WO_CONFIG,
  onSubmitBooking,
  onOpenTrackerWithCode,
  onClose
}) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedAddonIds, setSelectedAddonIds] = useState([]);
  const [copiedLink, setCopiedLink] = useState(false);

  // 3-step booking flow inside right column: 'configure' -> 'form' -> 'summary'
  const [step, setStep] = useState('configure');

  // Booking Request Form State
  const [coupleName, setCoupleName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [venue, setVenue] = useState('');
  const [clientWhatsapp, setClientWhatsapp] = useState('');
  const [selectedAttire, setSelectedAttire] = useState('Diskusi saat Fitting @seruni.attire');
  const [selectedMua, setSelectedMua] = useState('Rekanan WO (Kirana Bridal & Partner MUA)');
  const [selectedPhoto, setSelectedPhoto] = useState('Rekanan WO (Lensa Kinanti Cinema & Photo)');
  const [notes, setNotes] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const muaVendors = useMemo(
    () => vendors.filter((v) => (v.category || '').toLowerCase().includes('mua') || (v.category || '').toLowerCase().includes('makeup')),
    [vendors]
  );
  const photoVendors = useMemo(
    () => vendors.filter((v) => (v.category || '').toLowerCase().includes('dokumentasi')),
    [vendors]
  );

  const selectedAddons = useMemo(
    () => addons.filter((a) => selectedAddonIds.includes(a.id)),
    [addons, selectedAddonIds]
  );

  // Real-time date availability check against locked bookings (DP / Lunas)
  const dateConflict = useMemo(() => {
    if (!eventDate) return null;
    return (
      bookings.find(
        (b) =>
          b.eventDate === eventDate &&
          (b.status === 'DP' || b.status === 'Lunas')
      ) || null
    );
  }, [bookings, eventDate]);

  if (!pkg) return null;

  const cfg = { ...WO_CONFIG, ...woConfig };
  const images = pkg.images?.length
    ? pkg.images
    : ['/images/qatalog/jbq_01_akad_blush_studio.jpg'];

  const toggleAddon = (id) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const basePrice = Number(pkg.basePrice || 0);
  const addonsTotal = selectedAddons.reduce((sum, a) => sum + Number(a.price || 0), 0);
  const estimatedTotal = basePrice + addonsTotal;
  const dpPercent = cfg.dpPercent ?? 30;
  const estimatedDp = Math.round(estimatedTotal * (dpPercent / 100));

  const getPackageShareUrl = () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('paket', pkg.code || pkg.id);
      return url.toString();
    } catch {
      return `?paket=${encodeURIComponent(pkg.code || pkg.id)}`;
    }
  };

  const handleCopyLink = () => {
    const shareUrl = getPackageShareUrl();
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleSubmitRequest = (e) => {
    e.preventDefault();
    if (!coupleName.trim() || !eventDate || !clientWhatsapp.trim()) return;

    const cleanedWa = clientWhatsapp.replace(/[^0-9]/g, '');
    const normalizedWa = cleanedWa.startsWith('0')
      ? `62${cleanedWa.slice(1)}`
      : cleanedWa;

    const addonSummary = selectedAddons.length
      ? `Add-on: ${selectedAddons.map((a) => a.name).join(', ')}. `
      : '';

    const isExternalAttire = selectedAttire.toLowerCase().includes('bawa');
    const isExternalMua = selectedMua.toLowerCase().includes('bawa');
    const isExternalPhoto = selectedPhoto.toLowerCase().includes('bawa');

    const bookingPayload = {
      id: `BKG-${Date.now().toString().slice(-4)}`,
      coupleName: coupleName.trim(),
      eventDate,
      packageId: pkg.id,
      packageCode: pkg.code,
      packageName: pkg.name,
      venue: venue.trim() || 'Belum ditentukan',
      clientWhatsapp: normalizedWa,
      status: 'Prospek',
      projectOfficer: 'Nadia Kusuma',
      totalContract: estimatedTotal,
      checklist: {
        dekorasi: false,
        attire: false,
        makeup: false,
        catering: false,
        entertainment: false,
        technicalMeeting: false
      },
      tasks: createDefaultProjectTasks(),
      timeline: createDefaultProjectTimeline().map((t) => ({ ...t, status: 'Belum' })),
      assignedVendors: createDefaultProjectVendors({
        attireName: selectedAttire,
        attireSource: isExternalAttire ? 'Vendor Luar Klien' : 'In-House',
        muaName: selectedMua,
        muaSource: isExternalMua ? 'Vendor Luar Klien' : 'Partner WO',
        photoName: selectedPhoto,
        photoSource: isExternalPhoto ? 'Vendor Luar Klien' : 'Partner WO'
      }),
      rundown: createDefaultProjectRundown(),
      notes: `${addonSummary}Estimasi Rp${estimatedTotal.toLocaleString('id-ID')}. Attire: ${selectedAttire} | MUA: ${selectedMua} | Foto: ${selectedPhoto}.${
        notes.trim() ? ` Catatan: ${notes.trim()}` : ''
      }`
    };

    if (onSubmitBooking) {
      onSubmitBooking(bookingPayload);
    }
    setSubmittedRecord(bookingPayload);
    setStep('summary');
  };

  const buildConfirmedWaUrl = (adminPhone, adminLabel) => {
    const shareUrl = getPackageShareUrl();
    const rec = submittedRecord;
    const addonLines = selectedAddons.length
      ? selectedAddons
          .map((a) => `  - ${a.name} (+Rp${Number(a.price || 0).toLocaleString('id-ID')})`)
          .join('\n')
      : '  - Tanpa add-on tambahan';

    const message =
      `Halo ${adminLabel} ${cfg.name},\n` +
      `Saya sudah mengajukan *Cek Tanggal & Penawaran Paket* melalui website dengan rincian berikut:\n\n` +
      `*No. Referensi:* ${rec?.id || '-'}\n` +
      `*Nama Pasangan:* ${rec?.coupleName || coupleName}\n` +
      `*Rencana Tanggal:* ${formatDateId(rec?.eventDate || eventDate)}\n` +
      `*Lokasi / Venue:* ${rec?.venue || venue || 'Belum ditentukan'}\n\n` +
      `*Paket:* ${pkg.name} (${pkg.code})\n` +
      `*Kapasitas:* ${pkg.paxLabel} • ${pkg.crewCount} Crew WO\n` +
      `*Preferensi Vendor:*\n` +
      `  - Attire: ${selectedAttire}\n` +
      `  - MUA: ${selectedMua}\n` +
      `  - Foto/Video: ${selectedPhoto}\n` +
      `*Add-on Terpilih:*\n${addonLines}\n` +
      `*Estimasi Total:* Rp${estimatedTotal.toLocaleString('id-ID')}\n` +
      `*Estimasi DP Lock Date (${dpPercent}%):* Rp${estimatedDp.toLocaleString('id-ID')}\n` +
      (notes.trim() ? `*Catatan:* ${notes.trim()}\n` : '') +
      `*Link Paket:* ${shareUrl}\n\n` +
      `Mohon konfirmasi ketersediaan tanggal & jadwal konsultasi 1-on-1 ya. Terima kasih!`;

    return `https://api.whatsapp.com/send?phone=${adminPhone}&text=${encodeURIComponent(message)}`;
  };

  const buildQuickAskWaUrl = (adminPhone, adminLabel) => {
    const shareUrl = getPackageShareUrl();
    const message =
      `Halo ${adminLabel} ${cfg.name}, saya ingin tanya-tanya singkat mengenai paket *${pkg.name} (${pkg.code})*.\nLink: ${shareUrl}`;
    return `https://api.whatsapp.com/send?phone=${adminPhone}&text=${encodeURIComponent(message)}`;
  };

  const admin1Phone = cfg.whatsappNumber || WO_CONFIG.whatsappNumber;
  const admin2Phone = cfg.whatsappNumber2 || WO_CONFIG.whatsappNumber2 || admin1Phone;
  const admin1Name = cfg.admin1Name || 'Admin Planner 1';
  const admin1Role = cfg.admin1Role || 'Cek Tanggal & Booking Paket';
  const admin2Name = cfg.admin2Name || 'Admin Planner 2';
  const admin2Role = cfg.admin2Role || 'Konsultasi Custom & Vendor';

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#1C221E]/65 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-5 overflow-y-auto animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FAF8F3] rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-[#E6D7B9] flex flex-col"
      >
        {/* Top Modal Bar */}
        <div className="bg-white/95 backdrop-blur-md px-5 py-3.5 border-b border-[#E6D7B9]/70 flex items-center justify-between gap-3 flex-shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2.5 py-0.5 rounded-full bg-[#3F5E4D] text-white text-[10.5px] font-bold">
              {pkg.code}
            </span>
            <span className="text-xs font-semibold text-[#9A7B43] truncate">
              {pkg.category} • {pkg.paxLabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className={`px-3 py-1.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
                copiedLink
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                  : 'bg-[#FAF8F3] border-[#E6D7B9] text-stone-700 hover:border-[#3F5E4D]'
              }`}
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Link Disalin!' : 'Salin Link Paket'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup detail paket"
              className="w-8 h-8 rounded-full bg-stone-100 hover:bg-[#EEF3EF] text-stone-600 hover:text-[#3F5E4D] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Left Column: Gallery + Quick Specs + Inclusions */}
          <div className="lg:col-span-7 space-y-6">
            {/* Image Gallery */}
            <div className="space-y-2.5">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#EEF3EF] border border-[#E6D7B9]/70">
                <img
                  src={images[activeImageIdx] || images[0]}
                  alt={`${pkg.name} foto ${activeImageIdx + 1}`}
                  className="w-full h-full object-cover"
                />
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1))
                      }
                      aria-label="Foto sebelumnya"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-[#1F2421] shadow-md flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1))
                      }
                      aria-label="Foto berikutnya"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-[#1F2421] shadow-md flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto no-scrollbar">
                  {images.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`w-16 h-14 rounded-xl overflow-hidden border-2 flex-shrink-0 cursor-pointer transition-all ${
                        idx === activeImageIdx
                          ? 'border-[#3F5E4D] ring-2 ring-[#3F5E4D]/20'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Title & Scope */}
            <div className="space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2421] leading-tight">
                {pkg.name}
              </h2>
              <p className="text-xs sm:text-[13.5px] text-stone-600 leading-relaxed">
                {pkg.description}
              </p>

              {/* Key Specs Badges */}
              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <div className="bg-white rounded-2xl p-3 border border-[#E6D7B9]/80">
                  <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#9A7B43] uppercase">
                    <Users className="w-3.5 h-3.5" />
                    <span>Kapasitas</span>
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-[#1F2421] mt-1">
                    {pkg.paxLabel}
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-3 border border-[#E6D7B9]/80">
                  <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#3F5E4D] uppercase">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Tim Crew</span>
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-[#1F2421] mt-1">
                    {pkg.crewCount} Crew WO
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-3 border border-[#E6D7B9]/80">
                  <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#3F5E4D] uppercase">
                    <CalendarHeart className="w-3.5 h-3.5" />
                    <span>Cakupan</span>
                  </div>
                  <p className="text-[11px] sm:text-xs font-bold text-[#1F2421] mt-1 line-clamp-2">
                    {pkg.eventScope}
                  </p>
                </div>
              </div>
            </div>

            {/* Grouped Inclusions */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#B5945B]" />
                <h3 className="font-serif text-xl font-bold text-[#1F2421]">
                  Fasilitas Termasuk (Inclusions)
                </h3>
              </div>

              <div className="space-y-3">
                {(pkg.inclusions || []).map((section, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-4 border border-[#E6D7B9]/75 space-y-2"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#3F5E4D]">
                      {section.group}
                    </p>
                    <ul className="space-y-1.5">
                      {(section.items || []).map((line, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#3F5E4D] flex-shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: 3-Step Interactive Booking & Quotation Flow */}
          <div className="lg:col-span-5 space-y-4">
            {/* Step Progress Indicator */}
            <div className="bg-white rounded-2xl p-2.5 border border-[#E6D7B9]/80 grid grid-cols-3 gap-1.5 text-[10.5px] font-bold">
              <div
                className={`py-1.5 px-2 rounded-xl text-center transition-colors ${
                  step === 'configure'
                    ? 'bg-[#3F5E4D] text-white'
                    : 'bg-[#EEF3EF] text-[#3F5E4D]'
                }`}
              >
                1. Pilih Add-on
              </div>
              <div
                className={`py-1.5 px-2 rounded-xl text-center transition-colors ${
                  step === 'form'
                    ? 'bg-[#3F5E4D] text-white'
                    : step === 'summary'
                      ? 'bg-[#EEF3EF] text-[#3F5E4D]'
                      : 'bg-stone-50 text-stone-400'
                }`}
              >
                2. Data &amp; Tanggal
              </div>
              <div
                className={`py-1.5 px-2 rounded-xl text-center transition-colors ${
                  step === 'summary'
                    ? 'bg-[#3F5E4D] text-white'
                    : 'bg-stone-50 text-stone-400'
                }`}
              >
                3. Penawaran
              </div>
            </div>

            {/* STEP 1: CONFIGURE ADD-ONS & ESTIMATE */}
            {step === 'configure' && (
              <div className="space-y-4 animate-fadeIn">
                {/* Add-on Simulator */}
                <div className="bg-white rounded-3xl p-5 border border-[#E6D7B9] space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <PlusCircle className="w-4 h-4 text-[#3F5E4D]" />
                      <h3 className="font-serif text-lg font-bold text-[#1F2421]">
                        Simulasi Add-on Opsional
                      </h3>
                    </div>
                    {selectedAddonIds.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedAddonIds([])}
                        className="text-[11px] font-semibold text-stone-400 hover:text-[#3F5E4D] cursor-pointer"
                      >
                        Reset
                      </button>
                    )}
                  </div>

                  <p className="text-[11.5px] text-stone-500">
                    Centang layanan tambahan jika diperlukan untuk menghitung estimasi total:
                  </p>

                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    {addons.map((addon) => {
                      const checked = selectedAddonIds.includes(addon.id);
                      return (
                        <label
                          key={addon.id}
                          className={`flex items-start gap-3 p-3 rounded-2xl border cursor-pointer transition-all ${
                            checked
                              ? 'bg-[#EEF3EF]/85 border-[#3F5E4D]'
                              : 'bg-[#FAF8F3]/70 border-[#E6D7B9]/70 hover:bg-white'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="mt-0.5 accent-[#3F5E4D] w-4 h-4 rounded cursor-pointer"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-xs font-semibold text-[#1F2421] leading-snug">
                                {addon.name}
                              </span>
                              <span className="text-[11px] font-bold text-[#3F5E4D] whitespace-nowrap">
                                +Rp{Number(addon.price || 0).toLocaleString('id-ID')}
                              </span>
                            </div>
                            {addon.description && (
                              <p className="text-[10.5px] text-stone-500 mt-0.5">
                                {addon.description}
                              </p>
                            )}
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Price & DP Estimation Card */}
                <div className="bg-[#1C221E] text-white rounded-3xl p-5 space-y-3 shadow-lg">
                  <div className="flex items-center justify-between text-xs text-stone-300">
                    <span>Harga Dasar Paket</span>
                    <span>Rp{basePrice.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-stone-300">
                    <span>Add-on Terpilih ({selectedAddons.length})</span>
                    <span>+Rp{addonsTotal.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="pt-3 border-t border-white/15">
                    <p className="text-[10px] uppercase tracking-wider text-[#DFC38D] font-bold">
                      Estimasi Total Investasi
                    </p>
                    <p className="font-serif text-3xl font-bold text-white">
                      Rp{estimatedTotal.toLocaleString('id-ID')}
                    </p>
                  </div>
                  <div className="bg-white/10 rounded-2xl px-3.5 py-2.5 flex items-center justify-between text-xs">
                    <span className="text-stone-200">Estimasi DP Lock Date ({dpPercent}%)</span>
                    <span className="font-bold text-[#DFC38D]">
                      Rp{estimatedDp.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>

                {/* Next Step CTA */}
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    className="btn-glass-primary w-full py-3.5 px-5 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CalendarCheck2 className="w-4 h-4" />
                    <span>Cek Tanggal &amp; Ajukan Booking</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={buildQuickAskWaUrl(admin2Phone, admin2Name)}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 px-4 rounded-2xl bg-white hover:bg-[#EEF3EF] border border-[#CBD9CF] text-[#3F5E4D] text-[11.5px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#1FA855]" />
                    <span>Masih ragu? Tanya-tanya singkat via WhatsApp</span>
                  </a>
                </div>
              </div>
            )}

            {/* STEP 2: DATE AVAILABILITY CHECK & COUPLE FORM */}
            {step === 'form' && (
              <form
                onSubmit={handleSubmitRequest}
                className="bg-white rounded-3xl p-5 border border-[#E6D7B9] space-y-4 text-xs animate-fadeIn"
              >
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-stone-100">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#1F2421]">
                      Lengkapi Data Acara
                    </h3>
                    <p className="text-[11px] text-stone-500">
                      Cek ketersediaan tanggal &amp; buat ringkasan penawaran resmi.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep('configure')}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-500 hover:text-[#3F5E4D] cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Ubah</span>
                  </button>
                </div>

                {/* Compact Selected Price Bar */}
                <div className="p-3 rounded-2xl bg-[#FAF8F3] border border-[#E6D7B9]/80 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase text-[#9A7B43]">
                      {pkg.code} + {selectedAddons.length} Add-on
                    </p>
                    <p className="font-serif text-lg font-bold text-[#3F5E4D]">
                      Rp{estimatedTotal.toLocaleString('id-ID')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-stone-400">Est. DP ({dpPercent}%)</p>
                    <p className="text-xs font-bold text-stone-700">
                      Rp{estimatedDp.toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>

                {/* Date Picker + Real-Time Slot Check */}
                <div className="space-y-1.5">
                  <label className="font-bold text-stone-700 block">
                    Rencana Tanggal Acara *
                  </label>
                  <input
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#E6D7B9] focus:outline-none focus:border-[#3F5E4D] font-semibold"
                  />

                  {eventDate && !dateConflict && (
                    <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <span>
                        <strong>Tanggal Tersedia!</strong> Slot {formatDateId(eventDate)} masih terbuka untuk Lock Date.
                      </span>
                    </div>
                  )}

                  {eventDate && dateConflict && (
                    <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px] flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                      <span>
                        <strong>Tanggal sudah ada jadwal terkonfirmasi.</strong> Anda tetap bisa mengajukan untuk cek ketersediaan tim kedua atau diskusi alternatif tanggal.
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-stone-700 block">
                    Nama Pasangan Pengantin *
                  </label>
                  <input
                    type="text"
                    required
                    value={coupleName}
                    onChange={(e) => setCoupleName(e.target.value)}
                    placeholder="Contoh: Rina & Bagas"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#E6D7B9] focus:outline-none focus:border-[#3F5E4D]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-stone-700 block">
                    No. WhatsApp Aktif *
                  </label>
                  <input
                    type="tel"
                    required
                    value={clientWhatsapp}
                    onChange={(e) => setClientWhatsapp(e.target.value)}
                    placeholder="Contoh: 0812-3456-7890"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#E6D7B9] focus:outline-none focus:border-[#3F5E4D]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-stone-700 block">
                    Rencana Lokasi / Venue
                  </label>
                  <div className="relative">
                    <MapPin className="w-3.5 h-3.5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={venue}
                      onChange={(e) => setVenue(e.target.value)}
                      placeholder="Contoh: Hotel Pangeran Beach / Gedung / Rumah"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#E6D7B9] focus:outline-none focus:border-[#3F5E4D]"
                    />
                  </div>
                </div>

                {/* Vendor & Attire Preferences (In-House / Partner / External) */}
                <div className="p-3.5 rounded-2xl bg-[#FAF8F3] border border-[#E6D7B9]/80 space-y-2.5">
                  <p className="text-[11px] font-bold text-[#3F5E4D] uppercase tracking-wider">
                    Preferensi Attire, MUA &amp; Foto (Opsional)
                  </p>
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-stone-600 block">
                      Pilihan Busana (@seruni.attire)
                    </label>
                    <select
                      value={selectedAttire}
                      onChange={(e) => setSelectedAttire(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#E6D7B9] text-[11.5px]"
                    >
                      <option value="Diskusi saat Fitting @seruni.attire">
                        Diskusi &amp; Pilih saat Fitting (@seruni.attire)
                      </option>
                      {attires.map((a) => (
                        <option key={a.id} value={`${a.code} — ${a.name}`}>
                          {a.code} — {a.name}
                        </option>
                      ))}
                      <option value="Bawa Busana Sendiri (Vendor Luar)">
                        Bawa Busana Sendiri (Vendor Luar)
                      </option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-stone-600 block">
                        Makeup Artist (MUA)
                      </label>
                      <select
                        value={selectedMua}
                        onChange={(e) => setSelectedMua(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#E6D7B9] text-[11.5px]"
                      >
                        {muaVendors.length > 0 ? (
                          muaVendors.map((v) => (
                            <option key={v.id} value={`Rekanan WO (${v.name})`}>
                              Rekanan WO: {v.name}
                            </option>
                          ))
                        ) : (
                          <option value="Rekanan WO (Kirana Bridal & Partner MUA)">
                            Pakai MUA Rekanan WO
                          </option>
                        )}
                        <option value="Bawa MUA Sendiri (Vendor Luar)">
                          Bawa MUA Sendiri (Vendor Luar)
                        </option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-stone-600 block">
                        Dokumentasi (Foto &amp; Video)
                      </label>
                      <select
                        value={selectedPhoto}
                        onChange={(e) => setSelectedPhoto(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#E6D7B9] text-[11.5px]"
                      >
                        {photoVendors.length > 0 ? (
                          photoVendors.map((v) => (
                            <option key={v.id} value={`Rekanan WO (${v.name})`}>
                              Rekanan WO: {v.name}
                            </option>
                          ))
                        ) : (
                          <option value="Rekanan WO (Lensa Kinanti Cinema & Photo)">
                            Pakai Dokumentasi Rekanan WO
                          </option>
                        )}
                        <option value="Bawa Fotografer Sendiri (Vendor Luar)">
                          Bawa Fotografer Sendiri (Vendor Luar)
                        </option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-stone-700 block">
                    Catatan Khusus (Opsional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tema warna, permintaan adat Minang, atau pertanyaan lain..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#E6D7B9] focus:outline-none focus:border-[#3F5E4D]"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-glass-primary w-full py-3.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileCheck2 className="w-4 h-4" />
                  <span>Ajukan Jadwal &amp; Lihat Penawaran</span>
                </button>
              </form>
            )}

            {/* STEP 3: QUOTATION SUMMARY CARD + PRE-FILLED WHATSAPP CONFIRMATION */}
            {step === 'summary' && submittedRecord && (
              <div className="space-y-4 animate-fadeIn">
                <div className="bg-white rounded-3xl p-5 border-2 border-[#3F5E4D]/35 shadow-sm space-y-4 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                          Pengajuan Tercatat • Status Prospek
                        </p>
                        <h3 className="font-serif text-xl font-bold text-[#1F2421] leading-tight">
                          Ringkasan Penawaran WO
                        </h3>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#EEF3EF] text-[#3F5E4D] font-mono text-[10.5px] font-bold">
                      {submittedRecord.id}
                    </span>
                  </div>

                  {/* Couple & Event Details */}
                  <div className="p-3.5 rounded-2xl bg-[#FAF8F3] border border-[#E6D7B9]/80 space-y-1.5">
                    <div className="flex justify-between gap-2">
                      <span className="text-stone-500">Pasangan</span>
                      <span className="font-bold text-[#1F2421] text-right">
                        {submittedRecord.coupleName}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-stone-500">Tanggal Acara</span>
                      <span className="font-bold text-[#3F5E4D] text-right">
                        {formatDateId(submittedRecord.eventDate)}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-stone-500">Lokasi / Venue</span>
                      <span className="font-semibold text-stone-700 text-right">
                        {submittedRecord.venue}
                      </span>
                    </div>
                  </div>

                  {/* Pricing Breakdown */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between gap-2">
                      <span className="text-stone-600 font-medium">
                        {pkg.name} ({pkg.code})
                      </span>
                      <span className="font-semibold text-stone-800 whitespace-nowrap">
                        Rp{basePrice.toLocaleString('id-ID')}
                      </span>
                    </div>
                    {selectedAddons.map((a) => (
                      <div key={a.id} className="flex justify-between gap-2 text-[11px] text-stone-500">
                        <span>+ {a.name}</span>
                        <span className="whitespace-nowrap">
                          Rp{Number(a.price || 0).toLocaleString('id-ID')}
                        </span>
                      </div>
                    ))}
                    <div className="pt-2.5 mt-2 border-t border-stone-200 flex justify-between items-baseline">
                      <span className="font-bold text-stone-800">Estimasi Total</span>
                      <span className="font-serif text-2xl font-bold text-[#3F5E4D]">
                        Rp{estimatedTotal.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <div className="flex justify-between text-[11px] text-[#9A7B43] font-semibold">
                      <span>Estimasi DP Lock Date ({dpPercent}%)</span>
                      <span>Rp{estimatedDp.toLocaleString('id-ID')}</span>
                    </div>
                  </div>

                  {/* WhatsApp Final Confirmation Buttons */}
                  <div className="pt-3 border-t border-stone-100 space-y-2.5">
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      Data pengajuan Anda sudah tersimpan di jadwal kami. Klik tombol di bawah untuk mengirim rincian ini ke WhatsApp Admin guna verifikasi &amp; jadwal konsultasi 1-on-1:
                    </p>

                    <a
                      href={buildConfirmedWaUrl(admin1Phone, admin1Name)}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3 px-4 rounded-2xl bg-[#1FA855] hover:bg-[#198E47] text-white text-xs font-bold flex items-center justify-between gap-2 shadow-sm transition-colors"
                    >
                      <div className="text-left">
                        <p>Konfirmasi ke {admin1Name}</p>
                        <p className="text-[10.5px] font-normal text-emerald-50">
                          {admin1Role} • Data terisi otomatis
                        </p>
                      </div>
                      <MessageCircle className="w-4 h-4 flex-shrink-0" />
                    </a>

                    <a
                      href={buildConfirmedWaUrl(admin2Phone, admin2Name)}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2.5 px-4 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-950 border border-emerald-200 text-xs font-bold flex items-center justify-between gap-2 transition-colors"
                    >
                      <div className="text-left">
                        <p>Diskusi Custom ke {admin2Name}</p>
                        <p className="text-[10.5px] font-normal text-emerald-800/80">
                          {admin2Role}
                        </p>
                      </div>
                      <MessageCircle className="w-4 h-4 text-[#1FA855] flex-shrink-0" />
                    </a>

                    {onOpenTrackerWithCode && (
                      <button
                        type="button"
                        onClick={() => {
                          const code = submittedRecord.id;
                          onClose();
                          onOpenTrackerWithCode(code);
                        }}
                        className="w-full py-2.5 px-4 rounded-2xl bg-[#EEF3EF] hover:bg-[#CBD9CF]/70 text-[#3F5E4D] text-xs font-bold cursor-pointer transition-colors"
                      >
                        Lihat di Portal Cek Progres ({submittedRecord.id})
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full py-2 rounded-xl text-stone-500 hover:text-stone-800 text-[11px] font-semibold cursor-pointer"
                    >
                      Selesai &amp; Kembali ke Katalog
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
