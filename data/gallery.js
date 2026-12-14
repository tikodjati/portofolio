/* ============================================================================
 * PHOTO, QUOTE & DESCRIPTION TEMPLATE CONFIGURATION
 * Inspired by https://fathurwithyou.com/en
 *
 * Cara memasang foto & mengganti quote/deskripsi:
 * 1. Simpan file foto ke folder: public/gallery/
 *    (contoh: public/gallery/about-01.webp, public/gallery/figure-01.webp)
 *    Catatan: public/foto.jpg juga sudah tersedia dan siap dipakai di salah satu slot.
 * 2. Ganti `src: null` pada item di bawah dengan path web: `src: "/gallery/nama-file.webp"`
 *    (atau `src: "/foto.jpg"`).
 * 3. Ubah teks `quote` dan `description` (ID & EN) sesuai cerita fotomu.
 * ============================================================================ */

export const ABOUT_CHAPTERS = [
  {
    id: "chapter-observation",
    heading: {
      id: "Saya memperhatikan bagaimana asumsi bekerja di balik sistem.",
      en: "I pay attention to how assumptions behave beneath systems.",
    },
    introQuote: {
      id: "Setiap celah keamanan biasanya berawal dari hal kecil yang dianggap wajar.",
      en: "I watch for the edge cases others expect the runtime to forgive.",
    },
    media: [
      {
        slotId: "ABOUT 01",
        layout: "centered",
        aspect: "16 / 10",
        src: null,
        suggestedFile: "public/gallery/about-01.webp",
        alt: {
          id: "Template foto observasi sistem #01",
          en: "System observation photo template #01",
        },
        quote: {
          id: "[Quote Foto About #01] Sistem yang kuat dibangun dari pengamatan yang tenang sebelum menulis kode.",
          en: "[About Photo Quote #01] Resilient systems start from quiet observation before writing a single line.",
        },
        description: {
          id: "[Deskripsi Foto About #01] Tempatkan foto aktivitas riset, meja kerja lab, atau momen diskusi timmu di sini.",
          en: "[About Photo Description #01] Mount a photo of your security lab, workstation setup, or field study here.",
        },
      },
      {
        slotId: "ABOUT 02",
        layout: "wide-overlay",
        aspect: "21 / 9",
        src: null,
        suggestedFile: "public/gallery/about-02.webp",
        alt: {
          id: "Template foto panorama dengan kutipan overlay #02",
          en: "Wide panoramic photo template with overlay quote #02",
        },
        quote: {
          id: "[Quote Overlay About #02] Saya belajar menguji kegagalan sebelum membangun pertahanan.",
          en: "[About Overlay Quote #02] I learned how systems break before I learned how to defend them.",
        },
        description: {
          id: "[Deskripsi Foto About #02] Foto wide horizontal dengan teks kutipan overlay di sisi kiri.",
          en: "[About Photo Description #02] Wide landscape photograph paired with an editorial overlay quote.",
        },
      },
    ],
    closingQuote: {
      id: "Banyak niat berbeda berbagi dalam satu arsitektur yang sama; keamanan menjaga batasnya tetap jelas.",
      en: "Many assumptions share the same execution space; clarity is what keeps boundaries intact.",
    },
  },
  {
    id: "chapter-craft",
    heading: {
      id: "Saya tidak memulainya dari sekadar menjalankan tools.",
      en: "I didn't start with automation tools.",
    },
    introQuote: {
      id: "Saya memulai dari rasa ingin tahu tentang apa yang terjadi di balik log dan memori.",
      en: "I started with questions about what logs and memory do not say out loud.",
    },
    media: [
      {
        slotId: "ABOUT 03",
        layout: "stagger-left",
        aspect: "16 / 10",
        src: null,
        suggestedFile: "public/gallery/about-03.webp",
        alt: {
          id: "Template foto kiri asimetris #03",
          en: "Left-staggered photo template #03",
        },
        quote: {
          id: "[Quote Foto About #03] Kode dan konfigurasi adalah cara melindungi pengguna yang tidak pernah kita temui.",
          en: "[About Photo Quote #03] Verification became a way to protect users I may never meet.",
        },
        description: {
          id: "[Deskripsi Foto About #03] Slot foto kiri untuk momen eksplorasi jaringan, CTF, atau seminar.",
          en: "[About Photo Description #03] Left-aligned card for lab experiments, CTF nights, or community workshops.",
        },
      },
      {
        slotId: "ABOUT 04",
        layout: "stagger-right",
        aspect: "16 / 10",
        src: null,
        suggestedFile: "public/gallery/about-04.webp",
        alt: {
          id: "Template foto kanan asimetris #04",
          en: "Right-staggered photo template #04",
        },
        quote: {
          id: "[Quote Foto About #04] Sistem yang bersih mengurangi ruang abu-abu bagi penyerang maupun operator.",
          en: "[About Photo Quote #04] Clean boundaries reduce ambiguity for both operators and auditors.",
        },
        description: {
          id: "[Deskripsi Foto About #04] Slot foto kanan yang berpasangan secara asimetris dengan slot #03.",
          en: "[About Photo Description #04] Right-aligned companion card paired asymmetrically with slot #03.",
        },
      },
    ],
    closingQuote: {
      id: "Ketika arsitektur jujur terhadap batasannya, proses audit menjadi jauh lebih terukur.",
      en: "When boundaries stay explicit, verification stops being guesswork.",
    },
  },
  {
    id: "chapter-method",
    heading: {
      id: "Saya berpikir dalam urutan: input, transisi, dan invarian.",
      en: "I think in sequences: inputs, transitions, and invariants.",
    },
    introQuote: {
      id: "Dari pengujian aplikasi web, aturan SIEM Wazuh, hingga audit instruksi Rust di Solana.",
      en: "Across web penetration testing, Wazuh SIEM engineering, and Rust/Solana auditing.",
    },
    media: [
      {
        slotId: "ABOUT 05",
        layout: "wide-overlay",
        aspect: "21 / 9",
        src: null,
        suggestedFile: "public/gallery/about-05.webp",
        alt: {
          id: "Template foto panorama penutup #05",
          en: "Closing panoramic photo template #05",
        },
        quote: {
          id: "[Quote Overlay About #05] Keamanan terbaik bekerja senyap tanpa menghambat langkah pengguna.",
          en: "[About Overlay Quote #05] The best security holds quietly while others keep building.",
        },
        description: {
          id: "[Deskripsi Foto About #05] Slot banner lebar untuk menutup cerita perjalanan belajarmu.",
          en: "[About Photo Description #05] Closing wide banner closing your narrative section.",
        },
      },
    ],
    closingQuote: {
      id: "Saya mencatat tiap eksperimen dengan teliti agar setiap hasil uji dapat diulang dan diverifikasi.",
      en: "I document every check carefully so others can rely on the ground beneath them.",
    },
  },
];

