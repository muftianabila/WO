// Data Paket WO, Add-on, Portofolio, Vendor, Venue, Proyek Pernikahan (Checklist, Timeline, Rundown), & Keuangan
// Pesona Wedding Organizer (@pesonawedding_organizer — One Stop For Your Wedding Solution, Padang)

export const PACKAGE_CATEGORIES = [
  "All-In",
  "Adat/Tradisional",
  "Intimate",
  "Akad Only",
  "WO Only / Hari-H"
];

export const ONE_STOP_DIVISIONS = [
  { key: "dekorasi", label: "Dekorasi & Pelaminan" },
  { key: "attire", label: "Fitting Wardrobe (@pesona_attire)" },
  { key: "makeup", label: "Konfirmasi Makeup (MUA)" },
  { key: "catering", label: "Test Food & Menu Catering" },
  { key: "entertainment", label: "Entertainment & MC" },
  { key: "technicalMeeting", label: "Technical Meeting & Rundown" }
];

export const INITIAL_PORTFOLIO = [
  {
    id: "PF-01",
    title: "Grand Baralek Adat Minang Maroon Gold",
    couple: "Caca & Farid",
    category: "Adat Minang",
    venue: "Adzkia Convention Center (Adzkia CC)",
    pax: "600 Pax",
    date: "November 2026",
    image: "/images/qatalog/jbq_02_minang_maroon_couple_studio.jpg",
    summary: "Pelaminan megah bertema Maroon Gold dengan chandelier kristal, busana @pesona_attire, serta prosesi Tari Pasambahan."
  },
  {
    id: "PF-02",
    title: "Romantic Ivory & Blush Akad Reception",
    couple: "Nadia & Farhan",
    category: "Ballroom",
    venue: "Auditorium UNP Padang",
    pax: "500 Pax",
    date: "Oktober 2026",
    image: "/images/qatalog/jbq_01_akad_blush_studio.jpg",
    summary: "Nuansa lembut dusty blush & ivory lengkap dengan full fresh flowers, live acoustic, dan koordinasi 10 crew WO."
  },
  {
    id: "PF-03",
    title: "Royal Minang Silver & Velvet Reception",
    couple: "Tiara & Hafiz",
    category: "Adat Minang",
    venue: "LPMP / BPMP Sumatera Barat",
    pax: "500 Pax",
    date: "September 2026",
    image: "/images/qatalog/jbq_03_minang_maroon_silver_studio.jpg",
    summary: "Perpaduan suntiang silver modern, dekorasi pelaminan klasik, serta catering khas Minang 500 porsi."
  },
  {
    id: "PF-04",
    title: "Intimate Botanical Garden Party",
    couple: "Putri & Dimas",
    category: "Garden Party",
    venue: "Bapelkes Padang",
    pax: "150 Pax",
    date: "Agustus 2026",
    image: "/images/qatalog/jbq_05_gadih_fuchsia_studio.jpg",
    summary: "Konsep outdoor hangat dengan warm fairy lights, floral arch segar, dan seating arrangement personal."
  },
  {
    id: "PF-05",
    title: "Heritage Black & Gold Ballroom Wedding",
    couple: "Rani & Yoga",
    category: "Ballroom",
    venue: "Gedung Sapta Marga Padang",
    pax: "450 Pax",
    date: "Juli 2026",
    image: "/images/qatalog/jbq_11_minang_black_gold_studio.jpg",
    summary: "Tampilan mewah beludru hitam-emas untuk resepsi malam lengkap dengan dry ice kirab pengantin."
  },
  {
    id: "PF-06",
    title: "Sakral Akad Nikah & Ramah Tamah",
    couple: "Aisyah & Iqbal",
    category: "Akad Nikah",
    venue: "Gedung SMK 2 Padang",
    pax: "120 Pax",
    date: "Juni 2026",
    image: "/images/qatalog/jbq_04_burgundy_detail.jpg",
    summary: "Prosesi akad khidmat dengan meja tiffany, rangkaian bunga hidup, dan dokumentasi sinematik."
  }
];

export const INITIAL_VENDORS = [
  {
    id: "VND-01",
    name: "Pesona Decoration & Pelaminan",
    category: "Dekorasi & Pelaminan",
    instagram: "@pesonawedding_organizer",
    specialty: "Pelaminan Adat Minang, Modern Ballroom, Chandelier & Garden Party",
    status: "In-House"
  },
  {
    id: "VND-02",
    name: "Pesona Attire Wardrobe",
    category: "Wardrobe & Busana",
    instagram: "@pesona_attire",
    specialty: "Kebaya Akad, Baju Adat Minang, Suntiang, Songket & Seragam Keluarga",
    status: "In-House"
  },
  {
    id: "VND-03",
    name: "Pesona Catering Padang",
    category: "Catering",
    instagram: "@pesonawedding_organizer",
    specialty: "Prasmanan Khas Minang & Nusantara, Stall Gubukan, & VIP Table Service",
    status: "In-House"
  },
  {
    id: "VND-04",
    name: "Lany Pertiwi & Partner MUA",
    category: "Makeup Artist (MUA)",
    instagram: "@lanypertiwi.mua",
    specialty: "Flawless Bridal Makeup, Adat Minang Suntiang, & Retouch Resepsi",
    status: "Partner Resmi"
  },
  {
    id: "VND-05",
    name: "Harmoni Padang Entertainment",
    category: "Entertainment & MC",
    instagram: "@pesonawedding_organizer",
    specialty: "MC Bilingual/Adat, Acoustic Band, Tari Pasambahan & Gandang Tambua",
    status: "Partner Resmi"
  },
  {
    id: "VND-06",
    name: "Lensa Kinanti Cinema & Photo",
    category: "Dokumentasi",
    instagram: "@pesonawedding_organizer",
    specialty: "Fotografi Editorial, Video Sinematik, Same Day Edit (SDE) & Photobooth 360",
    status: "Partner Resmi"
  }
];

