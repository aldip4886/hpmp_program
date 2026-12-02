# Panduan Pengeditan Konten Hotspot BPO

Semua teks, istilah, koordinat, dan konfigurasi bahan BPO/HFC dikelola melalui file JSON tanpa perlu mengubah file JavaScript atau CSS.

## Lokasi File Konten
File utama berada di:
`data/content.json`

## Menambahkan atau Mengubah Objek Hotspot
Setiap entri objek memiliki struktur berikut:

```json
{
  "id": "ac",
  "order": 1,
  "x": 10.75,
  "y": 71.6,
  "icon": "ac",
  "thumbnail": "assets/images/hotspot-thumbnails/ac.webp",
  "thumbnailPng": "assets/images/hotspot-thumbnails/ac.png",
  "label": {
    "id": "AC",
    "en": "Air Conditioner"
  },
  "content": {
    "id": {
      "title": "AC (Air Conditioner)",
      "subtitle": "Pendingin Ruangan",
      "function": "Refrigeran (Fluida Pendingin)",
      "description": "Deskripsi fungsi...",
      "examples": {
        "bpo": ["CFC-12", "HCFC-22"],
        "hfc": ["HFC-32", "HFC-410A"],
        "alt": ["HFO", "R-290"]
      },
      "environmentalImpact": "Penjelasan dampak ozon & GWP...",
      "caution": "Catatan pengawasan teknis / label..."
    },
    "en": {
      "title": "Air Conditioner (AC)",
      ...
    }
  }
}
```

### Mengatur Posisi Koordinat Titik Hotspot
- `x`: Posisi horizontal dalam persentase (0% sisi kiri, 100% sisi kanan).
- `y`: Posisi vertikal dalam persentase (0% sisi atas, 100% sisi bawah).
- Ubah angka desimal untuk memindahkan pin tepat di atas objek pada base image.
