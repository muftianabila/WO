// Konfigurasi Utama Brand Wedding Organizer (Dummy) — Seruni Wedding Organizer

export const WO_CONFIG = {
  name: "Seruni Wedding Organizer",
  tagline: "One Stop For Your Wedding Solution • Padang",
  logoUrl: "/images/wo-logo.svg",
  logoFullUrl: "/images/wo-logo.svg",
  heroTitle: "Wujudkan Pernikahan",
  heroHighlight: "Elegan & Terencana",
  heroTitleSuffix: "Tanpa Rasa Cemas.",
  heroDesc:
    "One Stop For Your Wedding Solution — Layanan lengkap Dekorasi & Pelaminan, Wardrobe (@seruni.attire), Makeup, Entertainment, Catering, hingga Eksekusi Hari-H yang hangat, rapi, dan tepat waktu.",
  address: "Jl. Khatib Sulaiman No. 88, Lolong Belanti, Kec. Padang Utara, Kota Padang, Sumatera Barat 25136",
  city: "Padang & Sumatera Barat",
  admin1Name: "Admin Planner 1",
  admin1Role: "Cek Tanggal & Booking Paket",
  whatsappNumber: "6281200001101",
  whatsappDisplay: "+62 812-0000-1101",
  admin2Name: "Admin Planner 2",
  admin2Role: "Konsultasi Custom & Vendor",
  whatsappNumber2: "6281200001102",
  whatsappDisplay2: "+62 812-0000-1102",
  ownerWhatsapp: "6281200001100",
  ownerWhatsappDisplay: "+62 812-0000-1100",
  instagram: "@seruni.weddingorganizer",
  instagramUrl: "https://www.instagram.com/seruni.weddingorganizer/",
  attireInstagram: "@seruni.attire",
  attireInstagramUrl: "https://www.instagram.com/seruni.attire/",
  tiktok: "@seruni.wo",
  tiktokUrl: "https://www.tiktok.com/@seruni.wo",
  openingHours: "Senin – Minggu: 09:00 – 18:00 WIB (Konsultasi 1-on-1 by Appointment)",
  dpPercent: 30,
  settlementDeadlineDays: 14, // Pelunasan maksimal H-14
  rescheduleNoticeDays: 30, // Reschedule minimal H-30
  advantages: [
    {
      id: "fullPlanning",
      title: "Full Planning & Eksekusi Hari-H",
      desc: "Dari penyusunan timeline, dekorasi, busana pengantin, rekomendasi vendor terkurasi, hingga pengawalan setiap detik acara agar keluarga cukup menikmati momen bahagia.",
      enabled: true
    },
    {
      id: "rundownVendor",
      title: "Manajemen Rundown & Vendor",
      desc: "Seluruh vendor (dekorasi, MUA, busana, katering, dokumentasi, MC) terkoordinasi dalam satu master rundown & komunikasi HT yang solid.",
      enabled: true
    },
    {
      id: "technicalMeeting",
      title: "Pendampingan Technical Meeting",
      desc: "Kami memimpin Technical Meeting bersama keluarga & seluruh vendor untuk menyamakan detail teknis, layout venue, dan antisipasi lapangan.",
      enabled: true
    },
    {
      id: "freeConsultation",
      title: "Free Konsultasi 1-on-1",
      desc: "Diskusikan impian pernikahan, estimasi anggaran, serta ketersediaan tanggal secara gratis bersama tim Seruni Wedding Organizer.",
      enabled: true
    }
  ],
  terms: [
    "Penguncian tanggal acara (Lock Date) dinyatakan resmi setelah pembayaran DP minimal 30% dari total nilai paket melalui rekening resmi Seruni Wedding Organizer.",
    "Pelunasan sisa pembayaran paket dilakukan bertahap dan wajib lunas maksimal H-14 sebelum hari pelaksanaan acara.",
    "Perubahan jadwal (Reschedule) dapat diajukan maksimal 1 kali paling lambat H-30 sebelum tanggal acara, menyesuaikan ketersediaan slot tim & vendor.",
    "Pembatalan sepihak setelah Lock Date mengakibatkan DP yang sudah masuk tidak dapat dikembalikan (non-refundable).",
    "Untuk paket All-In, klien tetap diperbolehkan membawa vendor tambahan dari luar (seperti photobooth atau hiburan) dengan pemberitahuan sebelum Technical Meeting.",
    "Konsultasi 1-on-1 di galeri/kantor kami (Jl. Khatib Sulaiman No. 88, Padang) bersifat gratis dengan membuat janji temu terlebih dahulu melalui WhatsApp Admin."
  ]
};

