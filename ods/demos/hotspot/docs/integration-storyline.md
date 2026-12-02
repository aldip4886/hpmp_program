# Panduan Integrasi Articulate Storyline & Rise 360

## Articulate Storyline 360
1. Buat slide baru di Storyline.
2. Pilih tab **Insert** &rarr; **Web Object**.
3. Arahkan ke folder lokal `bpo-hotspot` atau masukkan URL tempat modul di-host.
4. Tentukan ukuran tampilan Web Object (rekomendasi: 16:9 atau lebar penuh slide).
5. Bila diperlukan sinkronisasi variabel Storyline:
   Modul memancarkan custom DOM event di window:
   ```javascript
   window.addEventListener('bpo:interaction.completed', function(e) {
       var player = GetPlayer();
       player.SetVar("BPO_Completed", true);
   });
   ```

## Articulate Rise 360
1. Host isi folder `bpo-hotspot` pada server HTTPS statis.
2. Di Rise 360, tambahkan blok **Multimedia** &rarr; **Embed**.
3. Gunakan kode embed iframe:
   ```html
   <iframe src="https://domain-anda.kemenkeu.go.id/bpo-hotspot/index.html" width="100%" height="700" frameborder="0" allowfullscreen></iframe>
   ```
4. Pastikan opsi fullscreen diizinkan untuk pengalaman visual maksimal.
