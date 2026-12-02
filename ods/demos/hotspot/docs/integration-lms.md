# Panduan Integrasi LMS (SCORM & Web)

## 1. Dukungan SCORM
Paket ini telah dilengkapi `scorm-adapter.js` yang secara otomatis mendeteksi keberadaan API runtime LMS:
- **SCORM 1.2:** Mencari objek `window.API` atau pada `parent` / `top` frame.
- **SCORM 2004:** Mencari objek `window.API_1484_11`.

## 2. Pelaporan Penyelesaian (Completion Reporting)
- Saat modul pertama kali dimuat di LMS, status disetel ke `"incomplete"`.
- Ketika peserta telah membuka **seluruh 8 hotspot**, status secara otomatis diperbarui menjadi `"completed"` (dan `"passed"` pada SCORM 2004).
- Jika LMS memiliki durasi sesi, adapter mengirimkan commit status sebelum jendela ditutup.

## 3. Web Hosting Biasa
Jika di-host pada LMS modern (Moodle, Canvas, Blackboard) sebagai link web eksternal:
- Cukup unggah isi folder ke web server statis (Nginx/Apache/Cloudflare Pages/S3).
- Sisipkan URL `index.html` pada modul materi.
