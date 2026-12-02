(function() {
"use strict";

// --- Embedded Self-Contained Fallback Dataset (Guarantees zero-dependency embed / iframe / LMS execution) ---
(function() {
  if (typeof window !== 'undefined') {
    if (!window.__BPO_CONTENT__) {
      window.__BPO_CONTENT__ = {"meta": {"id": "bpo-house-hotspot-interactive", "version": "2.0.0", "author": "Kementerian Keuangan RI - Green Customs Knowledge Management", "defaultLanguage": "id", "supportedLanguages": ["id", "en"]}, "ui": {"id": {"title": "Bahan Perusak Ozon di Sekitar Kita", "titleHighlight": "di Sekitar Kita", "subtitle": "Temukan bagaimana Bahan Perusak Ozon (BPO) dan gas HFC terdapat pada berbagai sistem dan peralatan rumah tangga di sekitar kita.", "instruction": "Pilih setiap kartu callout atau titik hotspot untuk mengetahui contoh bahan yang digunakan dan fungsinya.", "dockTitle": "Pilih Zona Ruangan / Sistem untuk Eksplorasi", "close": "Tutup", "visitedLabel": "Progress:", "completionStatus": "Selesai", "allExploredMessage": "Semua sistem dan peralatan telah berhasil dieksplorasi!", "reset": "Mulai Ulang", "prev": "Sebelumnya", "next": "Selanjutnya", "learnMore": "Detail Lengkap", "functionLabel": "Fungsi Aplikasi", "examplesLabel": "Contoh bahan yang digunakan:", "bpoLabel": "BPO (Ozone Depleting)", "hfcLabel": "HFC (High GWP)", "altLabel": "Alternatif Ramah Lingkungan", "impactLabel": "Dampak Lingkungan & Ozon", "cautionLabel": "Catatan Pengawasan Teknis", "soundOn": "Suara Aktif", "soundOff": "Suara Hening", "voiceLabel": "Narasi Suara", "themeDark": "Tema Gelap", "themeLight": "Tema Terang", "langSwitch": "Ganti Bahasa (English)"}, "en": {"title": "Ozone Depleting Substances Around Us", "titleHighlight": "Around Us", "subtitle": "Discover how Ozone-Depleting Substances (ODS) and HFC gases are utilized across various household systems and everyday equipment around us.", "instruction": "Select each callout card or hotspot pin to learn about example substances and their applications.", "dockTitle": "Select a Room Zone / System for Direct Exploration", "close": "Close", "visitedLabel": "Progress:", "completionStatus": "Completed", "allExploredMessage": "All household systems and equipment have been thoroughly explored!", "reset": "Restart", "prev": "Previous", "next": "Next", "learnMore": "Full Details", "functionLabel": "Application Function", "examplesLabel": "Example substances utilized:", "bpoLabel": "ODS (Ozone Depleting)", "hfcLabel": "HFC (High GWP)", "altLabel": "Eco-Friendly Alternatives", "impactLabel": "Environmental & Ozone Impact", "cautionLabel": "Technical Inspection Note", "soundOn": "Sound On", "soundOff": "Sound Muted", "voiceLabel": "Voiceover", "themeDark": "Dark Theme", "themeLight": "Light Theme", "langSwitch": "Switch Language (Bahasa Indonesia)"}}, "scene": {"image": "assets/images/house-showcase.webp", "imageFallback": "assets/images/house-showcase.png", "imageAlt": {"id": "Ilustrasi potongan rumah modern yang memperlihatkan sistem refrigeran dan bahan perusak ozon pada setiap ruangan.", "en": "Architectural cutaway illustration of a modern house revealing refrigerant systems and ozone-depleting substances in each room."}, "hotspots": [{"id": "ac", "order": 1, "room": {"id": "Ruang Tamu (Lantai 2)", "en": "Living Room (2nd Floor)"}, "pin": {"x": 23.5, "y": 22.0}, "callout": {"x": 4.5, "y": 6.5, "align": "left"}, "icon": "ac", "thumbnail": "assets/images/hotspot-thumbnails/ac.webp", "thumbnailPng": "assets/images/hotspot-thumbnails/ac.png", "colorScheme": "blue", "label": {"id": "AC (Air Conditioner)", "en": "AC (Air Conditioner)"}, "quickSub": {"id": "Refrigeran", "en": "Refrigerant"}, "quickTags": "CFC, HCFC, HFC", "content": {"id": {"title": "AC (Air Conditioner)", "subtitle": "Pendingin Ruangan Domestik & Hunian", "function": "Refrigeran (Fluida Pendingin)", "description": "Sistem pendingin udara pada ruang tamu menggunakan siklus kompresi uap untuk menyerap panas ruangan dan membuangnya ke luar melalui unit kondensor. Jenis refrigeran yang digunakan bergantung pada tahun pembuatan dan teknologi mesin pendingin.", "examples": {"bpo": ["CFC-12 (historis unit lama)", "HCFC-22 (R-22, unit generasi transisi)"], "hfc": ["HFC-32 (R-32 modern)", "HFC-410A (campuran R-32 & R-125)"], "alt": ["HFO (R-1234yf)", "R-290 (Propana dengan sistem keamanan khusus)"]}, "environmentalImpact": "CFC dan HCFC merusak lapisan ozon stratosfer. HFC tidak merusak ozon (ODP = 0), tetapi sebagian memiliki potensi pemanasan global (GWP) tinggi yang dapat memperparah perubahan iklim.", "caution": "Penting: Jangan menyimpulkan jenis refrigeran hanya dari tampilan luar casing AC. Wajib periksa pelat nama teknis (nameplate) atau label sertifikasi unit."}, "en": {"title": "AC (Air Conditioner)", "subtitle": "Residential Indoor Climate Control", "function": "Refrigerant (Cooling Fluid)", "description": "The living room air conditioning system absorbs indoor thermal energy and rejects it outdoors via an external condensing unit. Refrigerant selection depends on equipment manufacturing generation.", "examples": {"bpo": ["CFC-12 (historical legacy units)", "HCFC-22 (R-22, transitional generation)"], "hfc": ["HFC-32 (R-32 modern)", "HFC-410A (blend of R-32 & R-125)"], "alt": ["HFOs (R-1234yf)", "R-290 (Propane under strict safety standards)"]}, "environmentalImpact": "CFCs and HCFCs actively deplete stratospheric ozone. HFCs have zero ODP but possess elevated Global Warming Potential (GWP) ratings.", "caution": "Important: Never deduce refrigerant composition from the outer casing. Always inspect the equipment technical nameplate."}}}, {"id": "foam-insulation", "order": 2, "room": {"id": "Loteng / Atap Bangunan", "en": "Attic / Roof Structure"}, "pin": {"x": 65.5, "y": 16.5}, "callout": {"x": 68.5, "y": 7.0, "align": "right"}, "icon": "foam", "thumbnail": "assets/images/hotspot-thumbnails/foam-insulation.webp", "thumbnailPng": "assets/images/hotspot-thumbnails/foam-insulation.png", "colorScheme": "amber", "label": {"id": "Foam / Insulasi", "en": "Foam / Insulation"}, "quickSub": {"id": "Bahan pembusa", "en": "Blowing agent"}, "quickTags": "CFC, HCFC, HFC", "content": {"id": {"title": "Foam / Insulasi Bangunan", "subtitle": "Lapisan Peredam Panas Rangka Atap & Dinding", "function": "Bahan Pengembang / Pembusa (Blowing Agent)", "description": "Busa insulasi poliuretan (PU) sandwich pada loteng rumah dibuat dengan meniupkan gas blowing agent untuk membentuk rongga mikroselular yang menahan panas radiasi matahari agar tidak menembus ke dalam rumah.", "examples": {"bpo": ["CFC-11 (historis)", "HCFC-141b (penggunaan luas sebelum larangan impor)"], "hfc": ["HFC-245fa", "HFC-365mfc (alternatif nol ODP ber-GWP tinggi)"], "alt": ["Siklopentana", "Karbon Dioksida (CO2 / air)", "HFO-1233zd (Solstice LBA)"]}, "environmentalImpact": "HCFC-141b memiliki potensi perusakan ozon dan secara bertahap dihapuskan di bawah Protokol Montreal menuju generasi ramah iklim seperti siklopentana dan HFO.", "caution": "Gas pembusa terperangkap dalam sel busa padat dan berisiko terlepas ke atmosfer saat atap atau insulasi dibongkar tanpa pengelolaan limbah B3 yang tepat."}, "en": {"title": "Foam Insulation", "subtitle": "Attic Roof & Wall Thermal Barrier", "function": "Foam Blowing Agent", "description": "Polyurethane sandwich insulation beneath attic rafters is produced by injecting blowing agents to create insulating microcellular gas pockets blocking solar heat penetration.", "examples": {"bpo": ["CFC-11 (historical)", "HCFC-141b (extensively used prior to Montreal Protocol phase-out)"], "hfc": ["HFC-245fa", "HFC-365mfc (zero-ODP alternatives but high GWP)"], "alt": ["Cyclopentane", "CO2 / Water-blown systems", "HFO-1233zd"]}, "environmentalImpact": "HCFC-141b is an ozone-depleting substance systematically phased out globally in favor of zero-ODP, ultra-low GWP blowing technologies.", "caution": "Blowing agents remain encapsulated in foam cells and risk atmospheric release during building renovation or demolition if not handled properly."}}}, {"id": "refrigerator", "order": 3, "room": {"id": "Dapur (Lantai 1)", "en": "Kitchen (Ground Floor)"}, "pin": {"x": 25.2, "y": 53.0}, "callout": {"x": 2.0, "y": 38.0, "align": "left"}, "icon": "refrigerator", "thumbnail": "assets/images/hotspot-thumbnails/refrigerator.webp", "thumbnailPng": "assets/images/hotspot-thumbnails/refrigerator.png", "colorScheme": "cyan", "label": {"id": "Kulkas (Refrigerator)", "en": "Refrigerator"}, "quickSub": {"id": "Refrigeran", "en": "Refrigerant"}, "quickTags": "CFC, HCFC, HFC", "content": {"id": {"title": "Kulkas (Refrigerator)", "subtitle": "Peralatan Pendingin Makanan & Minuman", "function": "Refrigeran Kompresor & Bahan Pembusa Dinding", "description": "Pada kulkas dapur, zat kimia berada di dua titik: sirkulasi gas pendingin pada pipa kompresor tertutup, dan gas insulasi busa di dalam dinding kulkas untuk menjaga efisiensi suhu dingin.", "examples": {"bpo": ["CFC-12 (refrigeran lama)", "CFC-11 (bahan pembusa dinding kulkas lawas)"], "hfc": ["HFC-134a (R-134a, refrigeran transisi)", "HFC-245fa (insulasi)"], "alt": ["Isobutana (R-600a, standar kulkas modern ramah ozon)", "Siklopentana (busa dinding)"]}, "environmentalImpact": "CFC merusak lapisan ozon secara masif. Standar kulkas modern di Indonesia kini menggunakan hidrokarbon alami (R-600a) yang memiliki nol ODP dan GWP sangat rendah.", "caution": "Saat mempensiunkan kulkas lama, gas refrigeran di kompresor dan busa dinding wajib diserahkan ke fasilitas daur ulang/recovery dan dilarang dibuang sembarangan."}, "en": {"title": "Refrigerator", "subtitle": "Kitchen Food Preservation Appliance", "function": "Compressor Refrigerant & Wall Insulation Agent", "description": "Domestic refrigerators utilize chemicals in two separate locations: circulating refrigerant in closed compressor loops, and blowing agents inside the insulated wall panels.", "examples": {"bpo": ["CFC-12 (legacy refrigerant)", "CFC-11 (legacy insulation blowing agent)"], "hfc": ["HFC-134a (R-134a, transitional refrigerant)", "HFC-245fa (foam insulation)"], "alt": ["Isobutane (R-600a, modern ozone-safe hydrocarbon)", "Cyclopentane (foam)"]}, "environmentalImpact": "CFCs caused severe ozone depletion. Modern appliances have largely transitioned to natural hydrocarbons (R-600a) with zero ODP and negligible GWP.", "caution": "Decommissioned refrigerators must have their refrigerant professionally recovered; venting gases directly into the atmosphere is prohibited."}}}, {"id": "aerosol", "order": 4, "room": {"id": "Kamar Mandi / Meja Rias", "en": "Bathroom / Vanity Counter"}, "pin": {"x": 43.5, "y": 56.5}, "callout": {"x": 38.0, "y": 39.0, "align": "left"}, "icon": "aerosol", "thumbnail": "assets/images/hotspot-thumbnails/aerosol.webp", "thumbnailPng": "assets/images/hotspot-thumbnails/aerosol.png", "colorScheme": "purple", "label": {"id": "Aerosol", "en": "Aerosol"}, "quickSub": {"id": "Propelan", "en": "Propellant"}, "quickTags": "CFC, HCFC", "content": {"id": {"title": "Aerosol (Kaleng Semprot)", "subtitle": "Pengharum Ruangan, Kosmetik, & Pembersih", "function": "Zat Pendorong Semprot (Propelan Bertekanan)", "description": "Produk kaleng aerosol di kamar mandi (hairspray, semprotan antinyamuk, deodoran, dan cairan pembersih) memanfaatkan gas bertekanan untuk mendorong partikel cairan keluar menjadi butiran kabut halus.", "examples": {"bpo": ["CFC-11", "CFC-12 (digunakan luas di masa lalu sebelum dilarang total)"], "hfc": ["HFC-134a", "HFC-227ea (dibatasi ketat untuk inhaler medis farmasi / MDI)"], "alt": ["Hidrokarbon (Propana, Butana, Isobutana)", "DME (Dimetil Eter)", "Nitrogen terkompresi"]}, "environmentalImpact": "Penggunaan CFC sebagai propelan aerosol langsung terbuang ke udara bebas setiap kali disemprotkan. Seluruh produk aerosol konsumen saat ini telah beralih ke gas hidrokarbon ramah ozon.", "caution": "Bentuk kaleng semprot tidak otomatis mengandung BPO. Selalu periksa informasi propelan pada label kemasan kaleng."}, "en": {"title": "Aerosol Spray Cans", "subtitle": "Bathroom Toiletries, Fragrance, & Cleaners", "function": "Pressurized Spray Propellant", "description": "Aerosol dispensers on bathroom vanities utilize pressurized gases to propel and atomize active formulations into fine aerosol droplets.", "examples": {"bpo": ["CFC-11", "CFC-12 (widely applied historically prior to global phase-out)"], "hfc": ["HFC-134a", "HFC-227ea (strictly restricted to essential medical inhalers)"], "alt": ["Hydrocarbons (Propane, Butane, Isobutane)", "DME (Dimethyl Ether)", "Compressed Nitrogen"]}, "environmentalImpact": "CFC propellants were historically vented directly into ambient air upon each use. Virtually all modern consumer sprays have phased into ozone-friendly hydrocarbon propellants.", "caution": "A pressurized spray can format does not inherently mean ODS presence. Always inspect propellant labeling on the container."}}}, {"id": "fire-suppression", "order": 5, "room": {"id": "Lorong & Tangga Rumah", "en": "Hallway & Staircase"}, "pin": {"x": 73.8, "y": 53.0}, "callout": {"x": 71.0, "y": 45.0, "align": "right"}, "icon": "fire", "thumbnail": "assets/images/hotspot-thumbnails/fire-suppression.webp", "thumbnailPng": "assets/images/hotspot-thumbnails/fire-suppression.png", "colorScheme": "red", "label": {"id": "Pemadam Kebakaran", "en": "Fire Suppression"}, "quickSub": {"id": "Halon", "en": "Halon"}, "quickTags": "Halon-1211, Halon-1301, HFC-227ea", "content": {"id": {"title": "Pemadam Kebakaran (Fire Suppression)", "subtitle": "APAR & Proteksi Kebakaran Ruang Hunian", "function": "Bahan Pemadam Api Bersih (Clean Agent)", "description": "Tabung pemadam kebakaran portabel (APAR) di area lorong dan tangga rumah tertentu menggunakan gas pemadam api bersih yang tidak meninggalkan noda basah atau merusak perabot elektronik.", "examples": {"bpo": ["Halon-1211 (APAR portabel)", "Halon-1301 (sistem semprot otomatis)"], "hfc": ["HFC-227ea (FM-200)", "HFC-125 (ECARO-25)"], "alt": ["Novec 1230 / FK-5-1-12 (Fluoroketon)", "Dry Chemical Powder (ABC)", "CO2 bersih"]}, "environmentalImpact": "Halon adalah BPO paling agresif di stratosfer (ODP Halon-1301 mencapai 10 kali lebih merusak dari CFC-11). Peredaran dan impor halon baru telah dilarang total di Indonesia.", "caution": "Pengganti Halon seperti HFC-227ea aman bagi lapisan ozon tetapi memiliki GWP sangat tinggi (>3.000), sehingga penggunaannya dipantau ketat di bawah Amandemen Kigali."}, "en": {"title": "Fire Suppression Systems", "subtitle": "Hallway Portable Extinguisher & Asset Protection", "function": "Clean Extinguishing Agent", "description": "Clean agent fire extinguishers in hallways suppress electrical and residential fires rapidly without leaving conductive or corrosive residues on household appliances.", "examples": {"bpo": ["Halon-1211 (portable fire extinguishers)", "Halon-1301 (total flooding systems)"], "hfc": ["HFC-227ea (FM-200)", "HFC-125 (ECARO-25)"], "alt": ["Novec 1230 / FK-5-1-12 (Fluoroketone)", "Dry Chemical Powder (ABC)", "Clean CO2"]}, "environmentalImpact": "Halons are among the most destructive ODS compounds (Halon-1301 ODP is 10x that of CFC-11). New Halon trade is prohibited globally.", "caution": "Halon replacements such as HFC-227ea are ozone-safe but exhibit high GWP values (>3,000) subject to phase-down under the Kigali Amendment."}}}, {"id": "refrigeration", "order": 6, "room": {"id": "Ruang Utilitas / Basement", "en": "Utility Room / Basement"}, "pin": {"x": 47.0, "y": 80.5}, "callout": {"x": 10.0, "y": 73.0, "align": "left"}, "icon": "refrigeration", "thumbnail": "assets/images/hotspot-thumbnails/refrigeration.webp", "thumbnailPng": "assets/images/hotspot-thumbnails/refrigeration.png", "colorScheme": "blue", "label": {"id": "Sistem Refrigerasi", "en": "Refrigeration System"}, "quickSub": {"id": "Refrigeran", "en": "Refrigerant"}, "quickTags": "CFC, HCFC, HFC", "content": {"id": {"title": "Sistem Refrigerasi & Pompa Kalor", "subtitle": "Mesin Kompresor Pusat & Saluran Utilitas Basement", "function": "Refrigeran Berkapasitas Besar & Pompa Kalor", "description": "Di ruang utilitas/basement, sistem refrigerasi sentral atau heat pump mengalirkan fluida bertekanan tinggi untuk pendinginan seluruh gedung atau penyimpanan suhu rendah dengan muatan gas refrigeran yang lebih besar.", "examples": {"bpo": ["CFC-12 (historis)", "CFC-502", "HCFC-22 (banyak terdapat pada instalasi lama)"], "hfc": ["R-404A", "R-507A", "HFC-134a", "R-410A (sistem heat pump/chiller)"], "alt": ["Amonia (R-717)", "Karbon Dioksida (R-744 / CO2)", "Hidrokarbon (R-290)"]}, "environmentalImpact": "Karena memiliki jalur perpipaan panjang dan volume tangki refrigeran yang besar, kebocoran pada sistem pendingin basement dapat melepaskan volume gas perusak ozon atau gas rumah kaca yang sangat signifikan.", "caution": "Petugas inspeksi dan teknisi wajib memeriksa sertifikat uji kebocoran, jenis pelumas kompresor, dan spesifikasi refrigeran pada kartu riwayat pemeliharaan berkala."}, "en": {"title": "Central Refrigeration & Heat Pump", "subtitle": "Basement Utility Machinery & Piping Circuit", "function": "High-Capacity Closed Refrigerant System", "description": "In the basement utility space, central refrigeration compressors and heat pumps cycle pressurized fluids through building circuits with substantially higher refrigerant charges.", "examples": {"bpo": ["CFC-12 (historical)", "CFC-502", "HCFC-22 (widespread in legacy systems)"], "hfc": ["R-404A", "R-507A", "HFC-134a", "R-410A (heat pump/chiller loops)"], "alt": ["Ammonia (R-717)", "CO2 (R-744)", "Hydrocarbons (R-290)"]}, "environmentalImpact": "Given large volume capacities and extended piping runs, unnoticed leaks can release substantial volumes of ODS or potent greenhouse gases.", "caution": "Inspectors must verify leak-test records, lubricant specs (mineral vs synthetic POE), and equipment maintenance logs."}}}]}};
    }
    if (!window.__BPO_CONFIG__) {
      window.__BPO_CONFIG__ = {"system": {"appId": "bpo-house-hotspot-interactive", "version": "2.0.0", "environment": "production", "debug": false}, "preferences": {"defaultLanguage": "en", "fallbackLanguage": "en", "supportedLanguages": ["id", "en"], "defaultTheme": "light", "soundEnabled": false, "voiceoverAutoPlay": false, "reducedMotion": "auto"}, "interaction": {"completionRule": {"type": "all_visited", "requiredHotspotsCount": 6, "autoCompleteOnFinish": true}, "hotspotAnimation": "pulse", "modalType": "floating_callout", "allowDockNavigation": true, "enableTooltips": true, "closeModalOnBackdropClick": true, "closeModalOnEscape": true}, "tracking": {"enabled": true, "preferredAdapter": "auto", "activityId": "https://elearning.kemenkeu.go.id/activities/green-customs/bpo-di-sekitar-kita", "activityName": {"id": "BPO di Sekitar Kita — Hotspot Interaktif Sistem Rumah & Refrigeran", "en": "ODS Around Us — Interactive House Systems & Refrigerants Hotspot"}, "scorm": {"version": "auto", "reportScore": false, "masteryScore": 100, "setCompletedOnFinish": true}, "xapi": {"endpoint": "", "auth": "", "sendOnHotspotOpened": true, "sendOnCompleted": true, "sendOnThemeChanged": false, "sendOnLanguageChanged": true}}};
    }
  }
})();

// --- Module: js/events.js ---
/**
 * Event Dispatcher / Event Bus
 * Provides platform-neutral event pub/sub for decoupling UI and tracking adapters.
 */

class EventDispatcher {
  constructor() {
    this.listeners = new Map();
  }

  on(eventName, callback) {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, new Set());
    }
    this.listeners.get(eventName).add(callback);
    return () => this.off(eventName, callback);
  }

  off(eventName, callback) {
    if (this.listeners.has(eventName)) {
      this.listeners.get(eventName).delete(callback);
    }
  }

  emit(eventName, payload = {}) {
    if (this.listeners.has(eventName)) {
      this.listeners.get(eventName).forEach(callback => {
        try {
          callback(payload);
        } catch (err) {
          console.error(`Error in event handler for "${eventName}":`, err);
        }
      });
    }

    // Also dispatch to standard DOM CustomEvent on window for host page integration (Storyline/Rise/LMS)
    try {
      const domEvent = new CustomEvent(`bpo:${eventName}`, {
        bubbles: true,
        composed: true,
        detail: payload
      });
      window.dispatchEvent(domEvent);
    } catch (e) {}
  }
}