/* Template media proyek untuk bagian "What I built" (bingkai crop-mark 4 sudut).
 * Kunci harus sama persis dengan field `file` pada PROJECTS di data/content.js */
export const PROJECT_MEDIA = {
  "SMB_Enumeration_Tools.py": {
    src: null,
    suggestedFile: "public/gallery/project-smb.webp",
    aspect: "4 / 3",
    alt: {
      id: "Tangkapan layar SMB Enumeration Framework",
      en: "SMB Enumeration Framework screenshot",
    },
    placeholderTitle: "SMB_Enumeration_Tools.py",
    placeholderNote: {
      id: "[Template Foto Proyek #01] Pasang screenshot terminal hasil enumerasi SMB di public/gallery/project-smb.webp",
      en: "[Project Media Template #01] Mount terminal output screenshot at public/gallery/project-smb.webp",
    },
  },
  "WAZUH SIEM & ModSecurity": {
    src: null,
    suggestedFile: "public/gallery/project-soc.webp",
    aspect: "4 / 3",
    alt: {
      id: "Arsitektur dan dashboard Home Lab SOC Wazuh",
      en: "Wazuh SIEM and ModSecurity Home Lab SOC dashboard",
    },
    placeholderTitle: "Wazuh SIEM & ModSecurity",
    placeholderNote: {
      id: "[Template Foto Proyek #02] Pasang foto arsitektur/dashboard Wazuh & alert Telegram di public/gallery/project-soc.webp",
      en: "[Project Media Template #02] Mount Wazuh SIEM topology or Telegram alert view at public/gallery/project-soc.webp",
    },
  },
  "seeker.py": {
    src: null,
    suggestedFile: "public/gallery/project-osint.webp",
    aspect: "16 / 9",
    alt: {
      id: "Tampilan Google Dorking Framework seeker.py",
      en: "Google Dorking Framework preview",
    },
    placeholderTitle: "seeker.py",
    placeholderNote: {
      id: "[Template Foto Proyek #03] Pasang preview skrip atau output dorking OSINT di public/gallery/project-osint.webp",
      en: "[Project Media Template #03] Mount OSINT automation preview at public/gallery/project-osint.webp",
    },
  },
};

/* Template Galeri Masonry "Figures" di bagian bawah halaman utama.
 * Mendukung rasio potret/lanskap campur serta posisi quote di atas ("top") atau bawah ("bottom"). */
