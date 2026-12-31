# Desain

Sudah di-ACC Bas. **Ikuti gambar di `docs/acuan/`, jangan merancang ulang.** Buka `.html`-nya untuk ukuran, jarak, dan CSS persisnya. Kelas `ac`, `ink`, `milk` di acuan sama dengan `akrilik`, `akrilik gelap`, `akrilik susu` di `css/token.css`.

| Acuan | Isi |
|---|---|
| A | layar utama, tab Semua |
| B | mode langkah, baris sedang diangkat. Dasar untuk tab SPL, RREF, Determinan, Invers |
| C | tidak ada solusi dan tidak punya invers |
| D | matriks lebar dan tak hingga solusi |
| E, F | HP, 390px |

## Gagasan utama
Halaman ini adalah alas potong (cutting mat) hijau kena cahaya jendela. **Setiap baris matriks adalah satu bilah akrilik**, dan operasi baris terjadi pada bilahnya. **Penggaris adalah pemutar langkah**: angka penggaris = nomor langkah.

## Gerakan
Semua gerakan harus menjelaskan operasi, bukan hiasan. Durasi 350 sampai 600 ms, hanya `transform` dan `opacity`.
- **scale**: bilah terangkat, miring sekitar 1,6 derajat, berubah jadi akrilik susu, muncul label `× k`. Angka berganti, lalu bilah kembali ke tempatnya saat pindah langkah.
- **add**: bilah `row` terangkat, bilah `from` menyala tipis dan salinannya meluncur ke bilah `row`. Labelnya `+ 3R₁`.
- **swap**: dua bilah benar-benar bertukar tempat, yang satu lewat di atas yang lain.
- **pivot**: lingkaran `--aksen` pada pivot langkah itu.
- **tidak ada solusi**: di akhir langkah, bilah `bad` patah di antara kolom terakhir dan b.
- **penggaris**: penunjuk bisa diseret, diklik, dan digerakkan dengan panah kiri/kanan. Tombol Putar maju otomatis sekitar 1,2 detik per langkah dan berubah jadi Jeda.
- `prefers-reduced-motion`: tanpa animasi, langsung ke keadaan akhir langkah.

## Yang tidak ada di gambar
- **Matriks sampai 6×6**: bilah dan angka mengecil bertahap. Angka tidak boleh di bawah 15px. Pecahan panjang seperti −11/12 harus muat.
- **[A | I] 6×6** punya 12 kolom: area bilah boleh digeser ke samping, halamannya tidak.
- **Lebih dari 15 langkah**: penggaris hanya memberi angka tiap 5, tetap bisa berhenti di setiap langkah. Daftar langkah bisa digulir dan mengikuti langkah aktif.
- **Contoh soal dan Pecahan/Desimal**: tombol teks di panel kontrol, sebaris dengan Hitung kalau muat.
- **Kotak salah**: garis dan latar merah lembut yang tetap terbaca di atas hijau, ditambah teks, jadi bukan warna saja.
- **Lebar layar**: 390, 768, 1280, dan 1920. Isi maksimal 1120px di tengah. Di bawah 860px jadi satu kolom seperti E dan F.
- **Latar**: matras tidak boleh pecah atau terlihat sambungannya di layar lebar atau halaman panjang.

## Jebakan teknis
- `backdrop-filter` tidak bekerja kalau elemen induknya punya `filter`, `opacity` di bawah 1, atau `clip-path`. Beri bayangan lewat elemen terpisah, bukan `filter: drop-shadow`.
- Bilah patah memakai dua salinan dengan `clip-path`. Lihat caranya di acuan C, dan sembunyikan salah satu salinan dari pembaca layar.
- Tanda minus tampil sebagai `−`, bukan `-`.

## Hindari
Kartu putih, bulatan gradasi, efek menyala, slogan, emoji, dan animasi muncul saat menggulir. Bas sudah menolak semuanya.