const events = new EventDispatcher();

// --- Module: js/sound.js ---
/**
 * Audio FX Synthesizer using Web Audio API
 * Provides lightweight UI sound effects without external audio file dependencies.
 */

class SoundEngine {
  constructor() {
    this.audioCtx = null;
    this.enabled = true;
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
        this.initialized = true;
      }
    } catch (e) {
      console.warn('Web Audio API not supported', e);
    }
  }

  ensureContext() {
    if (!this.initialized) this.init();
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
  }

  // Soft high-tech click sound for button interactions
  playClick() {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1760, this.audioCtx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.12, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.06);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.06);
    } catch (e) {}
  }

  // Ambient open modal whoosh
  playOpen() {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(640, this.audioCtx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.01, this.audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.15, this.audioCtx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.22);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.22);
    } catch (e) {}
  }

  // Gentle close modal sound
  playClose() {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(540, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(280, this.audioCtx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.12, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.14);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.14);
    } catch (e) {}
  }

  // Harmonic chord fanfare when all 8 hotspots are explored
  playComplete() {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    try {
      const freqs = [523.25, 659.25, 783.99, 1046.50]; // C Major arpeggio
      const now = this.audioCtx.currentTime;

      freqs.forEach((freq, idx) => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0.001, now + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.15, now + idx * 0.08 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.55);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.6);
      });
    } catch (e) {}
  }
}