export const INITIAL_ATTIRES = [
  {
    id: "ATR-01",
    code: "ATR-01",
    name: "Couple Akad Blush Pink & Beskap Ivory",
    category: "Akad Nikah",
    availability: "Paket All-In & Sewa Terpisah",
    image: "/images/qatalog/jbq_01_akad_blush_studio.jpg",
    note: "Kebaya payet pastel dusty pink + veil & beskap ivory pria."
  },
  {
    id: "ATR-02",
    code: "ATR-02",
    name: "Couple Adat Minang Maroon Gold Suntiang",
    category: "Adat Minang",
    availability: "Paket All-In & Sewa Terpisah",
    image: "/images/qatalog/jbq_02_minang_maroon_couple_studio.jpg",
    note: "Beludru maroon sulam benang emas lengkap dengan suntiang & songket."
  },
  {
    id: "ATR-03",
    code: "ATR-03",
    name: "Adat Minang Maroon Silver Tikuluak",
    category: "Adat Minang",
    availability: "Paket All-In & Sewa Terpisah",
    image: "/images/qatalog/jbq_03_minang_maroon_silver_studio.jpg",
    note: "Nuansa maroon silver elegan untuk baralek & prewedding adat."
  },
  {
    id: "ATR-04",
    code: "ATR-04",
    name: "Kurung Basiba Burgundy Keluarga / Orang Tua",
    category: "Seragam Keluarga",
    availability: "Sewa Terpisah / Add-on",
    image: "/images/qatalog/jbq_04_burgundy_detail.jpg",
    note: "Koleksi seragam ibu pengantin, bundo kanduang, & keluarga inti."
  },
  {
    id: "ATR-05",
    code: "ATR-05",
    name: "Gadih Minang Fuchsia Gold Exclusive",
    category: "Adat Minang",
    availability: "Paket All-In & Sewa Terpisah",
    image: "/images/qatalog/jbq_05_gadih_fuchsia_studio.jpg",
    note: "Warna fuchsia cerah berpadu bordir emas & aksesoris lengkap."
  },
  {
    id: "ATR-06",
    code: "ATR-06",
    name: "Royal Minang Black & Gold Velvet",
    category: "Adat Minang",
    availability: "Paket All-In & Sewa Terpisah",
    image: "/images/qatalog/jbq_11_minang_black_gold_studio.jpg",
    note: "Koleksi premium beludru hitam-emas untuk resepsi ballroom malam."
  }
];

export const INITIAL_VENUES = [
  {
    id: "VEN-01",
    name: "Adzkia Convention Center (Adzkia CC)",
    area: "Tarandam / Padang Timur",
    capacity: "500 – 1.000 Pax",
    type: "Indoor Convention Hall",
    recommendedPackage: "WO-01",
    image: "/images/qatalog/jbq_02_minang_maroon_couple_studio.jpg",
    highlights: "Parkir luas, langit-langit tinggi cocok untuk chandelier & pelaminan 10–12 meter."
  },
  {
    id: "VEN-02",
    name: "Auditorium UNP & LPMP Sumbar",
    area: "Air Tawar, Padang Utara",
    capacity: "600 – 1.200 Pax",
    type: "Grand Auditorium",
    recommendedPackage: "WO-02",
    image: "/images/qatalog/jbq_03_minang_maroon_silver_studio.jpg",
    highlights: "Favorit baralek adat Minang skala besar dengan akses ruang VIP keluarga."
  },
  {
    id: "VEN-03",
    name: "Gedung SMK 2 & Gedung Sapta Marga",
    area: "Padang Barat / Pusat Kota",
    capacity: "350 – 600 Pax",
    type: "Gedung Serbaguna",
    recommendedPackage: "WO-03",
    image: "/images/qatalog/jbq_10_couple_red_clean.jpg",
    highlights: "Lokasi strategis di pusat Kota Padang, layout ideal untuk paket All-In hemat."
  },
  {
    id: "VEN-04",
    name: "Bapelkes Padang & Garden Venue",
    area: "Gunung Pangilun, Padang",
    capacity: "100 – 300 Pax",
    type: "Hall & Semi-Outdoor Garden",
    recommendedPackage: "WO-04",
    image: "/images/qatalog/jbq_01_akad_blush_studio.jpg",
    highlights: "Suasana asri & hangat, cocok untuk intimate wedding, akad nikah, maupun garden party."
  }
];

