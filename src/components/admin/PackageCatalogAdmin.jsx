import React, { useMemo, useState } from 'react';
import {
  Package,
  Plus,
  Search,
  Edit3,
  Trash2,
  CalendarPlus,
  X,
  CheckCircle2,
  Sparkles,
  ImagePlus
} from 'lucide-react';
import { PACKAGE_CATEGORIES } from '../../data/packageData';

const INCLUSION_GROUPS = [
  'Tim WO',
  'Dekorasi & Pelaminan',
  'Wardrobe (@pesona_attire) & Makeup',
  'Catering',
  'Entertainment & MC',
  'Dokumentasi'
];

function serializeInclusions(inclusions = []) {
  const map = {};
  INCLUSION_GROUPS.forEach((g) => {
    const found = inclusions.find((inc) => inc.group === g);
    map[g] = found ? (found.items || []).join('\n') : '';
  });
  return map;
}

function parseInclusions(map) {
  return INCLUSION_GROUPS.map((group) => ({
    group,
    items: (map[group] || '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
  })).filter((section) => section.items.length > 0);
}

const EMPTY_PKG_FORM = {
  id: '',
  code: '',
  name: '',
  category: 'All-In',
  paxLabel: '300 Pax',
  paxCount: 300,
  crewCount: 8,
  eventScope: 'Akad Nikah & Resepsi (Full Day)',
  basePrice: 35000000,
  status: 'Available',
  isBestSeller: false,
  description: '',
  imagesText: '/images/qatalog/jbq_01_akad_blush_studio.jpg',
  inclusionsMap: serializeInclusions([])
};

export function PackageCatalogAdmin({
  packages = [],
  addons = [],
  onToggleStatus,
  onAddPackage,
  onUpdatePackage,
  onDeletePackage,
  onAddAddon,
  onUpdateAddon,
  onDeleteAddon,
  onQuickRecordBooking
}) {
  const [activeSubTab, setActiveSubTab] = useState('packages'); // 'packages' | 'addons'
  const [search, setSearch] = useState('');

  // Package Modal
  const [isPkgModalOpen, setIsPkgModalOpen] = useState(false);
  const [editingPkgId, setEditingPkgId] = useState(null);
  const [pkgForm, setPkgForm] = useState(EMPTY_PKG_FORM);

  // Add-on Form (inline / modal)
  const [addonName, setAddonName] = useState('');
  const [addonPrice, setAddonPrice] = useState('');
  const [addonDesc, setAddonDesc] = useState('');
  const [editingAddonId, setEditingAddonId] = useState(null);

  const filteredPackages = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return packages;
    return packages.filter(
      (p) =>
        (p.name || '').toLowerCase().includes(q) ||
        (p.code || '').toLowerCase().includes(q) ||
        (p.category || '').toLowerCase().includes(q)
    );
  }, [packages, search]);

  const openAddPackage = () => {
    const nextNum = String(packages.length + 1).padStart(2, '0');
    setEditingPkgId(null);
    setPkgForm({
      ...EMPTY_PKG_FORM,
      code: `WO-${nextNum}`,
      inclusionsMap: serializeInclusions([
        { group: 'Tim WO', items: ['8 Crew WO Profesional + HT', '1x Technical Meeting & Master Rundown'] }
      ])
    });
    setIsPkgModalOpen(true);
  };

  const openEditPackage = (pkg) => {
    setEditingPkgId(pkg.id);
    setPkgForm({
      id: pkg.id,
      code: pkg.code || '',
      name: pkg.name || '',
      category: pkg.category || 'All-In',
      paxLabel: pkg.paxLabel || '',
      paxCount: pkg.paxCount || 0,
      crewCount: pkg.crewCount || 6,
      eventScope: pkg.eventScope || '',
      basePrice: pkg.basePrice || 0,
      status: pkg.status || 'Available',
      isBestSeller: Boolean(pkg.isBestSeller),
      description: pkg.description || '',
      imagesText: (pkg.images || []).join('\n'),
      inclusionsMap: serializeInclusions(pkg.inclusions || [])
    });
    setIsPkgModalOpen(true);
  };

  const handleUploadImageFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPkgForm((prev) => ({
          ...prev,
          imagesText: prev.imagesText
            ? `${prev.imagesText}\n${reader.result}`
            : reader.result
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSavePackage = (e) => {
    e.preventDefault();
    const code = pkgForm.code.trim() || `WO-${Date.now().toString().slice(-2)}`;
    const images = pkgForm.imagesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      id: editingPkgId || code,
      code,
      name: pkgForm.name.trim(),
      category: pkgForm.category,
      paxLabel: pkgForm.paxLabel.trim() || `${pkgForm.paxCount || 0} Pax`,
      paxCount: Number(pkgForm.paxCount || 0),
      crewCount: Number(pkgForm.crewCount || 4),
      eventScope: pkgForm.eventScope.trim(),
      basePrice: Number(pkgForm.basePrice || 0),
      status: pkgForm.status,
      isBestSeller: Boolean(pkgForm.isBestSeller),
      timesBooked: editingPkgId
        ? packages.find((p) => p.id === editingPkgId)?.timesBooked || 0
        : 0,
      description: pkgForm.description.trim(),
      inclusions: parseInclusions(pkgForm.inclusionsMap),
      images: images.length ? images : ['/images/qatalog/jbq_01_akad_blush_studio.jpg']
    };

    if (editingPkgId) {
      onUpdatePackage(payload);
    } else {
      onAddPackage(payload);
    }
    setIsPkgModalOpen(false);
  };

  const handleSaveAddon = (e) => {
    e.preventDefault();
    if (!addonName.trim()) return;
    const payload = {
      id: editingAddonId || `ADD-${Date.now().toString().slice(-3)}`,
      name: addonName.trim(),
      price: Number(addonPrice || 0),
      description: addonDesc.trim()
    };
    if (editingAddonId) {
      onUpdateAddon(payload);
    } else {
      onAddAddon(payload);
    }
    setAddonName('');
    setAddonPrice('');
    setAddonDesc('');
    setEditingAddonId(null);
  };

  const startEditAddon = (addon) => {
    setEditingAddonId(addon.id);
    setAddonName(addon.name || '');
    setAddonPrice(String(addon.price || 0));
    setAddonDesc(addon.description || '');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A7B43]">
            Manajemen Produk &amp; Layanan WO
          </span>
          <h1 className="font-serif text-3xl font-bold text-stone-900 mt-0.5">
            Katalog Paket &amp; Add-on Opsional
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Perubahan di sini langsung tampil di web publik dan dipakai otomatis untuk simulasi harga &amp; laporan keuangan.
          </p>
        </div>

        {activeSubTab === 'packages' && (
          <button
            type="button"
            onClick={openAddPackage}
            className="self-start sm:self-auto btn-glass-primary px-5 py-2.5 rounded-2xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Paket WO</span>
          </button>
        )}
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200/80 pb-3">
        <button
          type="button"
          onClick={() => setActiveSubTab('packages')}
          className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'packages'
              ? 'bg-[#3F5E4D] text-white shadow-xs'
              : 'bg-white border border-stone-200 text-stone-600 hover:border-[#3F5E4D]'
          }`}
        >
          <Package className="w-3.5 h-3.5" />
          <span>Daftar Paket WO ({packages.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('addons')}
          className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'addons'
              ? 'bg-[#3F5E4D] text-white shadow-xs'
              : 'bg-white border border-stone-200 text-stone-600 hover:border-[#3F5E4D]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Layanan Add-on ({addons.length})</span>
        </button>
      </div>

      {/* SUBTAB 1: PACKAGES */}
      {activeSubTab === 'packages' && (
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kode atau nama paket..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-stone-200 text-xs focus:outline-none focus:border-[#3F5E4D]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200/80 shadow-2xs flex flex-col justify-between gap-4"
              >
                <div className="flex gap-4">
                  <img
                    src={pkg.images?.[0] || '/images/qatalog/jbq_01_akad_blush_studio.jpg'}
                    alt={pkg.name}
                    className="w-24 h-24 rounded-2xl object-cover flex-shrink-0 bg-stone-100 border border-stone-200"
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-[#EEF3EF] text-[#3F5E4D] text-[10px] font-bold">
                        {pkg.code} • {pkg.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleStatus(pkg.id)}
                        title="Klik untuk ubah status (Tersedia / Terbatas / Nonaktif)"
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border cursor-pointer transition-colors ${
                          pkg.status === 'Available'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : pkg.status === 'Limited'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : 'bg-stone-100 text-stone-500 border-stone-200'
                        }`}
                      >
                        {pkg.status === 'Available'
                          ? 'Aktif'
                          : pkg.status === 'Limited'
                            ? 'Slot Terbatas'
                            : 'Nonaktif'}
                      </button>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-stone-900 leading-snug line-clamp-2">
                      {pkg.name}
                    </h3>
                    <p className="text-[11px] text-stone-500">
                      {pkg.paxLabel} • {pkg.crewCount} Crew • {pkg.timesBooked || 0}x booking
                    </p>
                    <p className="font-serif text-xl font-bold text-[#3F5E4D]">
                      Rp{(pkg.basePrice || 0).toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onQuickRecordBooking(pkg)}
                    className="px-3 py-1.5 rounded-xl bg-[#EEF3EF] hover:bg-[#CBD9CF]/70 text-[#3F5E4D] text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <CalendarPlus className="w-3.5 h-3.5" />
                    <span>Catat Booking</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditPackage(pkg)}
                      className="px-3 py-1.5 rounded-xl border border-stone-200 hover:border-[#3F5E4D] text-stone-600 hover:text-[#3F5E4D] text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeletePackage(pkg.id)}
                      className="p-1.5 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                      title="Hapus paket"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 2: ADDONS */}
      {activeSubTab === 'addons' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveAddon}
            className="lg:col-span-5 bg-white rounded-3xl p-5 border border-stone-200/80 space-y-3.5 text-xs"
          >
            <h2 className="font-serif text-xl font-bold text-stone-900">
              {editingAddonId ? 'Edit Layanan Add-on' : 'Tambah Add-on Baru'}
            </h2>
            <div className="space-y-1">
              <label className="font-semibold text-stone-700 block">Nama Add-on *</label>
              <input
                type="text"
                required
                value={addonName}
                onChange={(e) => setAddonName(e.target.value)}
                placeholder="Contoh: Photobooth 360 / Live Streaming"
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:border-[#3F5E4D]"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-stone-700 block">Harga (Rp) *</label>
              <input
                type="number"
                required
                min="0"
                value={addonPrice}
                onChange={(e) => setAddonPrice(e.target.value)}
                placeholder="2500000"
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:border-[#3F5E4D]"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-stone-700 block">Deskripsi Singkat</label>
              <textarea
                rows={2}
                value={addonDesc}
                onChange={(e) => setAddonDesc(e.target.value)}
                placeholder="Detail singkat layanan tambahan..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:border-[#3F5E4D]"
              />
            </div>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                className="btn-glass-primary flex-1 py-2.5 rounded-xl font-bold cursor-pointer"
              >
                {editingAddonId ? 'Simpan Perubahan' : 'Tambahkan Add-on'}
              </button>
              {editingAddonId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingAddonId(null);
                    setAddonName('');
                    setAddonPrice('');
                    setAddonDesc('');
                  }}
                  className="px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-600 font-semibold cursor-pointer"
                >
                  Batal
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 bg-white rounded-3xl p-5 border border-stone-200/80 space-y-3">
            <h2 className="font-serif text-xl font-bold text-stone-900">
              Daftar Add-on Aktif ({addons.length})
            </h2>
            <div className="divide-y divide-stone-100">
              {addons.map((a) => (
                <div
                  key={a.id}
                  className="py-3 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-stone-900">{a.name}</p>
                    {a.description && (
                      <p className="text-[11px] text-stone-500">{a.description}</p>
                    )}
                    <p className="font-semibold text-[#3F5E4D] mt-0.5">
                      +Rp{Number(a.price || 0).toLocaleString('id-ID')}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditAddon(a)}
                      className="p-2 rounded-xl text-stone-500 hover:text-[#3F5E4D] hover:bg-[#EEF3EF] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteAddon(a.id)}
                      className="p-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PACKAGE ADD/EDIT MODAL */}
      {isPkgModalOpen && (
        <div
          onClick={() => setIsPkgModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-[#E6D7B9] flex flex-col"
          >
            <div className="px-6 py-4 bg-[#EEF3EF] border-b border-[#CBD9CF] flex items-center justify-between flex-shrink-0">
              <h2 className="font-serif text-xl font-bold text-[#1F2421]">
                {editingPkgId ? `Edit Paket ${pkgForm.code}` : 'Tambah Paket WO Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setIsPkgModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/70 text-[#3F5E4D] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={handleSavePackage}
              className="p-6 overflow-y-auto space-y-4 text-xs"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">Kode Paket *</label>
                  <input
                    type="text"
                    required
                    value={pkgForm.code}
                    onChange={(e) => setPkgForm({ ...pkgForm, code: e.target.value })}
                    placeholder="WO-07"
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                  />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <label className="font-semibold text-stone-700 block">Nama Paket *</label>
                  <input
                    type="text"
                    required
                    value={pkgForm.name}
                    onChange={(e) => setPkgForm({ ...pkgForm, name: e.target.value })}
                    placeholder="Contoh: Signature Ballroom Wedding"
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">Kategori</label>
                  <select
                    value={pkgForm.category}
                    onChange={(e) => setPkgForm({ ...pkgForm, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                  >
                    {PACKAGE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">Kapasitas (Pax)</label>
                  <input
                    type="number"
                    min="10"
                    value={pkgForm.paxCount}
                    onChange={(e) =>
                      setPkgForm({
                        ...pkgForm,
                        paxCount: Number(e.target.value),
                        paxLabel: `${e.target.value} Pax`
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">Jumlah Crew</label>
                  <input
                    type="number"
                    min="1"
                    value={pkgForm.crewCount}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, crewCount: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">Harga Dasar (Rp)</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={pkgForm.basePrice}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, basePrice: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 block">Cakupan Acara</label>
                  <input
                    type="text"
                    value={pkgForm.eventScope}
                    onChange={(e) => setPkgForm({ ...pkgForm, eventScope: e.target.value })}
                    placeholder="Akad & Resepsi Ballroom (Full Day)"
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                  />
                </div>
                <div className="space-y-1 flex items-end gap-3">
                  <label className="flex items-center gap-2 px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 cursor-pointer w-full">
                    <input
                      type="checkbox"
                      checked={pkgForm.isBestSeller}
                      onChange={(e) =>
                        setPkgForm({ ...pkgForm, isBestSeller: e.target.checked })
                      }
                      className="accent-[#3F5E4D]"
                    />
                    <span className="font-semibold text-stone-700">Tandai Best Seller</span>
                  </label>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-stone-700 block">Deskripsi Paket</label>
                <textarea
                  rows={2}
                  value={pkgForm.description}
                  onChange={(e) => setPkgForm({ ...pkgForm, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                />
              </div>

              {/* Multi-Foto */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="font-semibold text-stone-700">
                    URL Foto Paket (1 baris = 1 foto)
                  </label>
                  <label className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3F5E4D] cursor-pointer hover:underline">
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>Upload Foto Lokal</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadImageFile}
                      className="hidden"
                    />
                  </label>
                </div>
                <textarea
                  rows={2}
                  value={pkgForm.imagesText}
                  onChange={(e) => setPkgForm({ ...pkgForm, imagesText: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 font-mono text-[11px]"
                />
              </div>

              {/* Inclusions per Group */}
              <div className="space-y-2.5 pt-2 border-t border-stone-100">
                <p className="font-bold text-stone-800">
                  Fasilitas Termasuk (1 baris = 1 poin per kategori)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {INCLUSION_GROUPS.map((grp) => (
                    <div key={grp} className="space-y-1">
                      <label className="text-[11px] font-bold text-[#3F5E4D] block">
                        {grp}
                      </label>
                      <textarea
                        rows={2}
                        value={pkgForm.inclusionsMap[grp] || ''}
                        onChange={(e) =>
                          setPkgForm({
                            ...pkgForm,
                            inclusionsMap: {
                              ...pkgForm.inclusionsMap,
                              [grp]: e.target.value
                            }
                          })
                        }
                        placeholder={`Poin fasilitas ${grp}...`}
                        className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-[11px]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsPkgModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-stone-200 text-stone-600 font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="btn-glass-primary px-5 py-2.5 rounded-xl font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Simpan Paket</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