const sound = new SoundEngine();

// --- Module: js/voiceover.js ---
/**
 * Voiceover Audio Manager
 * Manages intro voiceover playback and language synchronization (ID/EN).
 * Plays automatically when user loads the page, handling modern browser autoplay restrictions seamlessly.
 */

class VoiceoverEngine {
  constructor() {
    this.audio = null;
    this.currentLang = 'id';
    this.isPlaying = false;
    this.enabled = true;
    this.hasUserInteracted = false;
    this.files = {
      id: 'voice/pengantar_interactive_hotspot_ID.wav',
      en: 'voice/pengantar_interactive_hotspot_EN.wav'
    };
  }

  init(initialLang = 'id', autoPlay = true, initialEnabled = true) {
    this.currentLang = initialLang === 'en' ? 'en' : 'id';
    this.enabled = Boolean(initialEnabled);

    // Create native audio element
    this.audio = new Audio();
    this.audio.preload = 'auto';
    this.audio.src = this.files[this.currentLang];
    this.audio.muted = !this.enabled;

    // Audio lifecycle listeners
    this.audio.addEventListener('play', () => {
      this.isPlaying = true;
    });

    this.audio.addEventListener('pause', () => {
      this.isPlaying = false;
    });

    this.audio.addEventListener('ended', () => {
      this.isPlaying = false;
    });

    this.audio.addEventListener('error', (e) => {
      console.warn('[Voiceover] Audio playback error / not found:', e);
      this.isPlaying = false;
    });

    // Listen to global language change to keep narration synced
    events.on('language.changed', (data) => {
      const newLang = data.language === 'en' ? 'en' : 'id';
      if (newLang !== this.currentLang) {
        this.changeLanguage(newLang);
      }
    });

    // Listen to global sound toggle
    events.on('sound.toggled', (data) => {
      this.setEnabled(data.enabled);
    });

    // Global interaction listener: if browser blocks initial autoplay without gesture,
    // immediately trigger playback on the very first user click, tap, or keypress anywhere on the page
    const unlockAutoplay = () => {
      if (!this.isPlaying && this.audio && !this.audio.ended && this.audio.currentTime === 0) {
        this.play().catch(() => {});
      }
      this.hasUserInteracted = true;
      window.removeEventListener('click', unlockAutoplay);
      window.removeEventListener('keydown', unlockAutoplay);
      window.removeEventListener('touchstart', unlockAutoplay);
      window.removeEventListener('pointerdown', unlockAutoplay);
    };

    window.addEventListener('click', unlockAutoplay, { passive: true });
    window.addEventListener('keydown', unlockAutoplay, { passive: true });
    window.addEventListener('touchstart', unlockAutoplay, { passive: true });
    window.addEventListener('pointerdown', unlockAutoplay, { passive: true });

    if (autoPlay) {
      this.attemptAutoPlay();
    }
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
    if (this.audio) {
      this.audio.muted = !this.enabled;
      if (!this.enabled) {
        // Pause audio immediately when sound is turned off
        this.pause();
      } else {
        // If sound was turned back on and user hasn't finished the intro, resume playing
        if (this.audio.currentTime > 0 && !this.audio.ended && !this.isPlaying) {
          this.play().catch(() => {});
        }
      }
    }
  }

