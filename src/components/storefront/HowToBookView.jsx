import React from 'react';
import {
  SearchCheck,
  CalendarCheck,
  ClipboardList,
  HeartHandshake,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { WO_CONFIG } from '../../data/woConfigData';

const BOOKING_STEPS = [
  {
    step: '01',
    title: 'Pilih Paket & Cek Tanggal via WA',
    desc: 'Eksplorasi paket All-In, Intimate, Adat, atau WO Only beserta simulasi add-on, lalu klik WhatsApp untuk memastikan tanggal acara Anda masih tersedia.',
    icon: SearchCheck
  },
  {
    step: '02',
    title: 'Konsultasi 1-on-1 & Lock Date (DP)',
    desc: 'Diskusikan konsep acara, jumlah tamu, dan kebutuhan vendor bersama planner kami. Lakukan pembayaran DP untuk mengunci slot tanggal secara resmi.',
    icon: CalendarCheck
  },
  {
    step: '03',
    title: 'Technical Meeting & Finalisasi Rundown',
    desc: 'Menjelang hari acara, tim WO memimpin Technical Meeting bersama keluarga & seluruh vendor untuk menyelaraskan master rundown dan detail teknis.',
    icon: ClipboardList
  },
  {
    step: '04',
    title: 'Eksekusi Hari-H oleh Tim Crew WO',
    desc: 'Tim crew profesional kami mengawal seluruh rangkaian akad hingga resepsi secara rapi dan tepat waktu agar pengantin & keluarga menikmati setiap momen.',
    icon: HeartHandshake
  }
];

export function HowToBookView({ woConfig = WO_CONFIG }) {
  const cfg = { ...WO_CONFIG, ...woConfig };
  const dpPercent = cfg.dpPercent ?? 30;
  const settlementDays = cfg.settlementDeadlineDays ?? 14;
  const rescheduleDays = cfg.rescheduleNoticeDays ?? 30;
  const terms = cfg.terms?.length ? cfg.terms : WO_CONFIG.terms;

  return (
    <section
      id="cara-booking-section"
      className="py-14 sm:py-20 bg-white border-b border-[#E6D7B9]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A7B43]">
            Alur Booking &amp; Persiapan
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421]">
            4 Langkah Mudah Menuju <span className="italic text-[#3F5E4D]">Hari Pernikahan</span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Tanpa proses checkout rumit—semua dimulai dari pengecekan tanggal dan konsultasi personal via WhatsApp.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BOOKING_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative bg-[#FAF8F3] rounded-3xl p-6 border border-[#E6D7B9]/80 space-y-3.5"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-white border border-[#CBD9CF] text-[#3F5E4D] flex items-center justify-center shadow-2xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-serif text-3xl font-bold text-[#B5945B]/45">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1F2421] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Dynamic Policy Summary & Terms */}
        <div className="bg-[#FAF8F3] rounded-3xl p-6 sm:p-8 border border-[#CBD9CF] grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF3EF] border border-[#CBD9CF] text-[11px] font-bold text-[#3F5E4D]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Ketentuan Pembayaran &amp; Reschedule</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F2421] leading-tight">
              Transparan Sejak Awal <span className="italic text-[#3F5E4D]">Tanpa Biaya Tersembunyi</span>
            </h3>

            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="bg-white rounded-2xl p-3.5 border border-[#E6D7B9]/80 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                  DP Lock Date
                </p>
                <p className="font-serif text-2xl font-bold text-[#3F5E4D] mt-0.5">
                  {dpPercent}%
                </p>
              </div>
              <div className="bg-white rounded-2xl p-3.5 border border-[#E6D7B9]/80 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                  Pelunasan
                </p>
                <p className="font-serif text-2xl font-bold text-[#9A7B43] mt-0.5">
                  H-{settlementDays}
                </p>
              </div>
              <div className="bg-white rounded-2xl p-3.5 border border-[#E6D7B9]/80 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                  Reschedule
                </p>
                <p className="font-serif text-2xl font-bold text-[#1F2421] mt-0.5">
                  H-{rescheduleDays}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#3F5E4D]">
              Syarat &amp; Ketentuan Booking {cfg.name}
            </p>
            <ul className="space-y-2.5">
              {terms.map((term, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-[13px] text-stone-600 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#3F5E4D] flex-shrink-0 mt-0.5" />
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
