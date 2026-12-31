# Spesifikasi

## Dari dosen
- Bisa diakses dan dijalankan online tanpa install.
- Reduksi matriks sampai eselon baris tereduksi.
- Determinan.
- Invers.
- Solusi SPL sampai lima variabel dan empat persamaan.
- Karya sendiri, tanpa paket atau library siap pakai.

Penilaian program (60%): hasil akurat, menangani semua kondisi (tidak punya invers, tidak ada solusi), estetika halaman, input, dan output, mudah dipakai, dan semua fitur menyatu dalam satu program.

## Lima tab
| Tab | Kolom b | Yang tampil |
|---|---|---|
| Semua | ya | solusi, determinan, rank, invers, dan pemutar langkah (acuan A) |
| SPL | ya | bilah besar, daftar langkah, penggaris, solusi |
| RREF | tidak | bilah besar, daftar langkah, penggaris, rank |
| Determinan | tidak | sama, kartu hasilnya determinan |
| Invers | tidak | sama, bilahnya [A &#124; I], kartu hasilnya invers |

Pindah tab tidak menghapus angka. Kalau sudah pernah dihitung, langsung hitung ulang untuk tab itu.
Di tab Semua, pemutar menampilkan langkah SPL.

## Input
- Baris dan kolom 1 sampai 6, lewat tombol kurang dan tambah.
- Angka bulat, desimal (titik atau koma), dan pecahan seperti 3/4. Kotak kosong berarti 0.
- Angka diketik langsung di bilah baris.
- Panah atas/bawah pindah baris, Enter menghitung, Tab pindah kotak.
- Tempel satu matriks sekaligus dari Excel atau teks.
- Salah input: kotaknya ditandai merah, dan pesan menyebut baris serta kolomnya. Hasil lama disembunyikan.
- Mengubah angka setelah dihitung: hasil lama disembunyikan sampai Hitung ditekan lagi.
- Tombol: Hitung, Kosongkan, Contoh soal, Pecahan/Desimal.

## Contoh soal
1. Solusi tunggal: A = [2 1 −1; −3 −1 2; −2 1 2], b = [8, −11, −3]. Hasil x = (2, 3, −1), det −1, invers [4 3 −1; −2 −2 1; 5 4 −1], 9 langkah.
2. 4 persamaan 5 variabel: A = [1 2 0 1 1; 0 1 1 0 2; 1 0 1 1 0; 2 1 0 0 1], b = [6, 5, 4, 3]. Hasil x₁ = 1/3, x₂ = 7/3 − r, x₃ = 8/3 − r, x₄ = 1 + r, x₅ = r, 11 langkah.
3. Tidak ada solusi: A = [1 1 1; 2 2 2; 1 −1 0], b = [3, 7, 1]. Baris ketiga menjadi 0 = 1, det 0, rank A 2.
4. Tidak punya invers: A = [1 2 3; 4 5 6; 7 8 9], b = [6, 15, 24]. Tak hingga banyak solusi, det 0.

Contoh 1 terisi dan sudah terhitung saat halaman dibuka.

## Kondisi khusus
- **Tidak ada solusi**: `solve()` memberi `type:'none'` dan `bad` (indeks baris mustahil). Tampilkan bilah patah dan kalimat penjelasnya (acuan C).
- **Tak hingga solusi**: `type:'many'`, `free` berisi indeks variabel bebas. Pakai parameter r, s, t, u, v, w.
- **Matriks tidak persegi**: determinan dan invers menampilkan "Hanya untuk matriks persegi, sedangkan ini 4×5."
- **Tidak punya invers**: sebut determinannya 0.
- **Solusi tunggal**: cek dengan memasukkan x ke semua persamaan, lalu tulis "Sudah dicek, cocok".
- **Tanpa langkah** (matriks sudah tereduksi): pemutar menulis "Tidak perlu operasi baris".

## Mesin
```js
const {parseNum, solve, rref, determinant, inverse, str} = Mesin;
solve(A, b)     // {type, particular, free, bad, M, steps, pivots, rank}
rref(A)         // {M, steps, pivots, rank}
determinant(A)  // {det, steps, M, sign, zeroCol}
inverse(A)      // {inv, M, steps, rank}, inv null kalau tidak ada
```
Angka adalah pecahan `[pembilang, penyebut]` BigInt. `parseNum(teks)` memberi null kalau tidak valid. `rank` dari `solve` adalah rank A.
Setiap langkah: `{type:'swap'|'scale'|'add', row, from, k, op, M, pv}`. Pakai `type`, `row`, `from`, dan `k` untuk animasi, `op` untuk teksnya.
