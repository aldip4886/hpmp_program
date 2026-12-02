# BPO di Sekitar Kita — Interactive House Systems & Refrigerants Hotspot

Modul pembelajaran e-Learning interaktif berbasis HTML5 Image Hotspot & Floating Callouts untuk materi **"BPO di Sekitar Kita" (Bahan Perusak Ozon & HFC pada Sistem Rumah Tangga & Peralatan)**.  
Dikembangkan untuk program **Knowledge Management e-Learning Green Customs**, Kementerian Keuangan Republik Indonesia.

---

## 🌟 Fitur Utama

1. **Sistem Floating Callout Cards & Pin Peralatan:**
   - Visual potongan rumah modern (*architectural cross-section*) memperlihatkan 6 zona ruangan:
     - **Ruang Tamu (Lantai 2)**: AC (Air Conditioner)
     - **Loteng / Atap Bangunan**: Foam / Insulasi (Roof Sandwich Insulation)
     - **Dapur (Lantai 1)**: Kulkas (Refrigerator)
     - **Kamar Mandi / Meja Rias**: Aerosol (Spray Cans)
     - **Lorong & Tangga**: Pemadam Kebakaran (Fire Extinguisher)
     - **Ruang Utilitas / Basement**: Sistem Refrigerasi & Pompa Kalor
   - Garis penghubung dinamis (*dynamic SVG leader lines*) menghubungkan titik pin target ke kartu callout terapung.
   - Kartu callout dilengkapi lensa pembesar (*magnifying circular lens*), nama sistem, fungsi, dan tag refrigeran.

2. **Desain Sistem Terpadu Kemenkeu & Green Customs:**
   - Menggunakan warna korporat Kemenkeu: *Deep Blue* (`#0B2A4A`), *Warm Gold* (`#D6AD55`), *Atmospheric Cyan* (`#36C5E8`), dan *Customs Teal* (`#27AFA3`).
   - Sesuai standar WCAG 2.2 AA.

3. **Bilingual Penuh (ID & EN):**
   - Mendukung pergantian bahasa langsung (*on-the-fly*) antara **Bahasa Indonesia** dan **English** tanpa memuat ulang halaman (*zero page reload*).

4. **Tema Gelap & Terang (Dark / Light Mode):**
   - Mendukung mode gelap (standar) dan mode terang berkontras tinggi.

5. **Efek Suara Sintetis (Web Audio API):**
   - Efek suara klik, pembukaan modal, dan *fanfare chord* saat seluruh sistem selesai dijelajahi tanpa memerlukan file audio eksternal.

6. **Integrasi LMS & Learning Analytics:**
   - **SCORM 1.2 & SCORM 2004:** Auto-discovery API runtime pada iframe/parent window; melaporkan status `completed` ketika seluruh 6 sistem telah dibuka.
   - **xAPI (Tin Can):** Menghasilkan ADL/xAPI statement untuk event inisialisasi, interaksi objek, dan penyelesaian aktivitas.

---

## 📁 Struktur Direktori

```text
bpo-hotspot/
├── index.html                  # Entry point utama aplikasi
├── README.md                   # Dokumentasi instalasi dan operasional
├── LICENSES.md                 # Lisensi dan atribusi
├── assets/
│   ├── images/
│   │   ├── house-showcase.webp # Base scene potongan rumah 3:2 bersih
│   │   ├── house-showcase.png  # Fallback image PNG
│   │   └── hotspot-thumbnails/ # Circular lens thumbnail untuk setiap sistem
│   └── icons/                  # SVG vector icons untuk dock & modal header
├── css/
│   ├── tokens.css              # Variabel tema, warna, dan token desain
│   ├── app.css                 # Layout responsive & floating callout cards
│   └── modal.css               # Desain dialog card glassmorphism 3D
├── js/
│   ├── app.js                  # Bootstrap coordinator
│   ├── hotspot-engine.js       # Engine rendering pins, lines, callouts & dock
│   ├── modal.js                # Dialog manager & keyboard trapping
│   ├── i18n.js                 # Manager bahasa bilingual
│   ├── theme.js                # Manager tema gelap / terang
│   ├── progress.js             # Tracking progres eksplorasi
│   ├── sound.js                # Web Audio API synthesizer
│   ├── events.js               # Event bus dispatcher
│   └── tracking/
│       ├── tracking-adapter.js # Master coordinator tracking
│       ├── scorm-adapter.js    # Adapter SCORM 1.2 / 2004
│       └── xapi-adapter.js     # Adapter xAPI Tin Can statements
├── data/
│   ├── content.json            # Seluruh teks bilingual & koordinat callout
│   └── config.json             # Konfigurasi sistem, SCORM, dan xAPI
├── docs/                       # Panduan integrasi teknis
└── dist/
    └── bpo-hotspot.zip         # Paket ZIP siap deploy / LMS upload
```

---

## 🚀 Cara Menjalankan

Jalankan web server lokal:
```bash
cd bpo-hotspot
python -m http.server 8080
```
Buka browser pada: `http://localhost:8080` atau `http://localhost:8085`
