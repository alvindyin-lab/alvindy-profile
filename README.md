# Alvin Dwi Yunianto — Supabase Portfolio

Website statis modular, tanpa build process. Supabase adalah sumber konten utama; GitHub Pages hanya hosting. Tampilan dan media dari versi portfolio sebelumnya dipertahankan, backend dan admin diganti. Tidak ada token GitHub atau vault.

## 1. Persiapan
- Ekstrak ZIP ke folder baru, jangan menimpa project lama. Simpan backup JSON dan database lama secara privat.
- Project Supabase yang sudah dibuat harus memiliki 8 record `public.portfolio_content`, trigger `updated_at`, RLS admin UID, akun email/password, registrasi publik nonaktif, dan bucket `portfolio-media` (public, 10 MB, JPEG/PNG/WebP/PDF). Periksa tidak ada policy tulis lain yang terlalu luas.
- Isi `assets/js/config/backend.js`: Project URL, Publishable Key (`sb_publishable_...`), dan UID admin dari Authentication > Users. Jangan memakai secret/service_role/database password. UID bukan rahasia; RLS adalah otoritas akses.
- SQL Editor: jalankan `setup/05-publication-rpc.sql` untuk publikasi atomik dengan pemeriksaan revisi. Jangan jalankan migrasi JSON lama lagi jika sudah ada data.
- Review semua isi JSON dan PDF/gambar, termasuk kontak, proyek yang disembunyikan, dan informasi dalam CV/sertifikat. Jika semua boleh publik, jalankan `setup/06-enable-public-read.sql`. Jika tidak, hapus/pisahkan data privat dahulu. `setup/07-disable-public-read.sql` menutup akses baca publik lagi. Media bucket publik dan file statis GitHub tetap dapat diakses terpisah.

## 2. Jalankan lokal
Dari root folder, terminal Windows: `py -m http.server 5500` (atau `python -m http.server 5500`).
- Website: http://localhost:5500/
- Admin: http://localhost:5500/admin/
- Login dengan akun Supabase. Ubah teks kecil, pastikan status draft berubah saat kembali ke Dashboard. Publikasikan, refresh website publik, cek hasil, lalu kembalikan teks bila perlu.
- Coba upload gambar/PDF publik kecil; cek URL dan viewer. Uji logout, reload, idle 15 menit, login akun yang salah. Jangan menggunakan akun produksi untuk pengujian destruktif.
- Uji dua tab admin: publikasi dari tab A, lalu tab B dengan revisi lama harus ditolak. Salin draft yang diperlukan sebelum login ulang.
- Uji anon SELECT berhasil setelah policy publik; anon INSERT/UPDATE/DELETE dan upload harus ditolak. Uji akun non-admin (jika ada) tidak dapat menulis. SQL Editor berjalan dengan hak tinggi, bukan simulasi anon.

## 3. Dependency dan CSP
Supabase SDK UMD versi 2.49.4 dipanggil dari jsDelivr; PDF.js versi yang sudah digunakan pada portfolio lama dipanggil dari cdnjs. Internet diperlukan. URL CDN belum diuji pada lingkungan pembuatan paket. Untuk self-host SDK, unduh distribusi UMD yang sama ke `assets/js/vendor/supabase.min.js`, ganti kedua tag script HTML dengan path lokal yang sesuai, hapus jsDelivr dari script-src. Tinjau versi dan pembaruan keamanan sebelum produksi. CSP admin mengizinkan koneksi ke subdomain Supabase; dapat dipersempit ke URL project sendiri. CSP publik mengizinkan HTTPS untuk media/PDF eksternal dan inline style untuk viewer lama.

## 4. Struktur
- `assets/js/config/backend.js`: konfigurasi terpusat.
- `assets/js/core/`: singleton client dan validasi URL.
- `assets/js/services/`: content, auth, storage.
- `assets/js/components/`: komponen website publik yang dipertahankan.
- `assets/js/admin/`: schema-driven forms, login, dashboard, security, session.
- `assets/css/`: tema dan styling modular.
- `setup/`: SQL tambahan, tidak perlu dipublikasikan.

## 5. Deployment
Setelah pengujian berhasil, backup repository lama. Salin source ke root repo GitHub Pages; jangan sertakan folder setup, backup, atau kredensial. Hapus file service GitHub/vault lama dari versi baru. Pastikan Pages menggunakan branch yang benar. Setelah backend baru stabil, cabut PAT lama dan bersihkan credential vault browser lama. File JSON lama di repo/history mungkin tetap publik; review informasi pribadi dan riwayat repo.

## 6. Batasan
- Sesi dan draft hanya di memori; reload/logout/idle menghapus draft. Timeout adalah kontrol UI, bukan batas token server. Password recovery melalui dashboard Supabase, belum ada UI recovery.
- File baru diunggah saat publikasi, tetapi Storage dan transaksi database terpisah; kegagalan publikasi dapat meninggalkan file publik tanpa referensi. Bersihkan secara manual setelah memastikan file tidak digunakan. Penghapusan referensi tidak menghapus objek fisik.
- Visibilitas section hanya mengontrol tampilan, bukan kerahasiaan. Data publik bisa dibaca melalui API.
- File media lama tetap di path statis. Review CV dan sertifikat sebelum deploy. Tidak ada salinan JSON lokal sebagai fallback; database/SDK tidak tersedia berarti konten gagal dimuat.
- Pemeriksaan sintaks dan mapping lokal bukan pengujian live Supabase. Pengujian browser, CSP, SDK, RLS, storage, dan SQL RPC harus dilakukan pada project Anda.