export const INITIAL_PACKAGES = [
  {
    id: "WO-01",
    code: "WO-01",
    name: "All-In Adzkia CC — One Stop Wedding",
    category: "All-In",
    paxLabel: "500 Pax",
    paxCount: 500,
    crewCount: 10,
    eventScope: "Akad Nikah & Resepsi Gedung (Full One Stop Solution)",
    basePrice: 78500000,
    status: "Available",
    isBestSeller: true,
    isNew: false,
    timesBooked: 26,
    description:
      "Paket One Stop Wedding Solution paling diminati untuk resepsi di Gedung Adzkia Convention Center (Adzkia CC) atau ballroom setara di Padang. Sudah mencakup Dekorasi & Pelaminan mewah, Wardrobe @pesona_attire, Makeup, Catering prasmanan 500 pax, Entertainment, Dokumentasi, dan 10 Crew WO.",
    inclusions: [
      {
        group: "Tim WO",
        items: [
          "10 Crew Pesona WO Profesional (Project Officer, Stage Manager, PIC Pengantin, VIP & Lapangan)",
          "Full Planning, Buku Panduan Acara, & 1x Technical Meeting Bersama Keluarga & Vendor"
        ]
      },
      {
        group: "Dekorasi & Pelaminan",
        items: [
          "Pelaminan Grand Modern / Adat 10 Meter + Fresh Flower Mix & Chandelier Accent",
          "Lorong Masuk (Aisle), Backdrop Photobooth, Meja Penerima Tamu, & Lighting Ambience"
        ]
      },
      {
        group: "Wardrobe (@pesona_attire) & Makeup",
        items: [
          "Makeup & Retouch Pengantin (Akad + Resepsi)",
          "2 Pasang Busana Eksklusif koleksi @pesona_attire + Busana 2 Pasang Orang Tua",
          "Busana & Makeup 4 Penerima Tamu / Bridesmaid"
        ]
      },
      {
        group: "Catering",
        items: [
          "Prasmanan 500 Pax (Menu Nusantara / Khas Minang: 6 Menu Utama, Nasi, Buah, Dessert & Minuman)",
          "2 Stall Gubukan Favorit (150 Porsi) + Area Makan VIP Keluarga",
          "Perlengkapan Makan Lengkap & Tim Pramusaji Berseragam"
        ]
      },
      {
        group: "Entertainment & MC",
        items: [
          "MC Profesional Akad & Resepsi",
          "Live Band Acoustic / Keyboardist + Singer & Sound System Standar Gedung"
        ]
      },
      {
        group: "Dokumentasi",
        items: [
          "2 Fotografer & 2 Videografer (Full Day Coverage)",
          "1 Album Kolase Exclusive + Video Highlight Sinematik 3–5 Menit + All Softcopy"
        ]
      }
    ],
    images: [
      "/images/qatalog/jbq_02_minang_maroon_couple_studio.jpg",
      "/images/qatalog/jbq_01_akad_blush_studio.jpg",
      "/images/qatalog/jbq_10_couple_red_clean.jpg"
    ]
  },
  {
    id: "WO-02",
    code: "WO-02",
    name: "Royal Baralek Auditorium UNP / LPMP",
    category: "Adat/Tradisional",
    paxLabel: "600 Pax",
    paxCount: 600,
    crewCount: 12,
    eventScope: "Akad Nikah, Prosesi Adat Minang & Resepsi Auditorium",
    basePrice: 89000000,
    status: "Limited",
    isBestSeller: true,
    isNew: true,
    timesBooked: 21,
    description:
      "Paket unggulan untuk baralek skala besar di Auditorium UNP, LPMP, atau gedung konvensi Padang. Memadukan keagungan prosesi adat Minangkabau (Suntiang/Tikuluak, Tari Pasambahan, Arak-arakan) dengan catering, dekorasi chandelier megah, dan rundown disiplin.",
    inclusions: [
      {
        group: "Tim WO",
        items: [
          "12 Crew Pesona WO Berpengalaman Prosesi Adat Minang & Protokol Niniak Mamak",
          "Penyusunan Master Rundown Adat & Technical Meeting Keluarga"
        ]
      },
      {
        group: "Dekorasi & Pelaminan",
        items: [
          "Pelaminan Adat Minang / Modern Gold-Maroon 10–12 Meter + Chandelier & Lighting Panggung",
          "Dekorasi Foyer Galeri Foto, Karpet Merah, & Area VIP"
        ]
      },
      {
        group: "Wardrobe (@pesona_attire) & Makeup",
        items: [
          "Makeup Anak Daro & Suntiang / Tikuluak Tradisional",
          "Busana Adat Minang Beludru & Songket Couple (@pesona_attire) + 2 Pasang Orang Tua",
          "Busana 6 Pasang Bundo Kanduang / Pendamping Keluarga"
        ]
      },
      {
        group: "Catering",
        items: [
          "Prasmanan 600 Pax Menu Khas Minang (Rendang, Dendeng, Gulai, Sayur, Sambal, Buah & Es)",
          "3 Stall Gubukan (200 Porsi) + Meja Hidangan Khusus Niniak Mamak & VIP"
        ]
      },
      {
        group: "Entertainment & MC",
        items: [
          "MC Adat & Nasional + Tim Tari Pasambahan & Gandang Tambua + Live Music"
        ]
      },
      {
        group: "Dokumentasi",
        items: [
          "2 Fotografer + 2 Videografer + Album Exclusive + Video Highlight"
        ]
      }
    ],
    images: [
      "/images/qatalog/jbq_03_minang_maroon_silver_studio.jpg",
      "/images/qatalog/jbq_06_rumah_gadang_closeup.jpg",
      "/images/qatalog/jbq_11_minang_black_gold_studio.jpg"
    ]
  },
  {
    id: "WO-03",
    code: "WO-03",
    name: "Paket Gedung SMK 2 / Sapta Marga Complete",
    category: "All-In",
    paxLabel: "400 Pax",
    paxCount: 400,
    crewCount: 8,
    eventScope: "Akad Nikah & Resepsi Gedung Pilihan (One Stop)",
    basePrice: 62000000,
    status: "Available",
    isBestSeller: true,
    isNew: false,
    timesBooked: 19,
    description:
      "Solusi praktis dan hemat untuk resepsi di Gedung SMK 2, Gedung Sapta Marga, atau hall sekelasnya di Kota Padang. Seluruh kebutuhan mulai dari dekorasi, busana @pesona_attire, makeup, catering 400 pax, hingga hiburan ditangani dalam satu pintu.",
    inclusions: [
      {
        group: "Tim WO",
        items: [
          "8 Crew Pesona WO Berseragam Lengkap dengan HT",
          "Koordinasi Persiapan H-30, Technical Meeting, & Timekeeper Hari-H"
        ]
      },
      {
        group: "Dekorasi & Pelaminan",
        items: [
          "Pelaminan 6–8 Meter Modern / Adat + Standing Flower & Karpet Jalan",
          "Meja Penerima Tamu, Kotak Ampau, & Dekorasi Meja Akad"
        ]
      },
      {
        group: "Wardrobe (@pesona_attire) & Makeup",
        items: [
          "Makeup Pengantin + Retouch + 2 Pasang Busana Pengantin (@pesona_attire)",
          "Busana 2 Pasang Orang Tua + 2 Penerima Tamu"
        ]
      },
      {
        group: "Catering",
        items: [
          "Prasmanan 400 Pax (5 Menu Utama + Buah + Air Mineral & Softdrink)",
          "1 Stall Gubukan (100 Porsi) + Meja VIP"
        ]
      },
      {
        group: "Entertainment & MC",
        items: [
          "MC Akad & Resepsi + Organ Tunggal / Acoustic Duo + Sound System"
        ]
      },
      {
        group: "Dokumentasi",
        items: [
          "1 Fotografer + 1 Videografer + 1 Album Magnetic + All Softcopy"
        ]
      }
    ],
    images: [
      "/images/qatalog/jbq_10_couple_red_clean.jpg",
      "/images/qatalog/jbq_08_minang_crimson_studio.jpg",
      "/images/qatalog/jbq_09_plum_studio.jpg"
    ]
  },
  {
    id: "WO-04",
    code: "WO-04",
    name: "Intimate Garden Party & Bapelkes",
    category: "Intimate",
    paxLabel: "150 Pax",
    paxCount: 150,
    crewCount: 6,
    eventScope: "Akad & Intimate Garden Party / Venue Bapelkes",
    basePrice: 36500000,
    status: "Available",
    isBestSeller: false,
    isNew: true,
    timesBooked: 14,
    description:
      "Konsep pernikahan hangat & estetik bernuansa outdoor garden party atau hall Bapelkes Padang untuk 150 tamu terdekat. Dilengkapi dekorasi floral segar, warm lighting, wardrobe @pesona_attire, catering intimate, dan live acoustic.",
    inclusions: [
      {
        group: "Tim WO",
        items: [
          "6 Crew Pesona WO + Manajemen RSVP Tamu & Seating Arrangement",
          "Technical Meeting & Final Checklist"
        ]
      },
      {
        group: "Dekorasi & Pelaminan",
        items: [
          "Backdrop Garden Minimalis 4–5 Meter + Fresh Floral & Warm Fairy Lights",
          "Table Centerpiece 15 Meja Tamu + Welcome Sign Akrilik"
        ]
      },
      {
        group: "Wardrobe (@pesona_attire) & Makeup",
        items: [
          "Makeup Flawless Pengantin + 1 Pasang Kebaya Modern / Gown Ivory (@pesona_attire)"
        ]
      },
      {
        group: "Catering",
        items: [
          "Buffet Intimate 150 Pax + Coffee Break / Dessert Corner"
        ]
      },
      {
        group: "Entertainment & MC",
        items: [
          "MC Warm Intimate Style + Solo Violin / Acoustic Duo"
        ]
      },
      {
        group: "Dokumentasi",
        items: [
          "1 Fotografer + 1 Videografer Editorial + Highlight Video 3 Menit"
        ]
      }
    ],
    images: [
      "/images/qatalog/jbq_01_akad_blush_studio.jpg",
      "/images/qatalog/jbq_01_detail_crop.jpg",
      "/images/qatalog/post_02_akad_blush_couple.jpg"
    ]
  },
  {
    id: "WO-05",
    code: "WO-05",
    name: "Sakral Akad Nikah Complete + Attire",
    category: "Akad Only",
    paxLabel: "100 Pax",
    paxCount: 100,
    crewCount: 5,
    eventScope: "Prosesi Ijab Kabul, Dekorasi Akad & Ramah Tamah",
    basePrice: 19500000,
    status: "Available",
    isBestSeller: false,
    isNew: false,
    timesBooked: 22,
    description:
      "Paket khusus prosesi akad nikah yang khidmat dan tertata rapi di masjid, rumah, atau function room. Sudah termasuk dekorasi meja akad, busana akad @pesona_attire, makeup, snack/nasi kotak 100 pax, dokumentasi, dan 5 crew WO.",
    inclusions: [
      {
        group: "Tim WO",
        items: [
          "5 Crew Pesona WO (Koordinasi KUA/Penghulu, Saksi, Mahar & Seserahan)",
          "Briefing Keluarga Inti & Rundown Akad"
        ]
      },
      {
        group: "Dekorasi & Pelaminan",
        items: [
          "Backdrop Akad 3–4 Meter + Meja & 6 Kursi Tiffany Akad + Bunga Meja Segar"
        ]
      },
      {
        group: "Wardrobe (@pesona_attire) & Makeup",
        items: [
          "Makeup Akad Pengantin + 1 Pasang Busana Akad Couple koleksi @pesona_attire"
        ]
      },
      {
        group: "Catering",
        items: [
          "Paket Ramah Tamah / Prasmanan Ringan 100 Pax (atau Snack Box Premium)"
        ]
      },
      {
        group: "Entertainment & MC",
        items: [
          "MC Khusus Prosesi Akad Nikah & Sungkeman + Sound Portable"
        ]
      },
      {
        group: "Dokumentasi",
        items: [
          "1 Fotografer + 1 Videografer (4 Jam) + Video Reels Akad 60 Detik"
        ]
      }
    ],
    images: [
      "/images/qatalog/jbq_04_burgundy_detail.jpg",
      "/images/qatalog/jbq_05_gadih_fuchsia_studio.jpg",
      "/images/qatalog/jbq_07_minang_espresso_studio.jpg"
    ]
  },
  {
    id: "WO-06",
    code: "WO-06",
    name: "WO Only — Koordinasi & Eksekusi Hari-H",
    category: "WO Only / Hari-H",
    paxLabel: "300–600 Pax",
    paxCount: 400,
    crewCount: 8,
    eventScope: "Koordinasi Vendor Eksternal & Eksekusi Hari-H",
    basePrice: 12500000,
    status: "Available",
    isBestSeller: true,
    isNew: false,
    timesBooked: 31,
    description:
      "Sudah memiliki vendor dekorasi, catering, atau dokumentasi pilihan sendiri? Serahkan seluruh penyusunan rundown, Technical Meeting, pengawasan porsi catering, hingga eksekusi lapangan Hari-H kepada tim profesional Pesona WO.",
    inclusions: [
      {
        group: "Tim WO",
        items: [
          "8 Crew Pesona WO Berseragam Lengkap dengan HT (Handy Talky)",
          "Pendampingan H-30, Audit Kontrak Vendor, & 1x Technical Meeting",
          "Master Rundown, Cue Card MC, Handling Kotak Ampau & Buku Tamu"
        ]
      },
      {
        group: "Dekorasi & Pelaminan",
        items: [
          "Supervisi Loading & Cek Kesesuaian Layout Vendor Dekorasi Pilihan Klien"
        ]
      },
      {
        group: "Wardrobe (@pesona_attire) & Makeup",
        items: [
          "Pengaturan Call-Time MUA, Retouch, & Pendampingan Ganti Busana (Bisa tambah sewa @pesona_attire)"
        ]
      },
      {
        group: "Catering",
        items: [
          "Kontrol Porsi Buffet, Buffer VIP Keluarga, & Flow Antrean Tamu Bersama Vendor Catering"
        ]
      },
      {
        group: "Entertainment & MC",
        items: [
          "Briefing Rundown & Cue Acara untuk MC serta Tim Hiburan Pilihan Klien"
        ]
      },
      {
        group: "Dokumentasi",
        items: [
          "Pengaturan List Foto Keluarga & Sesi Beauty Shoot Bersama Fotografer"
        ]
      }
    ],
    images: [
      "/images/qatalog/jbq_08_minang_crimson_studio.jpg",
      "/images/qatalog/jbq_09_plum_studio.jpg",
      "/images/qatalog/jbq_10_couple_red_detail.jpg"
    ]
  }
];

