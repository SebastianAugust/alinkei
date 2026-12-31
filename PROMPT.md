# Prompt untuk Claude Code

Salin semua teks di bawah garis ini.

---

Baca CLAUDE.md, HANDOFF.md, docs/SPESIFIKASI.md, dan docs/DESAIN.md. Lalu lihat keenam gambar docs/acuan/*.png dan buka file .html-nya untuk ukuran dan CSS persisnya. Jalankan `node --test` untuk memastikan mesin hitungnya lolos.

Bangun MatriksLab sampai selesai: index.html, css/app.css, dan js/app.js. Desainnya sudah gua ACC, jadi tugas lu bikin desain itu hidup, bukan merancang ulang.

Kerjakan berurutan:

1. **Layar utama.** Buat acuan A dan E beneran jalan: input di bilah, ukuran baris dan kolom, Hitung, Kosongkan, contoh soal, pecahan/desimal, solusi, determinan, rank, dan invers. Setelah selesai, BERHENTI. Kasih tau gua cara bukanya dan tunggu gua ACC.
2. **Mode langkah.** Acuan B dan F untuk tab SPL, RREF, Determinan, dan Invers: penggaris yang bisa diseret, daftar langkah, tombol mundur, putar, dan maju, lalu animasi scale, add, dan swap.
3. **Kondisi khusus.** Acuan C dan D: tidak ada solusi dengan bilah patah, tak hingga solusi, matriks tidak persegi, tidak punya invers, dan input salah.
4. **Rapikan.** Matriks 6×6 dengan pecahan panjang, lebar 390, 768, 1280, dan 1920, keyboard, dan prefers-reduced-motion.
5. **Periksa.** Coba keempat contoh soal di SPESIFIKASI.md dan cocokkan hasilnya. Kalau bisa membuka browser, bandingkan tangkapan layarnya dengan docs/acuan dan perbaiki yang beda. Kalau tidak bisa, bilang terus terang bagian mana yang belum lu lihat. Terakhir tulis README.md singkat: isi program, cara menjalankan, dan cara mengaktifkan GitHub Pages.

Aturan yang gak boleh dilanggar:
- Tanpa library, CDN, npm install, atau build. index.html harus jalan waktu diklik dua kali.
- Jangan pernah git commit atau git push. Itu gua sendiri yang lakuin.
- Kalau batas pemakaian lu hampir habis, berhenti ngoding dan tulis di HANDOFF.md: lagi ngerjain apa, apa yang udah dan belum selesai, dan rencana berikutnya, supaya agen lain bisa lanjut. Perbarui juga tiap selesai satu tahap.
