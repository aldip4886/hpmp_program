# Interactive Flip Cards: Proses Penipisan Lapisan Ozon

Komponen interaktif e-learning berbasis Web Standards (HTML5, CSS3 3D Transforms, JavaScript ES Modules) yang mendemonstrasikan 5 tahap berantai penipisan lapisan ozon oleh Bahan Perusak Ozon (BPO/ODS).

Dirancang untuk diintegrasikan secara mulus ke:
- **Articulate Storyline 360** (sebagai Web Object)
- **Articulate Rise 360** (sebagai Embed Block / iFrame)
- **LMS SCORM 1.2 & SCORM 2004** (Moodle, Blackboard, Cornerstone, TalentLMS, Kemenkeu Corpu LMS)
- **Learning Record Store (LRS) xAPI / Tin Can API**

---

## 🌟 Fitur Utama

1. **Visual Edukasi Ilmiah 3D**:
   - Ilustrasi 3D beresolusi tinggi untuk tiap tahap: Emisi BPO/CFC, Naik ke Stratosfer, Fotodisosiasi UV, Reaksi Katalitik Klorin-Ozon ($Cl + O_3$), dan Penipisan Lapisan Ozon.
   - Efek 3D Flip Card realistis dengan akselerasi hardware.
2. **Bilingual Real-Time (ID / EN)**:
   - Penggantian bahasa langsung tanpa memuat ulang halaman (*instant zero-reload*).
   - Seluruh teks, deskripsi, poin kunci ilmiah, dan label UI dikelola secara terpisah melalui `data/content.json`.
3. **Dual Theme (Cosmic Atmospheric Dark / Crisp Light)**:
   - Mode Gelap mencerminkan keindahan atmosfer bumi dan ruang angkasa sesuai referensi visual.
   - Mode Terang bersih dan kontras tinggi untuk fleksibilitas pembelajaran.
4. **Audio Feedback Sintesis (Web Audio API)**:
   - Efek suara *whoosh* saat membalik kartu dan *chime* saat modul selesai dipelajari dibangkitkan secara prosedural (tanpa dependensi file audio eksternal).
5. **Aksesibilitas Penuh (WCAG 2.2 AA)**:
   - Navigasi keyboard (`Tab`, `Enter`, `Spasi`).
   - Indikator fokus yang jelas dan dukungan *prefers-reduced-motion*.
6. **Arsitektur Tracking Netral**:
   - Deteksi otomatis runtime SCORM 1.2 dan SCORM 2004 di window induk/frame.
   - Deteksi otomatis parameter xAPI Tin Can (`endpoint`, `auth`, `actor`).
   - Pelacakan progress, suspend data, dan completion rule (100% setelah 5 kartu dibuka).
   - Mode mandiri (*standalone graceful degradation*) jika dijalankan di luar LMS.

---

## 📁 Struktur Direktori

```text
ozone-flip-cards/
├── index.html                   # Entry point aplikasi
├── README.md                    # Dokumentasi utama
├── LICENSES.md                  # Lisensi & atribusi
├── assets/
│   ├── images/                  # Ilustrasi tahap 1-5 & background atmosfer
│   │   ├── bg-atmosphere.png
│   │   ├── stage-01.png
│   │   ├── stage-02.png
│   │   ├── stage-03.png
│   │   ├── stage-04.png
│   │   └── stage-05.png
│   └── icons/                   # Ikon SVG
├── css/
│   └── app.css                  # Stylesheet 3D, layout responsif, & tema
├── js/
│   ├── app.js                   # Application orchestrator
│   ├── flip-card.js             # Engine flip card, audio synth, progress
│   ├── i18n.js                  # Module penerjemah dinamis
│   ├── theme.js                 # Pengelola tema (dark/light)
│   ├── events.js                # Neutral Event Dispatcher
│   └── tracking/
│       ├── tracking-adapter.js  # Base adapter & debug console
│       ├── scorm-adapter.js     # Adapter SCORM 1.2 & 2004
│       └── xapi-adapter.js      # Adapter xAPI (Tin Can)
├── data/
│   ├── content.json             # Teks konten bilingual
│   └── config.json              # Konfigurasi aplikasi & pelacakan
└── docs/
    ├── integration-storyline.md # Panduan embed Articulate Storyline
    ├── integration-rise.md      # Panduan embed Articulate Rise 360
    ├── integration-lms.md       # Panduan integrasi Moodle / SCORM LMS
    ├── xapi-events.md           # Spesifikasi payload event & statement xAPI
    └── troubleshooting.md       # Pemecahan masalah umum
```

---

## 🚀 Cara Menjalankan

### 1. Menjalankan Langsung di Browser
Buka `index.html` langsung di browser Chrome, Edge, Safari, atau Firefox. Aplikasi dilengkapi dengan data *fallback* otomatis jika dibuka langsung melalui protokol `file:///`.

### 2. Menggunakan Web Server Lokal (Direkomendasikan)
Untuk menguji pemuatan data JSON secara asinkronus:
```bash
# Menggunakan Python
python -m http.server 8080

# Menggunakan Node.js
npx serve .
```
Akses di browser melalui `http://localhost:8080`.

---

## ⚙️ Mengedit Konten

Untuk memperbarui teks, judul, atau menambahkan bahasa baru:
1. Buka file `data/content.json`.
2. Ubah teks pada blok bahasa `id` atau `en`.
3. Simpan file. Perubahan akan langsung tercermin tanpa perlu menyentuh kode JavaScript!