export const INITIAL_ADDONS = [
  {
    id: "ADD-01",
    name: "Tambahan Catering Prasmanan (+100 Pax)",
    price: 8500000,
    description: "Penambahan 100 porsi prasmanan menu utama lengkap + pramusaji."
  },
  {
    id: "ADD-02",
    name: "Upgrade Wardrobe Keluarga (@pesona_attire — 4 Pasang)",
    price: 3500000,
    description: "Tambahan sewa seragam kebaya / beskap keluarga dari koleksi @pesona_attire."
  },
  {
    id: "ADD-03",
    name: "Photobooth 360 / Unlimited Print (3 Jam)",
    price: 3500000,
    description: "Booth cetak instan 4R unlimited + properti lucu & operator."
  },
  {
    id: "ADD-04",
    name: "Live Streaming Multi-Cam (YouTube / Zoom)",
    price: 2500000,
    description: "2 kamera HD + operator & audio mixer untuk keluarga luar kota."
  },
  {
    id: "ADD-05",
    name: "Upgrade Dekorasi Full Fresh Flowers + Chandelier",
    price: 6500000,
    description: "Penambahan rangkaian bunga hidup impor & lampu gantung kristal."
  },
  {
    id: "ADD-06",
    name: "Handling Malam Bainai / Pengajian (H-1)",
    price: 2750000,
    description: "4 Crew Pesona WO + penyusunan rundown khusus acara H-1 di rumah."
  }
];