  attemptAutoPlay() {
    if (!this.audio) return;
    if (!this.enabled) {
      this.audio.muted = true;
    }
    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          this.isPlaying = true;
          console.info('[Voiceover] Autoplay started successfully upon page load.');
        })
        .catch((err) => {
          console.info('[Voiceover] Autoplay was prevented by browser security policy. Will play on first user interaction.', err);
          this.isPlaying = false;
        });
    }
  }

  async play() {
    if (!this.audio) return;
    try {
      this.audio.muted = !this.enabled;
      await this.audio.play();
      this.isPlaying = true;
    } catch (err) {
      console.warn('[Voiceover] Play failed:', err);
    }
  }

  pause() {
    if (!this.audio) return;
    this.audio.pause();
    this.isPlaying = false;
  }

  changeLanguage(newLang) {
    const wasPlaying = this.isPlaying;
    const prevTime = this.audio ? this.audio.currentTime : 0;

    this.currentLang = newLang;
    if (this.audio) {
      this.audio.pause();
      this.audio.src = this.files[this.currentLang];
      this.audio.muted = !this.enabled;
      this.audio.load();

      if (wasPlaying && this.enabled) {
        this.audio.currentTime = prevTime;
        this.play();
      }
    }
  }
}

const voiceover = new VoiceoverEngine();

// --- Module: js/theme.js ---
/**
 * Theme Manager Module
 * Manages Dark and Light theme toggles with localStorage persistence.
 */

class ThemeManager {
  constructor() {
    this.currentTheme = 'light';
    this.btnToggle = null;
    this.iconEl = null;
  }

  init(defaultTheme = 'light') {
    this.defaultTheme = defaultTheme;
    const storageKey = `bpo_theme_${defaultTheme}`;
    let savedTheme = defaultTheme;
    try {
      savedTheme = localStorage.getItem(storageKey) || localStorage.getItem('bpo_theme') || defaultTheme;
    } catch (e) {
      console.info('[Theme] Storage restricted, using default theme:', defaultTheme);
    }
    this.btnToggle = document.getElementById('btn-theme-toggle');
    this.iconEl = document.getElementById('theme-icon');

    this.applyTheme(savedTheme, false);

    if (this.btnToggle) {
      this.btnToggle.addEventListener('click', () => this.toggleTheme());
    }
  }

  applyTheme(theme, emitEvent = true) {
    this.currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', this.currentTheme);

    try {
      if (this.defaultTheme) {
        localStorage.setItem(`bpo_theme_${this.defaultTheme}`, this.currentTheme);
      }
      localStorage.setItem('bpo_theme', this.currentTheme);
    } catch (e) {}

    this.updateUI();

    if (emitEvent) {
      events.emit('theme.changed', { theme: this.currentTheme });
    }
  }

  toggleTheme() {
    const nextTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    this.applyTheme(nextTheme, true);
  }

  updateUI() {
    if (!this.iconEl) return;

    if (this.currentTheme === 'dark') {
      // Moon icon
      this.iconEl.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      `;
      if (this.btnToggle) this.btnToggle.setAttribute('aria-label', 'Ganti ke Tema Terang');
    } else {
      // Sun icon
      this.iconEl.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
      `;
      if (this.btnToggle) this.btnToggle.setAttribute('aria-label', 'Ganti ke Tema Gelap');
    }
  }
}

const theme = new ThemeManager();

// --- Module: js/i18n.js ---
/**
 * Internationalization (i18n) Module
 * Handles dynamic language switching between ID and EN.
 */

class I18nManager {
  constructor() {
    this.currentLang = 'id';
    this.uiData = {};
    this.btnToggle = null;
    this.langLabel = null;
  }

  init(contentData, defaultLang = 'id') {
    this.uiData = contentData.ui || {};
    this.defaultLang = defaultLang;
    const storageKey = `bpo_lang_${defaultLang}`;
    let savedLang = defaultLang;
    try {
      savedLang = localStorage.getItem(storageKey) || localStorage.getItem('bpo_lang') || defaultLang;
    } catch (e) {
      console.info('[I18n] Storage restricted, using default language:', defaultLang);
    }
    this.btnToggle = document.getElementById('btn-lang-toggle');
    this.langLabel = document.getElementById('lang-label');

    this.setLanguage(savedLang, false);

    if (this.btnToggle) {
      this.btnToggle.addEventListener('click', () => this.toggleLanguage());
    }
  }

  setLanguage(lang, emitEvent = true) {
    this.currentLang = lang === 'en' ? 'en' : 'id';
    document.documentElement.setAttribute('lang', this.currentLang);

    try {
      if (this.defaultLang) {
        localStorage.setItem(`bpo_lang_${this.defaultLang}`, this.currentLang);
      }
      localStorage.setItem('bpo_lang', this.currentLang);
    } catch (e) {}

    this.updateUI();

    if (emitEvent) {
      events.emit('language.changed', { language: this.currentLang });
    }
  }

  toggleLanguage() {
    const nextLang = this.currentLang === 'id' ? 'en' : 'id';
    this.setLanguage(nextLang, true);
  }

  getText(key) {
    const langStrings = this.uiData[this.currentLang] || this.uiData.id || {};
    return langStrings[key] || key;
  }

  updateUI() {
    // Update button text
    if (this.langLabel) {
      this.langLabel.textContent = this.currentLang.toUpperCase();
    }
    if (this.btnToggle) {
      this.btnToggle.setAttribute('aria-label', this.getText('langSwitch'));
    }

    // Update all elements with data-i18n
    const translatableElements = document.querySelectorAll('[data-i18n]');
    translatableElements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = this.getText(key);
      if (val) {
        if (el.hasAttribute('data-i18n-html')) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });

    // Update instruction text
    const instructionEl = document.getElementById('instruction-text');
    if (instructionEl) {
      instructionEl.textContent = this.getText('instruction');
    }

    // Update subtitle
    const subtitleEl = document.getElementById('main-subtitle');
    if (subtitleEl) {
      subtitleEl.textContent = this.getText('subtitle');
    }

