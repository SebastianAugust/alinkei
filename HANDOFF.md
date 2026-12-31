# Catatan serah terima

Perbarui setiap selesai satu tahap dan saat batas pemakaian hampir habis.

## Status sekarang
Tahap 1 sampai 5 di `PROMPT.md` dan persiapan deploy ke Vercel selesai. **Menunggu Bas membuat repo, push, dan deploy.**

## Selesai
- `js/mesin.js` dan tesnya (6 tes lolos), tidak diubah
- Layar utama (acuan A dan E)
- Mode langkah (acuan B dan F) untuk SPL, RREF, Determinan, dan Invers, dengan animasi scale, add, dan swap
- Kondisi khusus (acuan C dan D): bilah patah, tak hingga solusi, tidak persegi, tidak punya invers, input salah
- Matriks 6×6 dengan pecahan panjang, lebar 390, 768, 900, 1280, 1920, keyboard, dan prefers-reduced-motion
- Keempat contoh soal cocok dengan `docs/SPESIFIKASI.md`
- `README.md`
- Tombol dan penggaris tidak pindah dari langkah 0 sampai akhir, diuji di 390, 900, dan 1280 untuk semua tab
- Label operasi tidak menutupi angka di bilah mana pun, termasuk 6×6
- `vercel.json`, `.vercelignore`, `.gitignore`, `assets/ikon.svg`, dan tag og di `index.html`

## Sedang dikerjakan
Tidak ada.

## Berikutnya
1. Setelah deploy: cek header dan pastikan `/docs/SPESIFIKASI.md` menjawab 404.
2. Setelah domainnya ada: isi link situs di `README.md`, lalu tambahkan `og:url` dan `og:image`.
3. Belum pernah dicoba di HP asli, Firefox, dan Safari.

## Cara kerja tampilan
- `aturMode(n)` di `js/app.js` memilih susunan halaman lewat kelas di `<body>`:
  - langkah 0: bilah bisa diedit, kontrol, kartu hasil (acuan D)
  - langkah 1 dan seterusnya: `mode-langkah`, bilah besar dan daftar langkah (acuan B)
  - langkah terakhir: ditambah `mode-akhir`, daftar diganti kartu hasil (acuan C)
- `samakanLetak()` mencoba ketiga susunan itu setiap kali menghitung, lalu menyamakan letak penggaris dan tinggi halaman dengan yang paling tinggi lewat `--judul`, `--atas`, `--tambah-awal`, dan `--tambah-langkah`. Kalau mengubah tinggi isi, jangan lewati fungsi ini.
- Kelas `tab-langkah` di `<body>` berarti tab selain Semua, berlaku juga di langkah 0.
- Tab Semua tidak memakai mode langkah, matriksnya tampil di dalam pemutar.
- `hitungTab()` menyamakan bentuk hasil mesin untuk semua tab.

## Masalah atau keputusan
- Panel kontrol dua baris (120px, di acuan 80px) karena contoh soal, kosongkan, dan pecahan/desimal tidak muat sebaris di lebar 560px.
- Acuan C tidak punya penggaris. Di program penggarisnya tetap ada supaya bisa mundur, jadi tiga kartu kecilnya turun ke bawah penggaris.
- `backdrop-filter` tidak bisa bertumpuk, jadi bahan akrilik panel dipasang di elemen `.alas` yang bersebelahan dengan isinya.
- Desimal dibulatkan 4 angka dan diberi catatan. Hitungannya tetap pecahan eksak.
- Di tab tanpa kolom b, kolom diberi nama K₁, K₂, dan seterusnya.
- Di HP kartu invers di tab Semua hanya menulis "Ada" (acuan E). Matriksnya ada di tab Invers.
- Langkah 0 sekarang beda dari acuan D: penggarisnya selebar halaman dan tanpa panel gelap, supaya letaknya sama dengan langkah lain. Di HP, judul dan hasil di langkah 0 ada di bawah tombol.
- Label operasi besar di kanan atas (acuan B) hanya dipakai di layar lebar, maksimal 3 baris. Selain itu labelnya di sela bilah.
- `.solusi` dan `.kartu` memakai `overflow:clip`. Tanpa itu halaman di HP tergulir ke atas saat langkah terakhir.
- `CLAUDE.md` masih menyebut GitHub Pages. Path tetap relatif, jadi keduanya bisa.