export function createDefaultProjectTimeline() {
  return [
    { id: "TL-1", phase: "H-90", title: "Lock Date, DP & Konsep Tema Acara", pic: "Project Officer", status: "Selesai" },
    { id: "TL-2", phase: "H-60", title: "Survei Venue & Finalisasi Layout Dekorasi", pic: "Tim Dekorasi", status: "Berjalan" },
    { id: "TL-3", phase: "H-30", title: "Fitting Busana (@pesona_attire) & Test Food Catering", pic: "PIC Wardrobe & Catering", status: "Belum" },
    { id: "TL-4", phase: "H-14", title: "Technical Meeting All Vendor & Pelunasan Akhir", pic: "Project Officer", status: "Belum" },
    { id: "TL-5", phase: "H-1", title: "Loading Dekorasi, Cek Sound & Gladi Bersih", pic: "Stage Manager", status: "Belum" },
    { id: "TL-6", phase: "Hari-H", title: "Eksekusi Akad, Prosesi Adat & Resepsi", pic: "All Crew WO", status: "Belum" }
  ];
}

export function createDefaultProjectRundown() {
  return [
    { id: "RD-1", time: "05:30 - 07:30", activity: "Makeup Pengantin & Keluarga + Preparation Busana", pic: "PIC Pengantin & MUA", note: "Cek melati/suntiang & sarapan pengantin" },
    { id: "RD-2", time: "08:00 - 09:30", activity: "Prosesi Akad Nikah & Foto Buku Nikah", pic: "Project Officer & MC", note: "Koordinasi Penghulu KUA, saksi, & mahar" },
    { id: "RD-3", time: "09:30 - 10:30", activity: "Retouch Makeup, Ganti Busana Resepsi & Beauty Shoot", pic: "PIC Pengantin & Dokumentasi", note: "Briefing barisan keluarga inti" },
    { id: "RD-4", time: "10:30 - 11:00", activity: "Kirab Pengantin & Tari Pasambahan Menuju Pelaminan", pic: "Stage Manager & Entertainment", note: "Cek audio & cue lighting/dry ice" },
    { id: "RD-5", time: "11:00 - 14:30", activity: "Resepsi, Ramah Tamah, Catering & Sesi Foto VIP/Tamu", pic: "All Crew WO & Catering", note: "Pantau buffer VIP & stok gubukan" },
    { id: "RD-6", time: "14:30 - 15:30", activity: "Penutupan Acara, Serah Terima Kotak Ampau & Clear Area", pic: "Project Officer", note: "Serahkan inventaris & kotak ampau ke PIC keluarga" }
  ];
}

export function createDefaultProjectVendors(prefs = {}) {
  const attireChoice = prefs.attireName || 'Menunggu Fitting @pesona_attire';
  const attireSource = prefs.attireSource || 'In-House';
  const muaChoice = prefs.muaName || 'Lany Pertiwi & Partner MUA';
  const muaSource = prefs.muaSource || 'Partner WO';
  const photoChoice = prefs.photoName || 'Lensa Kinanti Cinema & Photo';
  const photoSource = prefs.photoSource || 'Partner WO';

  return [
    {
      id: 'PV-1',
      division: 'Dekorasi & Pelaminan',
      vendorName: 'Pesona Decoration & Pelaminan',
      source: 'In-House',
      contact: '6282384046861',
      status: 'Belum',
      note: 'Layout pelaminan & bunga segar'
    },
    {
      id: 'PV-2',
      division: 'Wardrobe (@pesona_attire)',
      vendorName: attireChoice,
      source: attireSource,
      contact: '6282384046861',
      status: 'Belum',
      note: 'Busana pengantin & keluarga'
    },
    {
      id: 'PV-3',
      division: 'Makeup Artist (MUA)',
      vendorName: muaChoice,
      source: muaSource,
      contact: '',
      status: 'Belum',
      note: 'Makeup akad, resepsi & retouch'
    },
    {
      id: 'PV-4',
      division: 'Dokumentasi (Foto & Video)',
      vendorName: photoChoice,
      source: photoSource,
      contact: '',
      status: 'Belum',
      note: 'Liputan foto, video & album'
    },
    {
      id: 'PV-5',
      division: 'Catering',
      vendorName: 'Pesona Catering Padang',
      source: 'In-House',
      contact: '6282384046861',
      status: 'Belum',
      note: 'Prasmanan & gubukan sesuai pax'
    },
    {
      id: 'PV-6',
      division: 'Entertainment & MC',
      vendorName: 'Harmoni Padang Entertainment',
      source: 'Partner WO',
      contact: '',
      status: 'Belum',
      note: 'MC, live music & tari adat'
    }
  ];
}

