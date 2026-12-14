// Konfigurasi Utama Brand Wedding Organizer — Pesona Wedding Organizer Padang

export const WO_CONFIG = {
  name: "Pesona Wedding Organizer",
  tagline: "One Stop For Your Wedding Solution • Padang",
  logoUrl: "/images/logo-pesona-wedding.png",
  logoFullUrl: "/images/logo-pesona-wedding.png",
  heroTitle: "Wujudkan Pernikahan",
  heroHighlight: "Penuh Pesona & Terencana",
  heroTitleSuffix: "Tanpa Rasa Cemas.",
  heroDesc:
    "One Stop For Your Wedding Solution by Sri Ayu Andhini — Layanan lengkap Dekorasi, Busana (@pesona_attire), Makeup, Entertainment, Catering, hingga Eksekusi Hari-H di Kota Padang & Sumatera Barat.",
  address: "Jl. Danau Kerinci No. 4, Ampang, Kec. Kuranji, Kota Padang, Sumatera Barat 25172",
  city: "Padang & Sumatera Barat",
  admin1Name: "Admin Pesona 1",
  admin1Role: "Cek Tanggal & Booking Paket",
  whatsappNumber: "6282384046861",
  whatsappDisplay: "+62 823-8404-6861",
  admin2Name: "Admin Pesona 2",
  admin2Role: "Konsultasi Custom & Vendor",
  whatsappNumber2: "6282384046861",
  whatsappDisplay2: "+62 823-8404-6861",
  ownerWhatsapp: "6282384046861",
  ownerWhatsappDisplay: "+62 823-8404-6861",
  instagram: "@pesonawedding_organizer",
  instagramUrl: "https://www.instagram.com/pesonawedding_organizer/",
  attireInstagram: "@pesona_attire",
  attireInstagramUrl: "https://www.instagram.com/pesona_attire/",
  linktreeUrl: "https://linktr.ee/Andini0310",
  tiktok: "",
  tiktokUrl: "",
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
      desc: "Diskusikan impian pernikahan, estimasi anggaran, serta ketersediaan tanggal secara gratis bersama tim Pesona Wedding Organizer.",
      enabled: true
    }
  ],
  terms: [
    "Penguncian tanggal acara (Lock Date) dinyatakan resmi setelah pembayaran DP minimal 30% dari total nilai paket melalui rekening resmi Pesona Wedding Organizer.",
    "Pelunasan sisa pembayaran paket dilakukan bertahap dan wajib lunas maksimal H-14 sebelum hari pelaksanaan acara.",
    "Perubahan jadwal (Reschedule) dapat diajukan maksimal 1 kali paling lambat H-30 sebelum tanggal acara, menyesuaikan ketersediaan slot tim & vendor.",
    "Pembatalan sepihak setelah Lock Date mengakibatkan DP yang sudah masuk tidak dapat dikembalikan (non-refundable).",
    "Untuk paket All-In, klien tetap diperbolehkan membawa vendor tambahan dari luar (seperti photobooth atau hiburan) dengan pemberitahuan sebelum Technical Meeting.",
    "Konsultasi 1-on-1 di kantor kami (Jl. Danau Kerinci No. 4, Ampang, Padang) bersifat gratis dengan membuat janji temu terlebih dahulu melalui WhatsApp Admin."
  ]
};

export const INITIAL_TESTIMONIALS = [
  {
    id: "testi-1",
    name: "Nadia & Farhan",
    event: "Ballroom Wedding • 500 Pax",
    packageName: "Signature All-In Ballroom (WO-01)",
    quote:
      "Dari awal konsultasi sampai resepsi selesai, tim Pesona WO luar biasa ramah dan sigap. Orang tua dan keluarga benar-benar bisa duduk santai menikmati acara karena rundown dan semua vendor di-handle dengan sangat rapi."
  },
  {
    id: "testi-2",
    name: "Aulia & Reza",
    event: "Baralek Adat Minang • 400 Pax",
    packageName: "Royal Adat Minang (WO-02)",
    quote:
      "Busana pengantin dan dekorasinya menawan sekali! Prosesi adat Minang berjalan tepat waktu, semua tamu VIP terlayani dengan baik, dan hasil dokumentasinya memukau."
  },
  {
    id: "testi-3",
    name: "Riska & Dimas",
    event: "Akad Nikah • 100 Pax",
    packageName: "Sakral Akad Nikah Complete (WO-04)",
    quote:
      "Akad nikah kami terasa hangat, khidmat, dan bebas panik. Mulai dari koordinasi KUA, seserahan, sampai arahin sesi foto keluarga semuanya teratur bersama tim Pesona Wedding Organizer!"
  }
];

export const INITIAL_FAQS = [
  {
    id: "faq-1",
    q: "Bagaimana aturan DP dan sistem termin pelunasan di Pesona Wedding Organizer?",
    a: "Untuk mengunci tanggal (Lock Date), cukup melakukan pembayaran DP sebesar 30% dari nilai paket. Sisa pembayaran dapat dicicil dalam 2 termin dan dilunasi paling lambat H-14 sebelum hari acara."
  },
  {
    id: "faq-2",
    q: "Apakah boleh membawa vendor dari luar jika mengambil paket All-In?",
    a: "Tentu boleh! Anda bebas menambahkan vendor eksternal (misal katering keluarga, fotografer pribadi, atau hiburan). Tim WO kami tetap membantu mengoordinasikan vendor tersebut saat Technical Meeting dan Hari-H."
  },
  {
    id: "faq-3",
    q: "Area layanan Pesona Wedding Organizer mencakup kota mana saja?",
    a: "Kami berbasis di Kota Padang (Jl. Danau Kerinci No. 4, Ampang, Kuranji) dan melayani seluruh wilayah Sumatera Barat (Bukittinggi, Payakumbuh, Solok, Pariaman, Batusangkar, Padang Panjang) serta acara luar kota dengan penyesuaian akomodasi tim."
  },
  {
    id: "faq-4",
    q: "Bagaimana kebijakan jika tanggal acara perlu dijadwalkan ulang (Reschedule)?",
    a: "Pengajuan reschedule dapat dilakukan maksimal 1 kali selambat-lambatnya H-30 sebelum tanggal acara awal tanpa biaya hangus DP, selama tanggal pengganti masih tersedia di jadwal tim dan vendor terkait."
  },
  {
    id: "faq-5",
    q: "Apakah paket bisa di-custom sesuai jumlah tamu (pax) dan anggaran?",
    a: "Sangat bisa. Anda dapat mencoba simulasi add-on di detail paket lalu klik WhatsApp Admin Pesona 2 (Konsultasi Custom & Vendor) untuk penyesuaian jumlah tamu, venue, dekorasi, maupun pilihan busana."
  }
];