    // Update main title
    const mainTitleEl = document.getElementById('main-title');
    if (mainTitleEl) {
      const title = this.getText('title');
      const highlight = this.getText('titleHighlight');
      if (highlight && title.includes(highlight)) {
        const base = title.replace(highlight, '').trim();
        mainTitleEl.innerHTML = `${base} <span class="title-highlight">${highlight}</span>`;
      } else {
        mainTitleEl.textContent = title;
      }
    }
  }
}

const i18n = new I18nManager();

// --- Module: js/progress.js ---
/**
 * Progress Tracker Module
 * Tracks explored hotspots and checks completion status.
 */

class ProgressTracker {
  constructor() {
    this.total = 8;
    this.visited = new Set();
    this.isCompleted = false;
    this.trackFillEl = null;
    this.counterEl = null;
    this.badgeEl = null;
    this.btnReset = null;
  }

  init(totalCount = 8) {
    this.total = totalCount;
    this.trackFillEl = document.getElementById('progress-fill');
    this.counterEl = document.getElementById('progress-counter');
    this.badgeEl = document.getElementById('completion-badge');
    this.btnReset = document.getElementById('btn-reset');

    // Restore from sessionStorage if exists
    try {
      const saved = sessionStorage.getItem('bpo_visited');
      if (saved) {
        const arr = JSON.parse(saved);
        arr.forEach(id => this.visited.add(id));
      }
    } catch (e) {}

    if (this.btnReset) {
      this.btnReset.addEventListener('click', () => this.reset());
    }

    events.on('hotspot.opened', payload => {
      this.markVisited(payload.id);
    });

    events.on('language.changed', () => {
      this.updateUI();
    });

    this.updateUI();
  }

  markVisited(id) {
    if (!id) return;
    const isNew = !this.visited.has(id);
    this.visited.add(id);

    try {
      sessionStorage.setItem('bpo_visited', JSON.stringify([...this.visited]));
    } catch (e) {}

    this.updateUI();

    if (isNew && this.visited.size === this.total && !this.isCompleted) {
      this.isCompleted = true;
      sound.playComplete();
      events.emit('all_hotspots_viewed', { totalExplored: this.total });
      events.emit('interaction.completed', {
        totalExplored: this.total,
        ruleId: 'all_visited',
        timestamp: new Date().toISOString()
      });
    }
  }

  reset() {
    this.visited.clear();
    this.isCompleted = false;
    try {
      sessionStorage.removeItem('bpo_visited');
    } catch (e) {}

    sound.playClick();
    this.updateUI();
    events.emit('interaction.reset');
  }

  hasVisited(id) {
    return this.visited.has(id);
  }

  updateUI() {
    const count = this.visited.size;
    const pct = Math.round((count / this.total) * 100);

    if (this.trackFillEl) {
      this.trackFillEl.style.width = `${pct}%`;
    }

    if (this.counterEl) {
      this.counterEl.textContent = `${count}/${this.total} (${pct}%)`;
    }

    if (this.badgeEl) {
      if (count === this.total) {
        this.badgeEl.classList.add('is-visible');
      } else {
        this.badgeEl.classList.remove('is-visible');
      }
    }
  }
}

const progress = new ProgressTracker();

// --- Module: js/modal.js ---
/**
 * Modal Manager Module
 * Manages the detailed card modal, animations, keyboard trapping, and navigation.
 */

class ModalManager {
  constructor() {
    this.backdropEl = null;
    this.cardEl = null;
    this.closeBtnEl = null;
    this.activeHotspot = null;
    this.allHotspots = [];
    this.triggerEl = null;
    this.isOpen = false;
  }

  init(hotspotsList) {
    this.allHotspots = hotspotsList || [];
    this.backdropEl = document.getElementById('modal-backdrop');
    this.cardEl = document.getElementById('modal-card');
    this.closeBtnEl = document.getElementById('modal-close-btn');

    if (this.closeBtnEl) {
      this.closeBtnEl.addEventListener('click', () => this.close());
    }

    if (this.backdropEl) {
      this.backdropEl.addEventListener('click', (e) => {
        if (e.target === this.backdropEl) {
          this.close();
        }
      });
    }

    // Keyboard handlers (Escape & Tab trapping)
    window.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;

      if (e.key === 'Escape') {
        this.close();
      } else if (e.key === 'Tab') {
        this.handleFocusTrap(e);
      } else if (e.key === 'ArrowRight') {
        this.navigate(1);
      } else if (e.key === 'ArrowLeft') {
        this.navigate(-1);
      }
    });

    events.on('language.changed', () => {
      if (this.isOpen && this.activeHotspot) {
        this.render(this.activeHotspot);
      }
    });
  }

  open(hotspot, triggerElement = null) {
    if (!hotspot) return;
    this.activeHotspot = hotspot;
    this.triggerEl = triggerElement;
    this.isOpen = true;

    this.render(hotspot);

    if (this.backdropEl) {
      this.backdropEl.classList.add('is-active');
      this.backdropEl.setAttribute('aria-hidden', 'false');
    }

    sound.playOpen();

    // Trap focus to close button
    setTimeout(() => {
      if (this.closeBtnEl) {
        this.closeBtnEl.focus();
      }
    }, 50);

    const lang = i18n.currentLang;
    const content = hotspot.content[lang] || hotspot.content.id;
    events.emit('hotspot.opened', {
      id: hotspot.id,
      title: content.title,
      language: lang
    });
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;

    if (this.backdropEl) {
      this.backdropEl.classList.remove('is-active');
      this.backdropEl.setAttribute('aria-hidden', 'true');
    }

    sound.playClose();

    if (this.activeHotspot) {
      events.emit('hotspot.closed', { id: this.activeHotspot.id });
    }

    // Return focus to triggering hotspot element
    if (this.triggerEl) {
      this.triggerEl.focus();
    }
  }

  navigate(dir) {
    if (!this.activeHotspot) return;
    const currentIndex = this.allHotspots.findIndex(h => h.id === this.activeHotspot.id);
    if (currentIndex === -1) return;

    const nextIndex = currentIndex + dir;
    if (nextIndex >= 0 && nextIndex < this.allHotspots.length) {
      const nextHotspot = this.allHotspots[nextIndex];
      // Find corresponding button in DOM to update trigger
      const newTrigger = document.querySelector(`[data-hotspot-id="${nextHotspot.id}"]`);
      this.open(nextHotspot, newTrigger);
    }
  }

  render(hotspot) {
    const lang = i18n.currentLang;
    const data = hotspot.content[lang] || hotspot.content.id;
    const ui = (key) => i18n.getText(key);

    // 1. Thumbnail Image
    const thumbImg = document.getElementById('modal-thumb-img');
    if (thumbImg) {
      thumbImg.src = hotspot.thumbnail;
      thumbImg.alt = data.title;
      thumbImg.onerror = () => {
        thumbImg.src = hotspot.thumbnailPng;
      };
    }

    // 2. Icon Badge
    const iconBadge = document.getElementById('modal-icon-badge');
    if (iconBadge) {
      iconBadge.innerHTML = `<img src="assets/icons/${hotspot.icon}.svg" width="26" height="26" alt="" aria-hidden="true" style="filter: brightness(0) invert(1);">`;
    }

    // 3. Title & Subtitle
    const titleEl = document.getElementById('modal-title');
    if (titleEl) titleEl.textContent = data.title;

    const subtitleEl = document.getElementById('modal-subtitle');
    if (subtitleEl) {
      const roomName = hotspot.room ? (hotspot.room[lang] || hotspot.room.id) : '';
      subtitleEl.textContent = roomName ? `${roomName} • ${data.subtitle}` : data.subtitle;
    }

    // 4. Description
    const descEl = document.getElementById('modal-desc');
    if (descEl) descEl.textContent = data.description;

    // 5. Substance Examples Card
    const substanceBox = document.getElementById('modal-substance-box');
    if (substanceBox) {
      let html = `<div class="substance-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        ${ui('examplesLabel')}
      </div>
      <ul class="substance-list">`;

      if (data.examples.bpo && data.examples.bpo.length) {
        html += `<li class="substance-item">
          <span class="substance-bullet bullet-bpo" aria-hidden="true"></span>
          <div><strong class="substance-strong">${ui('bpoLabel')}:</strong> ${data.examples.bpo.join(', ')}</div>
        </li>`;
      }

      if (data.examples.hfc && data.examples.hfc.length) {
        html += `<li class="substance-item">
          <span class="substance-bullet bullet-hfc" aria-hidden="true"></span>
          <div><strong class="substance-strong">${ui('hfcLabel')}:</strong> ${data.examples.hfc.join(', ')}</div>
        </li>`;
      }

      if (data.examples.alt && data.examples.alt.length) {
        html += `<li class="substance-item">
          <span class="substance-bullet bullet-alt" aria-hidden="true"></span>
          <div><strong class="substance-strong">${ui('altLabel')}:</strong> ${data.examples.alt.join(', ')}</div>
        </li>`;
      }

      html += `</ul>`;
      substanceBox.innerHTML = html;
    }

    // 6. Environmental Impact
    const impactEl = document.getElementById('modal-impact-desc');
    if (impactEl) impactEl.textContent = data.environmentalImpact;

    // 7. Technical Caution
    const cautionEl = document.getElementById('modal-caution-desc');
    if (cautionEl) cautionEl.textContent = data.caution;

    // 8. Navigation Buttons & Counter
    const currentIndex = this.allHotspots.findIndex(h => h.id === hotspot.id);
    const prevBtn = document.getElementById('modal-prev-btn');
    const nextBtn = document.getElementById('modal-next-btn');
    const counterEl = document.getElementById('modal-nav-counter');

    if (prevBtn) {
      prevBtn.disabled = currentIndex <= 0;
      prevBtn.innerHTML = `&larr; ${ui('prev')}`;
      prevBtn.onclick = () => this.navigate(-1);
    }

    if (nextBtn) {
      nextBtn.disabled = currentIndex >= this.allHotspots.length - 1;
      nextBtn.innerHTML = `${ui('next')} &rarr;`;
      nextBtn.onclick = () => this.navigate(1);
    }

    if (counterEl) {
      counterEl.textContent = `${currentIndex + 1} / ${this.allHotspots.length}`;
    }
  }

  handleFocusTrap(e) {
    if (!this.cardEl) return;
    const focusable = this.cardEl.querySelectorAll('button:not([disabled]), [tabindex]:not([tabindex="-1"])');
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
}

