# Alvin Dwi Yunianto — Dark Navy Portfolio

Website profil dan portofolio single-page, HTML5 + CSS3 + Vanilla JavaScript. Tidak menggunakan framework, CDN, font eksternal, atau library. Semua informasi profesional bersumber dari CV ATS ALVIN DY.docx; proyek merupakan ringkasan kontribusi di CV, bukan klaim karya tambahan.

## Menjalankan

1. Ekstrak ZIP dan buka folder `alvin-portfolio-blue` di VS Code.
2. Buka `index.html` di browser atau gunakan ekstensi Live Server. Tidak perlu npm.
3. Jika ingin server lokal tanpa ekstensi, jalankan `python -m http.server 8000` dari folder tersebut dan buka `http://localhost:8000`.

## Struktur

```
alvin-portfolio-blue/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   ├── base.css          # Reset, spacing, tipografi
    │   ├── theme.css         # Design tokens warna
    │   ├── components.css    # Navbar, footer, tombol, kartu, filter
    │   ├── sections.css      # Layout semua bagian
    │   └── responsive.css    # Mobile, tablet, print, reduced motion
    ├── js/
    │   ├── data/portfolio-data.js  # Data CV, portofolio dan kontak
    │   ├── components/
    │   │   ├── layout.js     # Navbar/footer reusable
    │   │   ├── cards.js      # Template kartu dan ikon
    │   │   └── filters.js    # Filter reusable
    │   └── main.js          # Render data dan logika interaksi
    ├── images/
    │   ├── hero-landscape.svg  # Ilustrasi dekoratif, bukan lokasi asli
    │   └── favicon.svg
    └── documents/CV-Alvin-Dwi-Yunianto.docx
```

## Mengubah konten dan mengembangkan

- Edit `assets/js/data/portfolio-data.js` untuk pengalaman, keahlian, prestasi, sertifikasi, proyek, dan informasi kontak. Deskripsi hero dan nama pada header/HTML juga bisa diedit di `index.html` dan `layout.js`. `projects[].idx` merujuk indeks pengalaman yang relevan; pertahankan rujukan ini ketika mengubah urutan pengalaman.
- Untuk foto profil: masukkan foto asli ke `assets/images/profile.jpg`, kemudian isi `identity.photo` dengan `assets/images/profile.jpg`. Kosongkan nilainya untuk monogram ADY.
- Untuk mengubah background hero, edit `hero-landscape.svg` atau properti `.hero` pada `sections.css`.
- Untuk mengubah warna, edit token di `theme.css`.
- Navbar/footer dapat digunakan di halaman lain: gunakan `<div data-layout="header"></div>` dan `<div data-layout="footer"></div>`; muat file CSS dan JS sesuai urutan index. Untuk halaman tambahan di root, atur `<body data-home="index.html">` agar tautan menuju section halaman utama. Untuk halaman di subfolder, sesuaikan path script, CSS, `data-home` dan aset.
- Kartu pengalaman menggunakan elemen HTML `details`; filter kategori dan tautan proyek ke pengalaman bekerja tanpa backend.

## Catatan validasi konten

- CV mencantumkan dua periode pendidikan yang berbeda: 2022–2026 dan Maret 2026 – Sekarang. Keduanya ditampilkan dengan catatan konfirmasi, tidak dikoreksi berdasarkan dugaan.
- Tidak ada foto asli, screenshot CRM, atau dokumentasi proyek yang dilampirkan. Monogram dan ilustrasi vektor merupakan elemen desain, bukan bukti pekerjaan. Tidak ada perusahaan klien atau testimoni tambahan.
- CV asli disertakan untuk fungsi Unduh CV. Periksa kembali izin publikasi data kontak serta isi CV sebelum hosting.
- Website belum di-hosting. Tautan kontak mengarah ke aplikasi email/telepon atau LinkedIn; tidak ada formulir backend.
