import React, { useState } from 'react';
import {
  Camera,
  Building2,
  Handshake,
  Shirt,
  FileText,
  Plus,
  Trash2,
  ImagePlus
} from 'lucide-react';

export function ContentDirectoryAdmin({
  portfolio = [],
  venues = [],
  vendors = [],
  attires = [],
  testimonials = [],
  faqs = [],
  packages = [],
  onAddPortfolio,
  onDeletePortfolio,
  onAddVenue,
  onDeleteVenue,
  onAddVendor,
  onDeleteVendor,
  onAddAttire,
  onDeleteAttire,
  onAddTestimonial,
  onDeleteTestimonial,
  onAddFaq,
  onDeleteFaq
}) {
  const [activeTab, setActiveTab] = useState('portfolio'); // 'portfolio' | 'venues' | 'vendors' | 'attires' | 'content'

  // Portfolio Form
  const [pfTitle, setPfTitle] = useState('');
  const [pfCouple, setPfCouple] = useState('');
  const [pfCategory, setPfCategory] = useState('Adat Minang');
  const [pfVenue, setPfVenue] = useState('');
  const [pfPax, setPfPax] = useState('500 Pax');
  const [pfDate, setPfDate] = useState('Desember 2026');
  const [pfImage, setPfImage] = useState('/images/qatalog/jbq_02_minang_maroon_couple_studio.jpg');
  const [pfSummary, setPfSummary] = useState('');

  // Venue Form
  const [venName, setVenName] = useState('');
  const [venArea, setVenArea] = useState('Kota Padang');
  const [venCapacity, setVenCapacity] = useState('400 – 800 Pax');
  const [venType, setVenType] = useState('Indoor Convention Hall');
  const [venPkg, setVenPkg] = useState(packages[0]?.code || 'WO-01');
  const [venImage, setVenImage] = useState('/images/qatalog/jbq_01_akad_blush_studio.jpg');
  const [venHighlights, setVenHighlights] = useState('');

  // Vendor Form
  const [vndName, setVndName] = useState('');
  const [vndCategory, setVndCategory] = useState('Dekorasi & Pelaminan');
  const [vndStatus, setVndStatus] = useState('In-House');
  const [vndInstagram, setVndInstagram] = useState('@pesonawedding_organizer');
  const [vndSpecialty, setVndSpecialty] = useState('');

  // Attire Form
  const [atrCode, setAtrCode] = useState('');
  const [atrName, setAtrName] = useState('');
  const [atrCategory, setAtrCategory] = useState('Adat Minang');
  const [atrAvail, setAtrAvail] = useState('Paket All-In & Sewa Terpisah');
  const [atrImage, setAtrImage] = useState('/images/qatalog/jbq_02_minang_maroon_couple_studio.jpg');
  const [atrNote, setAtrNote] = useState('');

  // Testimonial & FAQ Form
  const [testiName, setTestiName] = useState('');
  const [testiEvent, setTestiEvent] = useState('');
  const [testiPkg, setTestiPkg] = useState('');
  const [testiQuote, setTestiQuote] = useState('');
  const [faqQ, setFaqQ] = useState('');
  const [faqA, setFaqA] = useState('');

  const handleUploadLocalImage = (e, setter) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setter(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleCreatePortfolio = (e) => {
    e.preventDefault();
    if (!pfTitle.trim()) return;
    onAddPortfolio({
      id: `PF-${Date.now().toString().slice(-3)}`,
      title: pfTitle.trim(),
      couple: pfCouple.trim() || 'Pasangan Pengantin',
      category: pfCategory,
      venue: pfVenue.trim() || 'Kota Padang',
      pax: pfPax.trim() || '400 Pax',
      date: pfDate.trim() || '2026',
      image: pfImage.trim() || '/images/qatalog/jbq_01_akad_blush_studio.jpg',
      summary: pfSummary.trim()
    });
    setPfTitle('');
    setPfCouple('');
    setPfVenue('');
    setPfSummary('');
  };

  const handleCreateVenue = (e) => {
    e.preventDefault();
    if (!venName.trim()) return;
    onAddVenue({
      id: `VEN-${Date.now().toString().slice(-3)}`,
      name: venName.trim(),
      area: venArea.trim() || 'Padang',
      capacity: venCapacity.trim() || '300 – 600 Pax',
      type: venType.trim() || 'Gedung Serbaguna',
      recommendedPackage: venPkg,
      image: venImage.trim() || '/images/qatalog/jbq_02_minang_maroon_couple_studio.jpg',
      highlights: venHighlights.trim()
    });
    setVenName('');
    setVenHighlights('');
  };

  const handleCreateVendor = (e) => {
    e.preventDefault();
    if (!vndName.trim()) return;
    onAddVendor({
      id: `VND-${Date.now().toString().slice(-3)}`,
      name: vndName.trim(),
      category: vndCategory,
      status: vndStatus,
      instagram: vndInstagram.trim(),
      specialty: vndSpecialty.trim()
    });
    setVndName('');
    setVndSpecialty('');
  };

  const handleCreateAttire = (e) => {
    e.preventDefault();
    if (!atrName.trim()) return;
    const code = atrCode.trim() || `ATR-${String(attires.length + 1).padStart(2, '0')}`;
    onAddAttire({
      id: code,
      code,
      name: atrName.trim(),
      category: atrCategory,
      availability: atrAvail,
      image: atrImage.trim() || '/images/qatalog/jbq_01_akad_blush_studio.jpg',
      note: atrNote.trim()
    });
    setAtrCode('');
    setAtrName('');
    setAtrNote('');
  };

  const handleCreateTestimonial = (e) => {
    e.preventDefault();
    if (!testiName.trim() || !testiQuote.trim()) return;
    onAddTestimonial({
      id: `testi-${Date.now().toString().slice(-4)}`,
      name: testiName.trim(),
      event: testiEvent.trim() || 'Wedding Padang',
      packageName: testiPkg.trim() || 'Paket All-In Pesona WO',
      quote: testiQuote.trim()
    });
    setTestiName('');
    setTestiEvent('');
    setTestiPkg('');
    setTestiQuote('');
  };

  const handleCreateFaq = (e) => {
    e.preventDefault();
    if (!faqQ.trim() || !faqA.trim()) return;
    onAddFaq({
      id: `faq-${Date.now().toString().slice(-4)}`,
      q: faqQ.trim(),
      a: faqA.trim()
    });
    setFaqQ('');
    setFaqA('');
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A7B43]">
          Pengelolaan Konten Website (CMS)
        </span>
        <h1 className="font-serif text-3xl font-bold text-stone-900 mt-0.5">
          Portofolio, Vendor, Venue &amp; Konten
        </h1>
        <p className="text-xs text-stone-500 mt-1">
          Kelola dokumentasi portofolio, gedung rekanan Padang, daftar vendor, testimoni, dan FAQ yang tampil di website publik.
        </p>
      </div>

      {/* Sub-Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-stone-200/80 pb-3">
        {[
          { id: 'portfolio', label: `Portofolio (${portfolio.length})`, icon: Camera },
          { id: 'venues', label: `Venue Padang (${venues.length})`, icon: Building2 },
          { id: 'vendors', label: `Vendor (${vendors.length})`, icon: Handshake },
          { id: 'attires', label: `Attire (${attires.length})`, icon: Shirt },
          { id: 'content', label: `Testimoni & FAQ (${testimonials.length + faqs.length})`, icon: FileText }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#3F5E4D] text-white shadow-xs'
                  : 'bg-white border border-stone-200 text-stone-600 hover:border-[#3F5E4D]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: PORTFOLIO */}
      {activeTab === 'portfolio' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-xs">
          <form
            onSubmit={handleCreatePortfolio}
            className="lg:col-span-5 bg-white rounded-3xl p-5 border border-stone-200/80 space-y-3"
          >
            <h2 className="font-serif text-xl font-bold text-stone-900">
              Tambah Portofolio Acara
            </h2>
            <input
              type="text"
              required
              value={pfTitle}
              onChange={(e) => setPfTitle(e.target.value)}
              placeholder="Judul Dokumentasi (mis. Grand Baralek Maroon Gold) *"
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="text"
                value={pfCouple}
                onChange={(e) => setPfCouple(e.target.value)}
                placeholder="Nama Pasangan"
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
              <select
                value={pfCategory}
                onChange={(e) => setPfCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              >
                <option value="Adat Minang">Adat Minang</option>
                <option value="Ballroom">Ballroom</option>
                <option value="Garden Party">Garden Party</option>
                <option value="Akad Nikah">Akad Nikah</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="text"
                value={pfVenue}
                onChange={(e) => setPfVenue(e.target.value)}
                placeholder="Gedung / Venue"
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
              <input
                type="text"
                value={pfPax}
                onChange={(e) => setPfPax(e.target.value)}
                placeholder="Kapasitas (500 Pax)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="font-semibold text-stone-600">Foto Portofolio</label>
                <label className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3F5E4D] cursor-pointer hover:underline">
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>Upload Lokal</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUploadLocalImage(e, setPfImage)}
                    className="hidden"
                  />
                </label>
              </div>
              <input
                type="text"
                value={pfImage}
                onChange={(e) => setPfImage(e.target.value)}
                placeholder="/images/..."
                className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-200 font-mono text-[11px]"
              />
            </div>
            <input
              type="text"
              value={pfDate}
              onChange={(e) => setPfDate(e.target.value)}
              placeholder="Bulan & Tahun (mis. Desember 2026)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
            />
            <textarea
              rows={2}
              value={pfSummary}
              onChange={(e) => setPfSummary(e.target.value)}
              placeholder="Ringkasan konsep acara & dekorasi..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
            />
            <button
              type="submit"
              className="btn-glass-primary w-full py-2.5 rounded-xl font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Terbitkan ke Portofolio Publik</span>
            </button>
          </form>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {portfolio.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-2xs flex flex-col"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-36 object-cover bg-stone-100"
                />
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-[#9A7B43]">
                      {p.category} • {p.couple}
                    </span>
                    <h3 className="font-serif text-base font-bold text-stone-900 leading-snug">
                      {p.title}
                    </h3>
                    <p className="text-[11px] text-stone-500 mt-0.5">{p.venue}</p>
                  </div>
                  <div className="flex justify-end pt-2 border-t border-stone-100">
                    <button
                      type="button"
                      onClick={() => onDeletePortfolio(p.id)}
                      className="text-rose-600 hover:bg-rose-50 px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: VENUES */}
      {activeTab === 'venues' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-xs">
          <form
            onSubmit={handleCreateVenue}
            className="lg:col-span-5 bg-white rounded-3xl p-5 border border-stone-200/80 space-y-3"
          >
            <h2 className="font-serif text-xl font-bold text-stone-900">
              Tambah Venue / Gedung Rekanan
            </h2>
            <input
              type="text"
              required
              value={venName}
              onChange={(e) => setVenName(e.target.value)}
              placeholder="Nama Gedung (mis. Hotel Pangeran Beach) *"
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="text"
                value={venArea}
                onChange={(e) => setVenArea(e.target.value)}
                placeholder="Area / Kecamatan"
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
              <input
                type="text"
                value={venCapacity}
                onChange={(e) => setVenCapacity(e.target.value)}
                placeholder="Kapasitas (500–1000 Pax)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="text"
                value={venType}
                onChange={(e) => setVenType(e.target.value)}
                placeholder="Tipe (Convention / Garden)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
              <select
                value={venPkg}
                onChange={(e) => setVenPkg(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              >
                {packages.map((p) => (
                  <option key={p.id} value={p.code}>
                    Paket {p.code}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="font-semibold text-stone-600">Foto Venue</label>
                <label className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3F5E4D] cursor-pointer hover:underline">
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>Upload Lokal</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUploadLocalImage(e, setVenImage)}
                    className="hidden"
                  />
                </label>
              </div>
              <input
                type="text"
                value={venImage}
                onChange={(e) => setVenImage(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-200 font-mono text-[11px]"
              />
            </div>
            <textarea
              rows={2}
              value={venHighlights}
              onChange={(e) => setVenHighlights(e.target.value)}
              placeholder="Keunggulan gedung (parkir luas, tinggi ceiling, ruang VIP...)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
            />
            <button
              type="submit"
              className="btn-glass-primary w-full py-2.5 rounded-xl font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Simpan Venue Rekanan</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {venues.map((v) => (
              <div
                key={v.id}
                className="bg-white rounded-3xl p-4 border border-stone-200/80 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={v.image}
                    alt={v.name}
                    className="w-16 h-16 rounded-2xl object-cover flex-shrink-0 bg-stone-100"
                  />
                  <div className="min-w-0">
                    <p className="font-serif text-lg font-bold text-stone-900 truncate">
                      {v.name}
                    </p>
                    <p className="text-[11px] text-stone-500">
                      {v.area} • {v.capacity} • Paket {v.recommendedPackage}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteVenue(v.id)}
                  className="p-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: VENDORS */}
      {activeTab === 'vendors' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-xs">
          <form
            onSubmit={handleCreateVendor}
            className="lg:col-span-5 bg-white rounded-3xl p-5 border border-stone-200/80 space-y-3"
          >
            <h2 className="font-serif text-xl font-bold text-stone-900">
              Tambah Vendor Rekanan / In-House
            </h2>
            <input
              type="text"
              required
              value={vndName}
              onChange={(e) => setVndName(e.target.value)}
              placeholder="Nama Vendor *"
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <select
                value={vndCategory}
                onChange={(e) => setVndCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              >
                <option value="Dekorasi & Pelaminan">Dekorasi &amp; Pelaminan</option>
                <option value="Wardrobe & Busana">Wardrobe &amp; Busana</option>
                <option value="Catering">Catering</option>
                <option value="Makeup Artist (MUA)">Makeup Artist (MUA)</option>
                <option value="Entertainment & MC">Entertainment &amp; MC</option>
                <option value="Dokumentasi">Dokumentasi</option>
              </select>
              <select
                value={vndStatus}
                onChange={(e) => setVndStatus(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              >
                <option value="In-House">In-House</option>
                <option value="Partner Resmi">Partner Resmi</option>
              </select>
            </div>
            <input
              type="text"
              value={vndInstagram}
              onChange={(e) => setVndInstagram(e.target.value)}
              placeholder="Instagram (mis. @pesona_attire)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
            />
            <textarea
              rows={2}
              value={vndSpecialty}
              onChange={(e) => setVndSpecialty(e.target.value)}
              placeholder="Spesialisasi layanan vendor..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
            />
            <button
              type="submit"
              className="btn-glass-primary w-full py-2.5 rounded-xl font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Simpan Vendor</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {vendors.map((vnd) => (
              <div
                key={vnd.id}
                className="bg-white rounded-3xl p-4 border border-stone-200/80 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded-full bg-[#EEF3EF] text-[#3F5E4D] text-[10px] font-bold">
                      {vnd.category}
                    </span>
                    <span className="text-[10px] font-bold text-[#9A7B43]">
                      {vnd.status}
                    </span>
                  </div>
                  <p className="font-serif text-lg font-bold text-stone-900 mt-0.5">
                    {vnd.name}
                  </p>
                  <p className="text-[11px] text-stone-500">{vnd.specialty}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteVendor(vnd.id)}
                  className="p-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer flex-shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3B: ATTIRE (@pesona_attire) */}
      {activeTab === 'attires' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-xs">
          <form
            onSubmit={handleCreateAttire}
            className="lg:col-span-5 bg-white rounded-3xl p-5 border border-stone-200/80 space-y-3"
          >
            <h2 className="font-serif text-xl font-bold text-stone-900">
              Tambah Koleksi @pesona_attire
            </h2>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                value={atrCode}
                onChange={(e) => setAtrCode(e.target.value)}
                placeholder="ATR-07"
                className="px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200 font-mono"
              />
              <input
                type="text"
                required
                value={atrName}
                onChange={(e) => setAtrName(e.target.value)}
                placeholder="Nama Koleksi Busana *"
                className="col-span-2 px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <select
                value={atrCategory}
                onChange={(e) => setAtrCategory(e.target.value)}
                className="px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              >
                <option value="Adat Minang">Adat Minang</option>
                <option value="Akad Nikah">Akad Nikah</option>
                <option value="Modern / Gown">Modern / Gown</option>
                <option value="Seragam Keluarga">Seragam Keluarga</option>
              </select>
              <select
                value={atrAvail}
                onChange={(e) => setAtrAvail(e.target.value)}
                className="px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              >
                <option value="Paket All-In & Sewa Terpisah">All-In &amp; Sewa Terpisah</option>
                <option value="Sewa Terpisah / Add-on">Sewa Terpisah / Add-on</option>
                <option value="Khusus Paket All-In">Khusus Paket All-In</option>
              </select>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="font-semibold text-stone-600">Foto Busana</label>
                <label className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3F5E4D] cursor-pointer hover:underline">
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>Upload Lokal</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUploadLocalImage(e, setAtrImage)}
                    className="hidden"
                  />
                </label>
              </div>
              <input
                type="text"
                value={atrImage}
                onChange={(e) => setAtrImage(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-200 font-mono text-[11px]"
              />
            </div>
            <textarea
              rows={2}
              value={atrNote}
              onChange={(e) => setAtrNote(e.target.value)}
              placeholder="Detail bahan, warna, atau kelengkapan busana..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
            />
            <button
              type="submit"
              className="btn-glass-primary w-full py-2.5 rounded-xl font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Simpan Koleksi Attire</span>
            </button>
          </form>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {attires.map((a) => (
              <div
                key={a.id}
                className="bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-2xs flex flex-col"
              >
                <img
                  src={a.image}
                  alt={a.name}
                  className="w-full h-36 object-cover bg-stone-100"
                />
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-[#9A7B43]">
                      {a.code} • {a.category}
                    </span>
                    <h3 className="font-serif text-base font-bold text-stone-900 leading-snug">
                      {a.name}
                    </h3>
                    <p className="text-[10.5px] text-[#3F5E4D] font-semibold mt-0.5">
                      {a.availability}
                    </p>
                  </div>
                  <div className="flex justify-end pt-2 border-t border-stone-100">
                    <button
                      type="button"
                      onClick={() => onDeleteAttire(a.id)}
                      className="text-rose-600 hover:bg-rose-50 px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: TESTIMONIALS & FAQS CMS */}
      {activeTab === 'content' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
          {/* Testimonials CMS */}
          <div className="bg-white rounded-3xl p-5 border border-stone-200/80 space-y-4">
            <h2 className="font-serif text-xl font-bold text-stone-900">
              Kelola Testimoni Pengantin ({testimonials.length})
            </h2>
            <form onSubmit={handleCreateTestimonial} className="space-y-2.5 pb-4 border-b border-stone-100">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  value={testiName}
                  onChange={(e) => setTestiName(e.target.value)}
                  placeholder="Nama Pasangan *"
                  className="px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                />
                <input
                  type="text"
                  value={testiEvent}
                  onChange={(e) => setTestiEvent(e.target.value)}
                  placeholder="Acara (mis. Adzkia CC • 500 Pax)"
                  className="px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                />
              </div>
              <input
                type="text"
                value={testiPkg}
                onChange={(e) => setTestiPkg(e.target.value)}
                placeholder="Paket Terpilih"
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
              />
              <textarea
                rows={2}
                required
                value={testiQuote}
                onChange={(e) => setTestiQuote(e.target.value)}
                placeholder="Kutipan testimoni pengantin... *"
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
              />
              <button
                type="submit"
                className="btn-glass-primary w-full py-2 rounded-xl font-bold cursor-pointer"
              >
                + Tambah Testimoni
              </button>
            </form>

            <div className="space-y-2.5">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="p-3 rounded-2xl bg-stone-50 border border-stone-200/70 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-stone-900">
                      {t.name} <span className="font-normal text-stone-500">({t.event})</span>
                    </p>
                    <p className="text-[11px] text-stone-600 italic mt-0.5 line-clamp-2">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteTestimonial(t.id)}
                    className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ CMS */}
          <div className="bg-white rounded-3xl p-5 border border-stone-200/80 space-y-4">
            <h2 className="font-serif text-xl font-bold text-stone-900">
              Kelola FAQ Website ({faqs.length})
            </h2>
            <form onSubmit={handleCreateFaq} className="space-y-2.5 pb-4 border-b border-stone-100">
              <input
                type="text"
                required
                value={faqQ}
                onChange={(e) => setFaqQ(e.target.value)}
                placeholder="Pertanyaan FAQ... *"
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
              />
              <textarea
                rows={2}
                required
                value={faqA}
                onChange={(e) => setFaqA(e.target.value)}
                placeholder="Jawaban FAQ... *"
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
              />
              <button
                type="submit"
                className="btn-glass-primary w-full py-2 rounded-xl font-bold cursor-pointer"
              >
                + Tambah FAQ
              </button>
            </form>

            <div className="space-y-2.5">
              {faqs.map((f) => (
                <div
                  key={f.id}
                  className="p-3 rounded-2xl bg-stone-50 border border-stone-200/70 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-stone-900">{f.q}</p>
                    <p className="text-[11px] text-stone-600 mt-0.5 line-clamp-2">{f.a}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteFaq(f.id)}
                    className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