const modal = new ModalManager();

// --- Module: js/hotspot-engine.js ---
/**
 * Hotspot Interaction Engine (House Systems & Refrigerants)
 * Manages equipment pins, floating callout cards, dynamic SVG leader lines, and dock navigation.
 */

class HotspotEngine {
  constructor() {
    this.hotspots = [];
    this.pinsLayerEl = null;
    this.calloutsLayerEl = null;
    this.linesSvgEl = null;
    this.dockTrackEl = null;
    this.sceneContainerEl = null;
    this.activeId = null;
  }

  init(hotspotsData) {
    this.hotspots = hotspotsData || [];
    this.pinsLayerEl = document.getElementById('hotspot-pins-layer');
    this.calloutsLayerEl = document.getElementById('callouts-layer');
    this.linesSvgEl = document.getElementById('leader-lines-svg');
    this.sceneContainerEl = document.querySelector('.scene-aspect-ratio');

    this.renderPins();
    this.renderCallouts();
    this.renderLeaderLines();

    // Re-draw lines on window resize
    window.addEventListener('resize', () => {
      this.renderLeaderLines();
    });

    events.on('language.changed', () => {
      this.updateLabels();
    });

    events.on('hotspot.opened', payload => {
      this.setActive(payload.id);
    });

    events.on('hotspot.closed', () => {
      this.clearActive();
    });

    events.on('interaction.reset', () => {
      this.clearActive();
      this.refreshStates();
    });
  }

  renderPins() {
    if (!this.pinsLayerEl) return;
    this.pinsLayerEl.innerHTML = '';

    const lang = i18n.currentLang;

    this.hotspots.forEach(hotspot => {
      const pinBtn = document.createElement('button');
      pinBtn.type = 'button';
      pinBtn.className = `equipment-pin ${progress.hasVisited(hotspot.id) ? 'is-visited' : ''}`;
      pinBtn.id = `pin-${hotspot.id}`;
      pinBtn.setAttribute('data-hotspot-id', hotspot.id);
      pinBtn.style.left = `${hotspot.pin.x}%`;
      pinBtn.style.top = `${hotspot.pin.y}%`;

      const labelText = hotspot.label[lang] || hotspot.label.id;
      pinBtn.setAttribute('aria-label', `Titik ${labelText}`);
      pinBtn.setAttribute('aria-haspopup', 'dialog');

      pinBtn.innerHTML = `
        <span class="equipment-pin-pulse" aria-hidden="true"></span>
        <span class="pin-center-dot" aria-hidden="true"></span>
      `;

      pinBtn.addEventListener('mouseenter', () => {
        sound.playClick();
        this.highlightPair(hotspot.id, true);
      });

      pinBtn.addEventListener('mouseleave', () => {
        if (this.activeId !== hotspot.id) {
          this.highlightPair(hotspot.id, false);
        }
      });

      pinBtn.addEventListener('click', () => {
        modal.open(hotspot, pinBtn);
      });

      this.pinsLayerEl.appendChild(pinBtn);
    });
  }

  renderCallouts() {
    if (!this.calloutsLayerEl) return;
    this.calloutsLayerEl.innerHTML = '';

    const lang = i18n.currentLang;

    this.hotspots.forEach(hotspot => {
      const calloutEl = document.createElement('div');
      calloutEl.className = `floating-callout align-${hotspot.callout.align || 'left'}`;
      calloutEl.id = `callout-${hotspot.id}`;
      calloutEl.setAttribute('data-hotspot-id', hotspot.id);
      calloutEl.setAttribute('tabindex', '0');
      calloutEl.setAttribute('role', 'button');
      calloutEl.style.left = `${hotspot.callout.x}%`;
      calloutEl.style.top = `${hotspot.callout.y}%`;

      const labelText = hotspot.label[lang] || hotspot.label.id;
      const subText = hotspot.quickSub[lang] || hotspot.quickSub.id;
      calloutEl.setAttribute('aria-label', `${labelText} - ${subText}`);

      calloutEl.innerHTML = `
        <div class="callout-lens">
          <picture>
            <source srcset="${hotspot.thumbnail}" type="image/webp">
            <img src="${hotspot.thumbnailPng}" alt="${labelText}">
          </picture>
        </div>
        <div class="callout-card-body">
          <div class="callout-header">
            <div class="callout-header-icon">
              <img src="assets/icons/${hotspot.icon}.svg" width="16" height="16" alt="" aria-hidden="true" style="filter: brightness(0) invert(1);">
            </div>
            <span class="callout-header-title" id="callout-title-${hotspot.id}">${labelText}</span>
          </div>
          <div class="callout-content">
            <span class="callout-sub" id="callout-sub-${hotspot.id}">${subText}</span>
            <span class="callout-tags">${hotspot.quickTags}</span>
            <span class="callout-learn-btn">
              <span class="callout-learn-text">${i18n.getText('learnMore')}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </span>
          </div>
        </div>
      `;

      calloutEl.addEventListener('mouseenter', () => {
        sound.playClick();
        this.highlightPair(hotspot.id, true);
      });

      calloutEl.addEventListener('mouseleave', () => {
        if (this.activeId !== hotspot.id) {
          this.highlightPair(hotspot.id, false);
        }
      });

      calloutEl.addEventListener('click', () => {
        modal.open(hotspot, calloutEl);
      });

      calloutEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          modal.open(hotspot, calloutEl);
        }
      });

