# MatriksLab

Kalkulator matriks online untuk tugas kuliah Bas (35% nilai akhir). Web statis: HTML, CSS, dan JavaScript biasa.
Baca `docs/SPESIFIKASI.md` (apa yang harus bisa) dan `docs/DESAIN.md` (tampilannya) sebelum mengubah kode. Baca `HANDOFF.md` di awal setiap sesi.

## Aturan wajib
1. **Tanpa library.** Tidak ada npm install, CDN, framework, atau library matematika. Ini syarat dosen. Font sudah ada di `assets/fonts`.
2. **Tanpa build.** `index.html` harus jalan kalau diklik dua kali (`file://`) dan di GitHub Pages dalam subfolder. Pakai `<script src>` biasa, bukan `type="module"`, dan path relatif.
3. **Jangan pernah `git commit` atau `git push`.** Bas yang melakukannya sendiri.
4. **Jangan mengubah rumus di `js/mesin.js`** kecuali ada tes yang membuktikan salah. Kalau berubah, `node --test` harus lolos semua.
5. **Kalau batas pemakaian hampir habis, berhenti dulu dan perbarui `HANDOFF.md`**: apa yang sedang dikerjakan, yang sudah selesai, yang belum, dan rencana langkah berikutnya, supaya agen lain bisa melanjutkan. Perbarui juga setiap selesai satu tahap.
6. Teks antarmuka berbahasa Indonesia, singkat, huruf besar hanya di awal kalimat. Jawab Bas dengan bahasa Indonesia santai.
7. Kode harus mudah dijelaskan ke dosen: nama jelas, komentar seperlunya.

## Isi folder
- `js/mesin.js` : mesin hitung pecahan eksak, sudah jadi dan sudah dites. Tersedia sebagai `window.Mesin`.
- `js/app.js` : antarmuka (belum dibuat)
- `css/token.css` : warna, font, dan bahan akrilik, sudah jadi
- `css/app.css` : tata letak dan komponen (belum dibuat)
- `assets/matras.webp` : latar 1600×1050, dirancang untuk ditampilkan 1280×840 (1 kotak = 40px)
- `docs/acuan/` : desain yang sudah di-ACC, `.png` untuk dilihat dan `.html` untuk ukuran serta CSS persisnya
- `tests/` : jalankan dengan `node --test`