export const INITIAL_TESTIMONIALS = [
  {
    id: "testi-1",
    name: "Nadia & Farhan",
    event: "Ballroom Wedding • 500 Pax",
    packageName: "Signature All-In Ballroom (WO-01)",
    quote:
      "Dari awal konsultasi sampai resepsi selesai, tim Seruni WO luar biasa ramah dan sigap. Orang tua dan keluarga benar-benar bisa duduk santai menikmati acara karena rundown dan semua vendor di-handle dengan sangat rapi."
  },
  {
    id: "testi-2",
    name: "Aulia & Reza",
    event: "Baralek Adat Minang • 600 Pax",
    packageName: "Royal Baralek Grand Auditorium (WO-02)",
    quote:
      "Busana pengantin dan dekorasinya menawan sekali! Prosesi adat Minang berjalan tepat waktu, semua tamu VIP terlayani dengan baik, dan hasil dokumentasinya memukau."
  },
  {
    id: "testi-3",
    name: "Riska & Dimas",
    event: "Akad Nikah • 100 Pax",
    packageName: "Sakral Akad Nikah Complete + Attire (WO-05)",
    quote:
      "Akad nikah kami terasa hangat, khidmat, dan bebas panik. Mulai dari koordinasi KUA, seserahan, sampai arahin sesi foto keluarga semuanya teratur bersama tim Seruni Wedding Organizer!"
  }
];

export const INITIAL_FAQS = [
  {
    id: "faq-1",
    q: "Bagaimana aturan DP dan sistem termin pelunasan di Seruni Wedding Organizer?",
    a: "Untuk mengunci tanggal (Lock Date), cukup melakukan pembayaran DP sebesar 30% dari nilai paket. Sisa pembayaran dapat dicicil dalam 2 termin dan dilunasi paling lambat H-14 sebelum hari acara."
  },
  {
    id: "faq-2",
    q: "Apakah boleh membawa vendor dari luar jika mengambil paket All-In?",
    a: "Tentu boleh! Anda bebas menambahkan vendor eksternal (misal katering keluarga, fotografer pribadi, atau hiburan). Tim WO kami tetap membantu mengoordinasikan vendor tersebut saat Technical Meeting dan Hari-H."
  },
  {
    id: "faq-3",
    q: "Area layanan Seruni Wedding Organizer mencakup kota mana saja?",
    a: "Kami berbasis di Kota Padang (Jl. Khatib Sulaiman No. 88, Padang Utara) dan melayani seluruh wilayah Sumatera Barat (Bukittinggi, Payakumbuh, Solok, Pariaman, Batusangkar, Padang Panjang) serta acara luar kota dengan penyesuaian akomodasi tim."
  },
  {
    id: "faq-4",
    q: "Bagaimana kebijakan jika tanggal acara perlu dijadwalkan ulang (Reschedule)?",
    a: "Pengajuan reschedule dapat dilakukan maksimal 1 kali selambat-lambatnya H-30 sebelum tanggal acara awal tanpa biaya hangus DP, selama tanggal pengganti masih tersedia di jadwal tim dan vendor terkait."
  },
  {
    id: "faq-5",
    q: "Apakah paket bisa di-custom sesuai jumlah tamu (pax) dan anggaran?",
    a: "Sangat bisa. Anda dapat mencoba simulasi add-on di detail paket lalu klik WhatsApp Admin Planner 2 (Konsultasi Custom & Vendor) untuk penyesuaian jumlah tamu, venue, dekorasi, maupun pilihan busana."
  }
];