      this.calloutsLayerEl.appendChild(calloutEl);
    });
  }

  renderLeaderLines() {
    if (!this.linesSvgEl || !this.sceneContainerEl) return;
    this.linesSvgEl.innerHTML = '';

    const sceneRect = this.sceneContainerEl.getBoundingClientRect();
    if (sceneRect.width === 0 || sceneRect.height === 0) return;

    this.linesSvgEl.setAttribute('viewBox', `0 0 ${sceneRect.width} ${sceneRect.height}`);

    this.hotspots.forEach(hotspot => {
      const pinEl = document.getElementById(`pin-${hotspot.id}`);
      const calloutEl = document.getElementById(`callout-${hotspot.id}`);
      if (!pinEl || !calloutEl) return;

      const pinRect = pinEl.getBoundingClientRect();
      const calloutRect = calloutEl.getBoundingClientRect();

      // Start line at center of pin
      const x1 = pinRect.left + pinRect.width / 2 - sceneRect.left;
      const y1 = pinRect.top + pinRect.height / 2 - sceneRect.top;

      // End line at closest edge/center of callout lens
      const lensEl = calloutEl.querySelector('.callout-lens');
      const lensRect = lensEl ? lensEl.getBoundingClientRect() : calloutRect;
      
      const x2 = lensRect.left + lensRect.width / 2 - sceneRect.left;
      const y2 = lensRect.top + lensRect.height / 2 - sceneRect.top;

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', x1);
      line.setAttribute('y1', y1);
      line.setAttribute('x2', x2);
      line.setAttribute('y2', y2);
      line.setAttribute('class', 'leader-line');
      line.setAttribute('id', `line-${hotspot.id}`);

      this.linesSvgEl.appendChild(line);
    });
  }

  highlightPair(id, state) {
    const pinEl = document.getElementById(`pin-${id}`);
    const calloutEl = document.getElementById(`callout-${id}`);
    const lineEl = document.getElementById(`line-${id}`);

    if (lineEl) lineEl.classList.toggle('is-active', state);
    if (calloutEl) calloutEl.classList.toggle('is-active', state);
    if (pinEl) pinEl.classList.toggle('is-active', state);
  }

  setActive(id) {
    this.activeId = id;

    this.hotspots.forEach(h => {
      const isActive = h.id === id;
      const isVisited = progress.hasVisited(h.id);

      const pinEl = document.getElementById(`pin-${h.id}`);
      const calloutEl = document.getElementById(`callout-${h.id}`);
      const lineEl = document.getElementById(`line-${h.id}`);

      if (pinEl) {
        pinEl.classList.toggle('is-active', isActive);
        pinEl.classList.toggle('is-visited', isVisited);
      }
      if (calloutEl) {
        calloutEl.classList.toggle('is-active', isActive);
      }
      if (lineEl) {
        lineEl.classList.toggle('is-active', isActive);
      }
    });
  }

  clearActive() {
    this.activeId = null;

    this.hotspots.forEach(h => {
      const isVisited = progress.hasVisited(h.id);

      const pinEl = document.getElementById(`pin-${h.id}`);
      const calloutEl = document.getElementById(`callout-${h.id}`);
      const lineEl = document.getElementById(`line-${h.id}`);

      if (pinEl) {
        pinEl.classList.remove('is-active');
        pinEl.classList.toggle('is-visited', isVisited);
      }
      if (calloutEl) {
        calloutEl.classList.remove('is-active');
      }
      if (lineEl) {
        lineEl.classList.remove('is-active');
      }
    });
  }

  refreshStates() {
    this.hotspots.forEach(h => {
      const isVisited = progress.hasVisited(h.id);
      const pinEl = document.getElementById(`pin-${h.id}`);
      if (pinEl) pinEl.classList.toggle('is-visited', isVisited);
    });
  }

  updateLabels() {
    const lang = i18n.currentLang;

    this.hotspots.forEach(hotspot => {
      const labelText = hotspot.label[lang] || hotspot.label.id;
      const subText = hotspot.quickSub[lang] || hotspot.quickSub.id;

      const titleEl = document.getElementById(`callout-title-${hotspot.id}`);
      if (titleEl) titleEl.textContent = labelText;

      const subEl = document.getElementById(`callout-sub-${hotspot.id}`);
      if (subEl) subEl.textContent = subText;

      const pinEl = document.getElementById(`pin-${hotspot.id}`);
      if (pinEl) pinEl.setAttribute('aria-label', `Titik ${labelText}`);
    });

    const learnMoreTexts = document.querySelectorAll('.callout-learn-text');
    learnMoreTexts.forEach(el => {
      el.textContent = i18n.getText('learnMore');
    });

    // Re-draw SVG lines in case element text changed slightly
    setTimeout(() => this.renderLeaderLines(), 50);
  }
}

const hotspotEngine = new HotspotEngine();

// --- Module: js/tracking/scorm-adapter.js ---
/**
 * SCORM Adapter supporting SCORM 1.2 and SCORM 2004
 * Discovers LMS runtime API in current window, parent, or top windows.
 */

class ScormAdapter {
  constructor(config = {}) {
    this.config = config;
    this.api = null;
    this.version = null; // '1.2' or '2004'
    this.initialized = false;
  }

  findAPI(win) {
    let attempts = 0;
    let current = win;

    while (current && attempts < 10) {
      try {
        if (current.API_1484_11) {
          this.version = '2004';
          return current.API_1484_11;
        }
        if (current.API) {
          this.version = '1.2';
          return current.API;
        }
      } catch (err) {
        // Security block on cross-origin iframe access
        break;
      }

      try {
        if (current.parent && current.parent !== current) {
          current = current.parent;
        } else {
          break;
        }
      } catch (err) {
        // Security block on cross-origin parent access
        break;
      }

      attempts++;
    }

    if (win && win.opener) {
      try {
        if (win.opener.API_1484_11) {
          this.version = '2004';
          return win.opener.API_1484_11;
        }
        if (win.opener.API) {
          this.version = '1.2';
          return win.opener.API;
        }
      } catch (e) {}
    }

    return null;
  }

  init() {
    this.api = this.findAPI(window);
    if (!this.api) {
      console.info('[SCORM] No LMS runtime API detected. Operating in standalone mode.');
      return false;
    }

    try {
      let result = false;
      if (this.version === '2004') {
        result = this.api.Initialize('');
      } else {
        result = this.api.LMSInitialize('');
      }

      this.initialized = result === 'true' || result === true;
      if (this.initialized) {
        console.info(`[SCORM] Successfully connected to SCORM ${this.version} LMS runtime.`);
        this.setStatus('incomplete');
      }
      return this.initialized;
    } catch (e) {
      console.warn('[SCORM] Failed to initialize LMS runtime:', e);
      return false;
    }
  }

  setStatus(status) {
    if (!this.initialized || !this.api) return;

    try {
      if (this.version === '2004') {
        // SCORM 2004: cmi.completion_status = 'incomplete' | 'completed'
        this.api.SetValue('cmi.completion_status', status);
        if (status === 'completed') {
          this.api.SetValue('cmi.success_status', 'passed');
        }
        this.api.Commit('');
      } else {
        // SCORM 1.2: cmi.core.lesson_status = 'incomplete' | 'completed' | 'passed'
        this.api.LMSSetValue('cmi.core.lesson_status', status);
        this.api.LMSCommit('');
      }
      console.info(`[SCORM ${this.version}] Status updated to: ${status}`);
    } catch (e) {
      console.warn('[SCORM] SetStatus error:', e);
    }
  }

  terminate() {
    if (!this.initialized || !this.api) return;

    try {
      if (this.version === '2004') {
        this.api.Terminate('');
      } else {
        this.api.LMSFinish('');
      }
      this.initialized = false;
    } catch (e) {}
  }
}

// --- Module: js/tracking/xapi-adapter.js ---
/**
 * xAPI (Experience API / Tin Can) Adapter
 * Formats standard ADL/xAPI statements for learning analytics.
 */

class XapiAdapter {
  constructor(config = {}) {
    this.config = config.xapi || {};
    this.activityId = config.activityId || 'https://elearning.kemenkeu.go.id/activities/green-customs/bpo-ada-di-mana';
    this.activityName = config.activityName || {
      id: 'BPO Ada di Mana? — Hotspot Interaktif',
      en: 'Where Can ODS Be Found? — Interactive Hotspot'
    };
    this.endpoint = this.config.endpoint || '';
    this.auth = this.config.auth || '';
    this.actor = this.getActor();
  }

  getActor() {
    // Attempt to extract actor from URL parameters (e.g., LMS launch link)
    try {
      const params = new URLSearchParams(window.location.search);
      const actorParam = params.get('actor');
      if (actorParam) {
        return JSON.parse(actorParam);
      }
    } catch (e) {}

    // Fallback default anonymous participant
    return {
      objectType: 'Agent',
      name: 'Peserta Pelatihan Green Customs',
      mbox: 'mailto:anonymous.learner@kemenkeu.go.id'
    };
  }

  createStatement(verbId, verbDisplay, objectSuffix = '', objectName = '') {
    const lang = document.documentElement.lang || 'id';

    return {
      actor: this.actor,
      verb: {
        id: verbId,
        display: {
          [lang]: verbDisplay,
          'en-US': verbDisplay
        }
      },
      object: {
        id: `${this.activityId}${objectSuffix ? '/' + objectSuffix : ''}`,
        definition: {
          name: {
            [lang]: objectName || (this.activityName[lang] || this.activityName.id)
          },
          type: 'http://adlnet.gov/expapi/activities/interaction'
        }
      },
      context: {
        contextActivities: {
          parent: [{ id: this.activityId }]
        }
      },
      timestamp: new Date().toISOString()
    };
  }