export const FIGURES_GALLERY = [
  {
    id: "fig-01",
    slotLabel: "FIG 01",
    aspect: "3 / 4",
    captionPosition: "bottom",
    src: null,
    suggestedFile: "public/gallery/figure-01.webp",
    alt: {
      id: "Template Figure 01 (Potret / 3:4)",
      en: "Figure 01 template (Portrait / 3:4)",
    },
    quote: {
      id: "[Quote Figure 01] Jeda singkat di sela rangkaian riset yang panjang.",
      en: "[Figure 01 Quote] A quiet pause inside a long sequence of exploration.",
    },
    description: {
      id: "[Deskripsi 01] Contoh momen acara komunitas, kompetisi, atau profil dirimu (bisa pakai /foto.jpg).",
      en: "[Description 01] Capture from community events, competitions, or personal portrait (can reuse /foto.jpg).",
    },
  },
  {
    id: "fig-02",
    slotLabel: "FIG 02",
    aspect: "3 / 4",
    captionPosition: "top",
    src: null,
    suggestedFile: "public/gallery/figure-02.webp",
    alt: {
      id: "Template Figure 02 (Potret / 3:4)",
      en: "Figure 02 template (Portrait / 3:4)",
    },
    quote: {
      id: "[Quote Figure 02] Langkah yang diambil di antara jadwal studi dan lab.",
      en: "[Figure 02 Quote] Paths taken between coursework and security labs.",
    },
    description: {
      id: "[Deskripsi 02] Foto suasana kampus, konferensi, atau kegiatan organisasi.",
      en: "[Description 02] Campus walk, conference floor, or organization field moment.",
    },
  },
  {
    id: "fig-03",
    slotLabel: "FIG 03",
    aspect: "16 / 9",
    captionPosition: "top",
    src: null,
    suggestedFile: "public/gallery/figure-03.webp",
    alt: {
      id: "Template Figure 03 (Lanskap / 16:9)",
      en: "Figure 03 template (Landscape / 16:9)",
    },
    quote: {
      id: "[Quote Figure 03] Perangkat yang tertata untuk fokus kerja yang sunyi.",
      en: "[Figure 03 Quote] Tools arranged for quiet, deliberate work.",
    },
    description: {
      id: "[Deskripsi 03] Foto setup meja kerja, catatan terminal, atau buku catatan keamanan.",
      en: "[Description 03] Desk setup, terminal screen, or notebook snapshot.",
    },
  },
  {
    id: "fig-04",
    slotLabel: "FIG 04",
    aspect: "4 / 3",
    captionPosition: "bottom",
    src: null,
    suggestedFile: "public/gallery/figure-04.webp",
    alt: {
      id: "Template Figure 04 (Lanskap / 4:3)",
      en: "Figure 04 template (Landscape / 4:3)",
    },
    quote: {
      id: "[Quote Figure 04] Ritme harian yang diukur dari konsistensi kecil.",
      en: "[Figure 04 Quote] Routine measured in steady, repeatable strides.",
    },
    description: {
      id: "[Deskripsi 04] Momen kolaborasi magang, diskusi teknis, atau sesi debugging.",
      en: "[Description 04] Internship collaboration, whiteboard discussion, or debugging session.",
    },
  },
  {
    id: "fig-05",
    slotLabel: "FIG 05",
    aspect: "4 / 3",
    captionPosition: "bottom",
    src: null,
    suggestedFile: "public/gallery/figure-05.webp",
    alt: {
      id: "Template Figure 05 (Lanskap / 4:3)",
      en: "Figure 05 template (Landscape / 4:3)",
    },
    quote: {
      id: "[Quote Figure 05] Hadir sepenuhnya pada proses tanpa terburu-buru.",
      en: "[Figure 05 Quote] Time held carefully before moving to the next problem.",
    },
    description: {
      id: "[Deskripsi 05] Dokumentasi kegiatan edukasi keamanan siber atau pencapaian sertifikasi.",
      en: "[Description 05] Cybersecurity outreach session or certification milestone moment.",
    },
  },
  {
    id: "fig-06",
    slotLabel: "FIG 06",
    aspect: "3 / 4",
    captionPosition: "bottom",
    src: null,
    suggestedFile: "public/gallery/figure-06.webp",
    alt: {
      id: "Template Figure 06 (Potret / 3:4)",
      en: "Figure 06 template (Portrait / 3:4)",
    },
    quote: {
      id: "[Quote Figure 06] Bingkai yang tersisa sebagai penanda perjalanan belajar.",
      en: "[Figure 06 Quote] A frame that remains as a marker along the way.",
    },
    description: {
      id: "[Deskripsi 06] Foto pribadi pilihan sebagai penutup galeri visual halaman.",
      en: "[Description 06] Closing personal frame to anchor the visual gallery.",
    },
  },
];