export function createDefaultProjectTasks() {
  return [
    { id: "TSK-1", title: "Finalisasi desain pelaminan 3D & warna bunga", division: "Dekorasi", pic: "Tim Dekor", done: false },
    { id: "TSK-2", title: "Fitting kebaya/busana adat pengantin & orang tua", division: "Wardrobe", pic: "Tim @pesona_attire", done: false },
    { id: "TSK-3", title: "Konfirmasi jadwal call-time MUA & retouch", division: "Makeup", pic: "PIC Pengantin", done: false },
    { id: "TSK-4", title: "Test food & kunci daftar menu prasmanan + gubukan", division: "Catering", pic: "PIC Catering", done: false },
    { id: "TSK-5", title: "Konfirmasi playlist band, MC, & Tari Pasambahan", division: "Entertainment", pic: "Stage Manager", done: false },
    { id: "TSK-6", title: "Distribusi Buku Panduan & Rundown ke seluruh vendor", division: "Tim WO", pic: "Project Officer", done: false }
  ];
}

export const INITIAL_BOOKINGS = [
  {
    id: "BKG-201",
    coupleName: "Nadia & Farhan",
    eventDate: "2026-12-19",
    packageId: "WO-01",
    packageCode: "WO-01",
    packageName: "All-In Adzkia CC — One Stop Wedding",
    venue: "Adzkia Convention Center (Adzkia CC), Padang",
    clientWhatsapp: "6281267891101",
    status: "Lunas",
    projectOfficer: "Sri Ayu Andhini",
    totalContract: 82000000,
    notes: "Tema Champagne & Ivory, tambahan Photobooth 360.",
    checklist: {
      dekorasi: true,
      attire: true,
      makeup: true,
      catering: true,
      entertainment: true,
      technicalMeeting: true
    },
    tasks: [
      { id: "TSK-1", title: "Finalisasi desain pelaminan 10m & chandelier", division: "Dekorasi", pic: "Tim Dekor", done: true },
      { id: "TSK-2", title: "Fitting 2 pasang busana @pesona_attire & orang tua", division: "Wardrobe", pic: "Tim Attire", done: true },
      { id: "TSK-3", title: "Konfirmasi call-time MUA jam 05.00 WIB", division: "Makeup", pic: "PIC Pengantin", done: true },
      { id: "TSK-4", title: "Test food 500 pax & 2 gubukan (Sate + Bakso)", division: "Catering", pic: "PIC Catering", done: true },
      { id: "TSK-5", title: "Technical Meeting bersama keluarga & all vendor", division: "Tim WO", pic: "Andhini", done: true },
      { id: "TSK-6", title: "Loading dekorasi & gladi bersih H-1 di Adzkia CC", division: "Tim WO", pic: "Stage Manager", done: false }
    ],
    timeline: [
      { id: "TL-1", phase: "H-90", title: "Lock Date, DP & Konsep Tema Champagne-Ivory", pic: "Andhini (PO)", status: "Selesai" },
      { id: "TL-2", phase: "H-60", title: "Survei Adzkia CC & Layout Pelaminan 10m", pic: "Tim Dekorasi", status: "Selesai" },
      { id: "TL-3", phase: "H-30", title: "Fitting @pesona_attire & Test Food 500 Pax", pic: "PIC Attire & Catering", status: "Selesai" },
      { id: "TL-4", phase: "H-14", title: "Technical Meeting All Vendor & Pelunasan Akhir", pic: "Andhini (PO)", status: "Selesai" },
      { id: "TL-5", phase: "H-1", title: "Loading Dekorasi & Gladi Bersih Adzkia CC", pic: "Stage Manager", status: "Berjalan" },
      { id: "TL-6", phase: "Hari-H", title: "Eksekusi Akad & Resepsi Adzkia CC", pic: "10 Crew Pesona WO", status: "Belum" }
    ],
    assignedVendors: [
      { id: "PV-1", division: "Dekorasi & Pelaminan", vendorName: "Pesona Decoration (Pelaminan 10m Champagne)", source: "In-House", contact: "6282384046861", status: "Confirmed", note: "Chandelier + fresh flower" },
      { id: "PV-2", division: "Wardrobe (@pesona_attire)", vendorName: "ATR-01 — Couple Akad Blush & Beskap Ivory", source: "In-House", contact: "6282384046861", status: "Confirmed", note: "Sudah fitting akhir" },
      { id: "PV-3", division: "Makeup Artist (MUA)", vendorName: "Lany Pertiwi & Partner MUA", source: "Partner WO", contact: "6282384046861", status: "Confirmed", note: "Call-time 05.00 WIB" },
      { id: "PV-4", division: "Dokumentasi (Foto & Video)", vendorName: "Lensa Kinanti Cinema & Photo", source: "Partner WO", contact: "6282384046861", status: "Confirmed", note: "2 Foto + 2 Video + Photobooth 360" },
      { id: "PV-5", division: "Catering", vendorName: "Pesona Catering Padang (500 Pax)", source: "In-House", contact: "6282384046861", status: "Confirmed", note: "2 stall gubukan (Sate & Bakso)" },
      { id: "PV-6", division: "Entertainment & MC", vendorName: "Harmoni Padang Entertainment", source: "Partner WO", contact: "6282384046861", status: "Confirmed", note: "MC Bilingual + Acoustic Band" }
    ],
    rundown: createDefaultProjectRundown()
  },
  {
    id: "BKG-202",
    coupleName: "Aulia & Reza",
    eventDate: "2026-12-26",
    packageId: "WO-02",
    packageCode: "WO-02",
    packageName: "Royal Baralek Auditorium UNP / LPMP",
    venue: "Auditorium UNP, Padang",
    clientWhatsapp: "6281374552202",
    status: "DP",
    projectOfficer: "Rahma (Senior Planner)",
    totalContract: 91500000,
    notes: "Suntiang Maroon Gold (@pesona_attire), tambahan Live Streaming. TM 18 Des 2026.",
    checklist: {
      dekorasi: true,
      attire: true,
      makeup: true,
      catering: false,
      entertainment: true,
      technicalMeeting: false
    },
    tasks: [
      { id: "TSK-1", title: "Approval pelaminan Adat Minang Maroon Gold 12m", division: "Dekorasi", pic: "Tim Dekor", done: true },
      { id: "TSK-2", title: "Fitting busana anak daro, marapulai & 6 pasang bundo kanduang", division: "Wardrobe", pic: "Tim @pesona_attire", done: true },
      { id: "TSK-3", title: "Konfirmasi jadwal test food 600 pax menu Minang", division: "Catering", pic: "PIC Catering", done: false },
      { id: "TSK-4", title: "Konfirmasi tim Tari Pasambahan & Gandang Tambua", division: "Entertainment", pic: "Stage Manager", done: true },
      { id: "TSK-5", title: "Technical Meeting & koordinasi Niniak Mamak (18 Des)", division: "Tim WO", pic: "Rahma", done: false }
    ],
    timeline: [
      { id: "TL-1", phase: "H-90", title: "Lock Date & DP 30% Auditorium UNP", pic: "Rahma (PO)", status: "Selesai" },
      { id: "TL-2", phase: "H-60", title: "Layout Pelaminan & Protokol Niniak Mamak", pic: "Tim Dekorasi", status: "Selesai" },
      { id: "TL-3", phase: "H-30", title: "Fitting @pesona_attire & Test Food 600 Pax", pic: "PIC Wardrobe & Catering", status: "Berjalan" },
      { id: "TL-4", phase: "H-14", title: "Technical Meeting (18 Des) & Pelunasan Akhir", pic: "Rahma (PO)", status: "Belum" },
      { id: "TL-5", phase: "H-1", title: "Loading Dekorasi & Cek Sound Auditorium UNP", pic: "Stage Manager", status: "Belum" },
      { id: "TL-6", phase: "Hari-H", title: "Eksekusi Akad, Arak-arakan & Baralek Gadang", pic: "12 Crew Pesona WO", status: "Belum" }
    ],
    assignedVendors: [
      { id: "PV-1", division: "Dekorasi & Pelaminan", vendorName: "Pesona Decoration (Adat Minang 12m)", source: "In-House", contact: "6282384046861", status: "Confirmed", note: "Maroon Gold + Gonjong" },
      { id: "PV-2", division: "Wardrobe (@pesona_attire)", vendorName: "ATR-02 — Couple Adat Minang Maroon Gold", source: "In-House", contact: "6282384046861", status: "Confirmed", note: "Termasuk 6 pasang Bundo Kanduang" },
      { id: "PV-3", division: "Makeup Artist (MUA)", vendorName: "Lany Pertiwi & Partner MUA", source: "Partner WO", contact: "6282384046861", status: "DP Vendor", note: "Suntiang tradisional + retouch" },
      { id: "PV-4", division: "Dokumentasi (Foto & Video)", vendorName: "Studio Foto Pilihan Klien (Vendor Luar)", source: "Vendor Luar Klien", contact: "6281374552202", status: "Confirmed", note: "Sudah masuk grup koordinasi TM 18 Des" },
      { id: "PV-5", division: "Catering", vendorName: "Pesona Catering Padang (600 Pax)", source: "In-House", contact: "6282384046861", status: "DP Vendor", note: "Menunggu jadwal test food" },
      { id: "PV-6", division: "Entertainment & MC", vendorName: "Harmoni Padang (Tari Pasambahan & Tambua)", source: "Partner WO", contact: "6282384046861", status: "Confirmed", note: "Tim tari & MC Adat" }
    ],
    rundown: createDefaultProjectRundown()
  },
  {
    id: "BKG-203",
    coupleName: "Dinda & Kevin",
    eventDate: "2027-01-09",
    packageId: "WO-04",
    packageCode: "WO-04",
    packageName: "Intimate Garden Party & Bapelkes",
    venue: "Bapelkes Padang Garden Hall",
    clientWhatsapp: "6285263119903",
    status: "DP",
    projectOfficer: "Sri Ayu Andhini",
    totalContract: 36500000,
    notes: "150 tamu undangan, konsep garden party sage-ivory.",
    checklist: {
      dekorasi: true,
      attire: false,
      makeup: true,
      catering: false,
      entertainment: false,
      technicalMeeting: false
    },
    tasks: createDefaultProjectTasks().map((t, i) => ({ ...t, done: i === 0 || i === 2 })),
    timeline: createDefaultProjectTimeline(),
    assignedVendors: createDefaultProjectVendors({ attireName: "ATR-01 — Kebaya Garden Ivory" }),
    rundown: createDefaultProjectRundown()
  },
  {
    id: "BKG-204",
    coupleName: "Salsabila & Arif",
    eventDate: "2027-01-24",
    packageId: "WO-03",
    packageCode: "WO-03",
    packageName: "Paket Gedung SMK 2 / Sapta Marga Complete",
    venue: "Gedung SMK 2 Padang",
    clientWhatsapp: "6282170084404",
    status: "Prospek",
    projectOfficer: "Tim Planner",
    totalContract: 62000000,
    notes: "Pengajuan dari web, menunggu konfirmasi jadwal konsultasi 1-on-1 & DP.",
    checklist: {
      dekorasi: false,
      attire: false,
      makeup: false,
      catering: false,
      entertainment: false,
      technicalMeeting: false
    },
    tasks: createDefaultProjectTasks(),
    timeline: createDefaultProjectTimeline().map((t) => ({ ...t, status: "Belum" })),
    assignedVendors: createDefaultProjectVendors(),
    rundown: createDefaultProjectRundown()
  },
  {
    id: "BKG-200",
    coupleName: "Riska & Dimas",
    eventDate: "2026-12-05",
    packageId: "WO-05",
    packageCode: "WO-05",
    packageName: "Sakral Akad Nikah Complete + Attire",
    venue: "Masjid Raya Sumatera Barat",
    clientWhatsapp: "6281277013300",
    status: "Selesai",
    projectOfficer: "Rahma (Senior Planner)",
    totalContract: 19500000,
    notes: "Acara berjalan lancar dan tepat waktu.",
    checklist: {
      dekorasi: true,
      attire: true,
      makeup: true,
      catering: true,
      entertainment: true,
      technicalMeeting: true
    },
    tasks: createDefaultProjectTasks().map((t) => ({ ...t, done: true })),
    timeline: createDefaultProjectTimeline().map((t) => ({ ...t, status: "Selesai" })),
    assignedVendors: createDefaultProjectVendors({ attireName: "ATR-01 — Busana Akad Complete" }).map((v) => ({ ...v, status: "Confirmed" })),
    rundown: createDefaultProjectRundown()
  }
];