  sendStatement(statement) {
    console.info('[xAPI Statement Generated]:', statement);

    // If host has configured an endpoint with auth
    if (this.endpoint && this.auth) {
      try {
        fetch(this.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': this.auth,
            'X-Experience-API-Version': '1.0.3'
          },
          body: JSON.stringify(statement)
        }).catch(err => {
          console.warn('[xAPI] Delivery error:', err);
        });
      } catch (e) {
        console.warn('[xAPI] Fetch error:', e);
      }
    }
  }

  onInitialized() {
    const stmt = this.createStatement(
      'http://adlnet.gov/expapi/verbs/initialized',
      'memulai aktivitas interaktif'
    );
    this.sendStatement(stmt);
  }

  onHotspotOpened(hotspotId, hotspotTitle) {
    const stmt = this.createStatement(
      'http://adlnet.gov/expapi/verbs/interacted',
      'mengeksplorasi objek',
      hotspotId,
      hotspotTitle
    );
    this.sendStatement(stmt);
  }

  onCompleted(totalExplored) {
    const stmt = this.createStatement(
      'http://adlnet.gov/expapi/verbs/completed',
      'menyelesaikan seluruh eksplorasi hotspot'
    );
    stmt.result = {
      completion: true,
      success: true,
      score: { raw: totalExplored, max: totalExplored, scaled: 1.0 }
    };
    this.sendStatement(stmt);
  }
}

// --- Module: js/tracking/tracking-adapter.js ---
/**
 * Master Tracking Adapter
 * Coordinates SCORM and xAPI adapters and attaches them to EventDispatcher.
 */

class TrackingManager {
  constructor(config = {}) {
    this.config = config.tracking || {};
    this.scorm = new ScormAdapter(this.config);
    this.xapi = new XapiAdapter(this.config);
    this.enabled = this.config.enabled !== false;
  }

  init() {
    if (!this.enabled) {
      console.info('[Tracking] Tracking disabled by configuration.');
      return;
    }

    // Try initializing SCORM
    this.scorm.init();

    // Initialize xAPI
    this.xapi.onInitialized();

    // Bind to application events
    events.on('hotspot.opened', payload => {
      this.xapi.onHotspotOpened(payload.id, payload.title);
    });

    events.on('interaction.completed', payload => {
      this.scorm.setStatus('completed');
      this.xapi.onCompleted(payload.totalExplored || 8);
    });

    events.on('interaction.reset', () => {
      this.scorm.setStatus('incomplete');
    });

    // Handle unload / exit
    window.addEventListener('beforeunload', () => {
      this.scorm.terminate();
    });

    console.info('[Tracking] Tracking Manager initialized successfully.');
  }
}

// --- Module: js/app.js ---
/**
 * Application Entry Point
 * Orchestrates modules, data loading, theme, sound, and LMS tracking.
 */

class App {
  constructor() {
    this.content = null;
    this.config = null;
    this.tracking = null;
  }

  async loadData() {
    let loaded = false;

    // Priority 1: Check embedded in-memory fallback dataset (from data/content.js & data/config.js or bundle)
    if (window.__BPO_CONTENT__ && window.__BPO_CONFIG__) {
      this.content = window.__BPO_CONTENT__;
      this.config = window.__BPO_CONFIG__;
      loaded = true;
      console.info('[App] Loaded data via in-memory dataset');
    }

    // Priority 2: If on HTTP(S) and online, attempt fetch() to permit external server overrides
    if (window.location && window.location.protocol && window.location.protocol.startsWith('http')) {
      try {
        const [contentRes, configRes] = await Promise.all([
          fetch('data/content.json', { cache: 'no-cache' }),
          fetch('data/config.json', { cache: 'no-cache' })
        ]);
        if (contentRes.ok && configRes.ok) {
          const cJson = await contentRes.json();
          const cfgJson = await configRes.json();
          if (cJson && cJson.scene && cfgJson && cfgJson.system) {
            this.content = cJson;
            this.config = cfgJson;
            loaded = true;
            console.info('[App] Loaded external data via HTTP fetch()');
          }
        }
      } catch (err) {
        console.warn('[App] External JSON fetch skipped or blocked, using embedded dataset:', err);
      }
    }

    // Priority 3: Fallback verification
    if (!loaded) {
      if (window.__BPO_CONTENT__ && window.__BPO_CONFIG__) {
        this.content = window.__BPO_CONTENT__;
        this.config = window.__BPO_CONFIG__;
        loaded = true;
      }
    }

    if (!loaded || !this.content || !this.config) {
      throw new Error('Gagal memuat dataset konten maupun konfigurasi aplikasi.');
    }
  }

  async init() {
    try {
      console.info('[App] Bootstrapping BPO Hotspot Interactive Module...');

      await this.loadData();

      // 2. Initialize sound engine safely
      try {
        const soundPref = this.config.preferences?.soundEnabled !== false;
        sound.setEnabled(soundPref);
        this.setupSoundButton();
      } catch (e) {
        console.warn('[App] Sound engine warning:', e);
      }

      // 3. Initialize Theme Manager safely
      try {
        const defaultTheme = this.config.preferences?.defaultTheme || 'light';
        theme.init(defaultTheme);
      } catch (e) {
        console.warn('[App] Theme manager warning:', e);
      }

      // 4. Initialize i18n safely
      try {
        const defaultLang = this.config.preferences?.defaultLanguage || 'id';
        i18n.init(this.content, defaultLang);
      } catch (e) {
        console.warn('[App] i18n warning:', e);
      }

      // 4b. Initialize Intro Voiceover safely
      try {
        const defaultLang = this.config.preferences?.defaultLanguage || 'id';
        const voiceAutoPlay = this.config.preferences?.voiceoverAutoPlay !== false;
        const soundPref = this.config.preferences?.soundEnabled !== false;
        voiceover.init(i18n.currentLang || defaultLang, voiceAutoPlay, soundPref);
      } catch (e) {
        console.warn('[App] Voiceover warning:', e);
      }

      // 5. Initialize Progress Tracker safely
      const hotspotsList = this.content.scene?.hotspots || [];
      try {
        progress.init(hotspotsList.length);
      } catch (e) {
        console.warn('[App] Progress tracker warning:', e);
      }

      // 6. Initialize Modal Dialog Manager safely
      try {
        modal.init(hotspotsList);
      } catch (e) {
        console.warn('[App] Modal manager warning:', e);
      }

      // 7. Initialize Hotspot Engine (pins & dock) safely
      try {
        hotspotEngine.init(hotspotsList);
      } catch (e) {
        console.warn('[App] Hotspot engine warning:', e);
      }

      // 8. Initialize Tracking System (SCORM & xAPI) defensively
      try {
        this.tracking = new TrackingManager(this.config);
        this.tracking.init();
      } catch (e) {
        console.warn('[App] Tracking manager warning:', e);
      }

      // 9. Emit initialized event
      events.emit('interaction.initialized', {
        appId: this.config.system?.appId || 'bpo-hotspot',
        version: this.config.system?.version || '1.0.0'
      });

      console.info('[App] Interactive application ready.');
    } catch (err) {
      console.error('[App] Initialization failed:', err);
      // Graceful error display with actual detail
      const container = document.querySelector('.scene-container');
      if (container) {
        container.innerHTML = `
          <div style="padding: 2.5rem 1.5rem; color: #ef4444; text-align: center; background: rgba(15, 23, 42, 0.85); border-radius: 12px; margin: 1rem;">
            <h3 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 0.5rem; color: #f87171;">Gagal memuat modul interaktif</h3>
            <p style="color: #cbd5e1; font-size: 0.9rem; max-width: 500px; margin: 0 auto;">
              ${err && err.message ? err.message : 'Pastikan file konten dan skrip pendukung dapat diakses oleh browser.'}
            </p>
          </div>
        `;
      }
    }
  }

  setupSoundButton() {
    const btnSound = document.getElementById('btn-sound-toggle');
    if (!btnSound) return;

    btnSound.addEventListener('click', () => {
      const nextState = !sound.enabled;
      sound.setEnabled(nextState);
      voiceover.setEnabled(nextState);
      events.emit('sound.toggled', { enabled: nextState });

      if (nextState) sound.playClick();

      btnSound.innerHTML = nextState
        ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`
        : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`;

      btnSound.setAttribute('aria-label', nextState ? i18n.getText('soundOn') : i18n.getText('soundOff'));
      btnSound.setAttribute('title', nextState ? i18n.getText('soundOn') : i18n.getText('soundOff'));
    });
  }
}

// Instantiate safely on DOM ready or immediately if already loaded
function startApp() {
  const app = new App();
  app.init();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startApp);
} else {
  startApp();
}
})();
