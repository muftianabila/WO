import React, { useState } from 'react';
import {
  Save,
  RotateCcw,
  Building2,
  MessageCircle,
  ShieldCheck
} from 'lucide-react';
import { WO_CONFIG } from '../../data/woConfigData';

export function SettingsView({
  woConfig = WO_CONFIG,
  onSaveConfig,
  onResetConfig
}) {
  const [form, setForm] = useState(() => ({
    ...WO_CONFIG,
    ...woConfig,
    termsText: (woConfig.terms || WO_CONFIG.terms).join('\n')
  }));

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedTerms = form.termsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const { termsText: _ignored, ...rest } = form;
    onSaveConfig({
      ...rest,
      dpPercent: Number(form.dpPercent || 30),
      settlementDeadlineDays: Number(form.settlementDeadlineDays || 14),
      rescheduleNoticeDays: Number(form.rescheduleNoticeDays || 30),
      terms: cleanedTerms.length ? cleanedTerms : WO_CONFIG.terms
    });
  };

  const handleReset = () => {
    onResetConfig();
    setForm({
      ...WO_CONFIG,
      termsText: WO_CONFIG.terms.join('\n')
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A7B43]">
            Konfigurasi Website &amp; Kontak
          </span>
          <h1 className="font-serif text-3xl font-bold text-stone-900 mt-0.5">
            Pengaturan Web &amp; WhatsApp WO
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Ubah identitas brand, alamat galeri, nomor 2 Admin Planner, serta aturan DP &amp; reschedule secara dinamis.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="self-start sm:self-auto px-4 py-2 rounded-2xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-600 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Default</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 text-xs">
        {/* Identitas Brand & Galeri */}
        <div className="bg-white rounded-3xl p-6 border border-stone-200/80 space-y-4">
          <div className="flex items-center gap-2 text-[#3F5E4D]">
            <Building2 className="w-4 h-4" />
            <h2 className="font-serif text-xl font-bold text-stone-900">
              Identitas Brand &amp; Galeri
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-semibold text-stone-700 block">Nama Brand WO</label>
              <input
                type="text"
                value={form.name || ''}
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-stone-700 block">Tagline</label>
              <input
                type="text"
                value={form.tagline || ''}
                onChange={(e) => handleChange('tagline', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="font-semibold text-stone-700 block">
                Alamat Galeri / Kantor
              </label>
              <input
                type="text"
                value={form.address || ''}
                onChange={(e) => handleChange('address', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-stone-700 block">Kota / Area Layanan</label>
              <input
                type="text"
                value={form.city || ''}
                onChange={(e) => handleChange('city', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-stone-700 block">Jam Konsultasi</label>
              <input
                type="text"
                value={form.openingHours || ''}
                onChange={(e) => handleChange('openingHours', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
            </div>
          </div>
        </div>

        {/* Kontak 2 Admin WhatsApp & Owner */}
        <div className="bg-white rounded-3xl p-6 border border-stone-200/80 space-y-4">
          <div className="flex items-center gap-2 text-[#1FA855]">
            <MessageCircle className="w-4 h-4" />
            <h2 className="font-serif text-xl font-bold text-stone-900">
              Nomor WhatsApp Admin &amp; Owner
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="font-semibold text-stone-700 block">Nama Admin 1</label>
              <input
                type="text"
                value={form.admin1Name || ''}
                onChange={(e) => handleChange('admin1Name', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-stone-700 block">Peran Admin 1</label>
              <input
                type="text"
                value={form.admin1Role || ''}
                onChange={(e) => handleChange('admin1Role', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-stone-700 block">
                No. WA Admin 1 (628...)
              </label>
              <input
                type="text"
                value={form.whatsappNumber || ''}
                onChange={(e) => handleChange('whatsappNumber', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-stone-700 block">Nama Admin 2</label>
              <input
                type="text"
                value={form.admin2Name || ''}
                onChange={(e) => handleChange('admin2Name', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-stone-700 block">Peran Admin 2</label>
              <input
                type="text"
                value={form.admin2Role || ''}
                onChange={(e) => handleChange('admin2Role', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-stone-700 block">
                No. WA Admin 2 (628...)
              </label>
              <input
                type="text"
                value={form.whatsappNumber2 || ''}
                onChange={(e) => handleChange('whatsappNumber2', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 font-mono"
              />
            </div>

            <div className="space-y-1 sm:col-span-3">
              <label className="font-semibold text-stone-700 block">
                No. WA Owner / Eskalasi (628...)
              </label>
              <input
                type="text"
                value={form.ownerWhatsapp || ''}
                onChange={(e) => handleChange('ownerWhatsapp', e.target.value)}
                className="w-full sm:max-w-xs px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 font-mono"
              />
            </div>
          </div>
        </div>

        {/* Aturan DP, Pelunasan, Reschedule & S&K */}
        <div className="bg-white rounded-3xl p-6 border border-stone-200/80 space-y-4">
          <div className="flex items-center gap-2 text-[#9A7B43]">
            <ShieldCheck className="w-4 h-4" />
            <h2 className="font-serif text-xl font-bold text-stone-900">
              Aturan DP, Pelunasan, Reschedule &amp; S&amp;K
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="font-semibold text-stone-700 block">
                Persentase DP Lock Date (%)
              </label>
              <input
                type="number"
                min="10"
                max="100"
                value={form.dpPercent ?? 30}
                onChange={(e) => handleChange('dpPercent', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-stone-700 block">
                Batas Pelunasan (H-Hari)
              </label>
              <input
                type="number"
                min="1"
                max="90"
                value={form.settlementDeadlineDays ?? 14}
                onChange={(e) => handleChange('settlementDeadlineDays', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-stone-700 block">
                Batas Reschedule (H-Hari)
              </label>
              <input
                type="number"
                min="1"
                max="180"
                value={form.rescheduleNoticeDays ?? 30}
                onChange={(e) => handleChange('rescheduleNoticeDays', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-stone-700 block">
              Syarat &amp; Ketentuan Booking (1 baris = 1 poin)
            </label>
            <textarea
              rows={6}
              value={form.termsText}
              onChange={(e) => handleChange('termsText', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 leading-relaxed"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="btn-glass-primary px-6 py-3 rounded-2xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Semua Pengaturan</span>
          </button>
        </div>
      </form>
    </div>
  );
}
