import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { WO_CONFIG } from '../../data/woConfigData';

export function FloatingWhatsapp({ woConfig = WO_CONFIG }) {
  const [isOpen, setIsOpen] = useState(false);
  const cfg = { ...WO_CONFIG, ...woConfig };

  const admin1Phone = cfg.whatsappNumber || WO_CONFIG.whatsappNumber;
  const admin2Phone = cfg.whatsappNumber2 || WO_CONFIG.whatsappNumber2 || admin1Phone;
  const admin1Name = cfg.admin1Name || 'Admin Planner 1';
  const admin1Role = cfg.admin1Role || 'Cek Tanggal & Booking Paket';
  const admin2Name = cfg.admin2Name || 'Admin Planner 2';
  const admin2Role = cfg.admin2Role || 'Konsultasi Custom & Vendor';

  const makeUrl = (phone, label) =>
    `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(
      `Halo ${label} ${cfg.name}, saya ingin cek ketersediaan tanggal & konsultasi paket Wedding Organizer.\n\n*Rencana Tanggal Acara:* \n*Lokasi / Venue:* \n\nMohon infonya ya!`
    )}`;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
      {isOpen && (
        <div className="w-72 max-w-[calc(100vw-2rem)] bg-white rounded-3xl shadow-2xl border border-[#CBD9CF] overflow-hidden animate-fadeIn">
          <div className="bg-[#EEF3EF] text-[#1F2421] border-b border-[#CBD9CF] px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-[#1FA855]" />
              <div className="leading-tight">
                <p className="font-bold text-xs">Chat {cfg.name}</p>
                <p className="text-[10px] text-[#3F5E4D]">Pilih planner yang ingin dihubungi</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Tutup pilihan admin"
              className="p-1 rounded-full hover:bg-white/70 text-[#3F5E4D] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3 space-y-2 text-xs">
            <a
              href={makeUrl(admin1Phone, admin1Name)}
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between gap-2.5 p-3 rounded-2xl bg-emerald-50/65 hover:bg-emerald-100/80 text-emerald-950 border border-emerald-200/80 transition-colors group"
            >
              <div className="min-w-0">
                <p className="font-bold text-xs">{admin1Name}</p>
                <p className="text-[10.5px] text-emerald-800/80 truncate">{admin1Role}</p>
              </div>
              <span className="w-8 h-8 rounded-full bg-white text-[#1FA855] border border-emerald-200 flex items-center justify-center flex-shrink-0">
                <Send className="w-3.5 h-3.5" />
              </span>
            </a>

            <a
              href={makeUrl(admin2Phone, admin2Name)}
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between gap-2.5 p-3 rounded-2xl bg-white hover:bg-emerald-50/75 text-emerald-950 border border-emerald-200/80 transition-colors group"
            >
              <div className="min-w-0">
                <p className="font-bold text-xs">{admin2Name}</p>
                <p className="text-[10.5px] text-emerald-800/80 truncate">{admin2Role}</p>
              </div>
              <span className="w-8 h-8 rounded-full bg-emerald-50 text-[#1FA855] border border-emerald-200 flex items-center justify-center flex-shrink-0">
                <Send className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="bg-emerald-50/95 hover:bg-emerald-100 backdrop-blur-md text-emerald-900 border border-emerald-300/90 px-4 py-3 rounded-full shadow-lg hover:shadow-xl flex items-center gap-2 transition-all hover:scale-105 cursor-pointer"
        title="Hubungi Admin Planner via WhatsApp"
      >
        <span className="w-2 h-2 rounded-full bg-[#1FA855] animate-pulse" />
        <MessageCircle className="w-5 h-5 text-[#1FA855]" />
        <span className="hidden sm:inline-block text-xs font-bold pr-0.5">
          Konsultasi WA
        </span>
      </button>
    </div>
  );
}
