# 🏭 Papan Pabrik Kata

Permainan belajar Bahasa Indonesia berbasis web untuk siswa Sekolah Dasar. Anak mengetuk kartu awalan, kata dasar, dan akhiran untuk merakit kata berimbuhan, lalu melihat langsung bagaimana kata terbentuk, termasuk aturan peluluhan huruf **K, T, S, P**. Tampilannya meniru papan magnet kelas dengan latar kayu dan kartu warna-warni.

## ✨ Fitur

Aplikasi punya tiga tab:

- **🏭 Rakit**: pilih prefiks (`me-`, `pe-`, `ber-`), kata dasar, dan sufiks (`-an`, `-kan`). Hasil rakitan muncul di papan beserta penjelasan fungsi imbuhan. Jika kombinasi belum lazim, anak diajak mencoba kombinasi lain.
- **🔁 Kata Ulang**: pilih sebuah kata (anak, buku, meja, mobil, kucing) untuk melihat bagaimana satu benda menjadi banyak, lengkap dengan emoji.
- **⭐ Kuis**: 6 soal pilihan ganda dengan urutan jawaban diacak, umpan balik langsung, dan skor akhir.

### Peluluhan KSTP

Saat kata dasar berawalan huruf **k, t, s, atau p** digabung dengan `me-` atau `pe-`, huruf awalnya luluh. Papan menampilkan penanda aturan yang sedang berlaku:

| Huruf awal | Berubah menjadi | Contoh |
|:---:|:---:|---|
| k | ng | kupas → mengupas, pengupas |
| t | n | tulis → menulis, penulis |
| s | ny | sapu → menyapu, penyapu |
| p | m | pukul → memukul, pemukul |

Penulisan keliru (misalnya ~~metulis~~) dicoret merah, lalu bentuk yang benar ditampilkan.

## 🗂️ Struktur Berkas

```
papan-pabrik-kata/
├── index.html   # Struktur halaman
├── style.css    # Tampilan dan tema
└── script.js    # Logika permainan
```

## 🚀 Cara Menjalankan

Tidak perlu instalasi atau proses build.

1. Unduh atau *clone* repositori ini.
2. Buka `index.html` di peramban.

Untuk mempublikasikannya lewat **GitHub Pages**: buka *Settings → Pages*, pilih branch `main` dan folder root, lalu simpan. Situs akan tersedia di `https://<username>.github.io/<nama-repo>/`.

## 🛠️ Teknologi

- HTML, CSS, dan JavaScript murni (*vanilla*), tanpa framework dan tanpa dependensi
- Font [Baloo 2](https://fonts.google.com/specimen/Baloo+2) dari Google Fonts (ada cadangan font sistem jika tidak terhubung ke internet)

## ♿ Aksesibilitas

- Mendukung mode terang dan gelap mengikuti pengaturan perangkat
- Menghormati preferensi `prefers-reduced-motion` (animasi dimatikan)
- Semua kartu adalah tombol yang bisa diakses lewat papan ketik, dengan indikator fokus yang jelas
- Tata letak responsif, nyaman dipakai di ponsel dan tablet

## 🧩 Menyesuaikan Konten

Semua data ada di bagian atas tiap seksi pada `script.js`:

| Ingin mengubah | Ubah variabel |
|---|---|
| Daftar awalan, kata dasar, akhiran | `PRE`, `ROOT`, `SUF` |
| Kata jadi yang dianggap benar | `OK` |
| Aturan penggabungan prefiks (peluluhan) | fungsi `aff()` |
| Kata dan emoji di tab Kata Ulang | `RU` |
| Soal kuis, pilihan, dan penjelasan | `Q` (jawaban benar selalu ditulis pertama; urutannya diacak otomatis saat tampil) |

Jika menambah kata dasar baru, pastikan juga menambahkan bentuk jadinya ke daftar `OK` agar dikenali sebagai kata yang benar.

## 🎯 Tujuan Pembelajaran

- Membedakan kata dasar dan imbuhan
- Memahami fungsi awalan `me-`, `pe-`, `ber-` serta akhiran `-an`, `-kan`
- Menerapkan aturan peluluhan huruf K, T, S, P
- Mengenali kata ulang sebagai penanda jamak

## 📄 Lisensi

Tambahkan lisensi pilihan Anda di sini (misalnya MIT).