export const INITIAL_FINANCE_ENTRIES = [
  {
    id: "FIN-301",
    type: "income",
    date: "2026-12-05",
    bookingId: "BKG-200",
    packageId: "WO-05",
    packageCode: "WO-05",
    packageName: "Sakral Akad Nikah Complete + Attire",
    coupleName: "Riska & Dimas",
    eventDate: "2026-12-05",
    category: "Pelunasan",
    basePrice: 19500000,
    addonAmount: 0,
    amount: 19500000,
    note: "Total pembayaran DP + Pelunasan acara akad nikah."
  },
  {
    id: "FIN-302",
    type: "expense",
    date: "2026-12-06",
    bookingId: "BKG-200",
    packageId: "WO-05",
    packageCode: "WO-05",
    packageName: "Sakral Akad Nikah Complete + Attire",
    coupleName: "Riska & Dimas",
    eventDate: "2026-12-05",
    category: "Vendor Dekor & MUA",
    amount: 7200000,
    note: "Biaya dekorasi akad, bunga segar, & MUA pengantin."
  },
  {
    id: "FIN-303",
    type: "expense",
    date: "2026-12-06",
    bookingId: "BKG-200",
    packageId: "WO-05",
    packageCode: "WO-05",
    packageName: "Sakral Akad Nikah Complete + Attire",
    coupleName: "Riska & Dimas",
    eventDate: "2026-12-05",
    category: "Vendor Catering",
    amount: 3500000,
    note: "Catering ramah tamah 100 pax."
  },
  {
    id: "FIN-304",
    type: "expense",
    date: "2026-12-06",
    bookingId: "BKG-200",
    packageId: "WO-05",
    packageCode: "WO-05",
    packageName: "Sakral Akad Nikah Complete + Attire",
    coupleName: "Riska & Dimas",
    eventDate: "2026-12-05",
    category: "Fee Crew WO",
    amount: 1750000,
    note: "Fee 5 crew WO lapangan + konsumsi kru."
  },
  {
    id: "FIN-305",
    type: "income",
    date: "2026-12-02",
    bookingId: "BKG-201",
    packageId: "WO-01",
    packageCode: "WO-01",
    packageName: "All-In Adzkia CC — One Stop Wedding",
    coupleName: "Nadia & Farhan",
    eventDate: "2026-12-19",
    category: "DP",
    basePrice: 78500000,
    addonAmount: 3500000,
    amount: 30000000,
    note: "DP Lock Date Adzkia CC."
  },
  {
    id: "FIN-306",
    type: "income",
    date: "2026-12-08",
    bookingId: "BKG-201",
    packageId: "WO-01",
    packageCode: "WO-01",
    packageName: "All-In Adzkia CC — One Stop Wedding",
    coupleName: "Nadia & Farhan",
    eventDate: "2026-12-19",
    category: "Pelunasan",
    basePrice: 78500000,
    addonAmount: 3500000,
    amount: 52000000,
    note: "Pelunasan akhir + add-on Photobooth 360."
  },
  {
    id: "FIN-307",
    type: "expense",
    date: "2026-12-09",
    bookingId: "BKG-201",
    packageId: "WO-01",
    packageCode: "WO-01",
    packageName: "All-In Adzkia CC — One Stop Wedding",
    coupleName: "Nadia & Farhan",
    eventDate: "2026-12-19",
    category: "Vendor Catering",
    amount: 28500000,
    note: "Pembayaran Catering 500 pax + 2 gubukan."
  },
  {
    id: "FIN-308",
    type: "expense",
    date: "2026-12-09",
    bookingId: "BKG-201",
    packageId: "WO-01",
    packageCode: "WO-01",
    packageName: "All-In Adzkia CC — One Stop Wedding",
    coupleName: "Nadia & Farhan",
    eventDate: "2026-12-19",
    category: "Vendor Dekor & MUA",
    amount: 21500000,
    note: "Pelaminan 10m, bunga segar, MUA, & dokumentasi."
  },
  {
    id: "FIN-309",
    type: "income",
    date: "2026-12-10",
    bookingId: "BKG-202",
    packageId: "WO-02",
    packageCode: "WO-02",
    packageName: "Royal Baralek Auditorium UNP / LPMP",
    coupleName: "Aulia & Reza",
    eventDate: "2026-12-26",
    category: "DP",
    basePrice: 89000000,
    addonAmount: 2500000,
    amount: 27500000,
    note: "DP 30% Lock Date Auditorium UNP + Live Streaming."
  },
  {
    id: "FIN-310",
    type: "income",
    date: "2026-12-11",
    bookingId: "BKG-203",
    packageId: "WO-04",
    packageCode: "WO-04",
    packageName: "Intimate Garden Party & Bapelkes",
    coupleName: "Dinda & Kevin",
    eventDate: "2027-01-09",
    category: "DP",
    basePrice: 36500000,
    addonAmount: 0,
    amount: 11000000,
    note: "DP 30% Lock Date Garden Party Bapelkes."
  },
  {
    id: "FIN-311",
    type: "expense",
    date: "2026-12-11",
    bookingId: "",
    packageId: "",
    packageCode: "OPS",
    packageName: "Operasional Kantor",
    coupleName: "Umum / Kantor",
    eventDate: "",
    category: "Operasional Kantor",
    amount: 1850000,
    note: "Biaya iklan Meta Ads mingguan, baterai HT, & cetak buku panduan."
  }
];
