# Admin GitHub-only

Tidak ada Supabase, backend tambahan, npm, atau database server. Data publik berada di assets/data/*.json. Semua perubahan formulir dan upload ditahan dalam memori sampai Publikasikan. Satu commit Git berisi JSON dan media yang dirujuk. File lama tidak dihapus dari repository maupun riwayat Git.

## Instalasi
1. Backup repository lama. Ekstrak ZIP ke root repository alvindyin-lab/alvindy-profile. Hapus file lama assets/js/data/portfolio-data.js, database/setup.sql dan konfigurasi Supabase yang tidak dipakai. Commit seluruh file baru, termasuk assets/data. Jangan menimpa data produksi yang lebih baru tanpa backup.
2. Periksa assets/js/config/backend.js: owner, repo, branch dan admin (login GitHub pribadi) harus sesuai. Default main. Jangan masukkan token ke file ini.
3. GitHub Settings > Pages > Build and deployment > Deploy from a branch > main / (root). Jika memakai workflow Pages khusus, sesuaikan workflow tersebut atau gunakan deployment branch. Branch protection harus mengizinkan commit admin; jangan menonaktifkan perlindungan tanpa memahami konsekuensi.
4. Buka https://github.com/settings/personal-access-tokens > Generate new token. Pilih expiration pendek, resource owner yang benar, Only select repositories > alvindy-profile, Repository permissions > Contents: Read and write; Metadata: Read (otomatis). Jangan beri izin lain. Aktifkan 2FA akun GitHub. Token harus dibuat oleh akun admin yang dikonfigurasi.
5. Buka website /admin/ melalui HTTPS. Masukkan token github_pat_... langsung di formulir, bukan chat, URL, atau source code. Token hanya dalam memori. Reload atau Keluar menghapus sesi dan draft. Tidak ada link admin di website publik. HTML admin dapat ditemukan publik; otorisasi perubahan ditegakkan oleh GitHub, bukan pemeriksaan username di browser.
6. Edit data, tambah/hapus/urutkan entri, pilih media. Klik Publikasikan. Periksa commit di GitHub dan status deployment Pages. Perubahan muncul setelah deployment berhasil. Token yang hanya memiliki izin baca dapat membuka editor tetapi publikasi akan ditolak GitHub.
7. Jika branch berubah sejak login, publikasi ditolak untuk mencegah overwrite. Simpan catatan draft, login ulang dan gabungkan perubahan. Jika request gagal setelah commit dibuat, cek branch sebelum mengulang. Jangan force push.

## Lokal
Jalankan Live Server atau python -m http.server 8000 di root. Buka http://localhost:8000/. Admin lokal tetap menulis repository asli ketika Publikasikan; gunakan repository uji dan konfigurasi terpisah untuk pengujian. Tidak ada mode login palsu.

## Pengembangan
- assets/data: delapan kelompok JSON; pemetaan ada di services/content.js.
- assets/js/admin/schema.js: konfigurasi field dan menu; forms.js: reusable form builder; main.js: shell dan navigasi SPA.
- assets/js/services/github.js: autentikasi, staging media, Git blob/tree/commit/ref API. Tidak menggunakan force update.
- assets/js/components: kartu, layout, filter, gallery, PDF viewer publik.
- assets/js/main.js: render data publik. Tambahkan field pada JSON, schema, dan renderer jika ingin menampilkan field baru.

## Privasi dan batasan
Semua JSON dan media di repository publik dapat diakses tanpa login. Jangan simpan NIK, rekening, password, token atau dokumen privat. Periksa CV dan sertifikat asli sebelum publikasi. Menghapus referensi tidak menghapus file lama; riwayat Git tetap menyimpan versi sebelumnya. Upload dibatasi 10 MB per file, tipe JPG/PNG/WebP/PDF. Token memberi akses Contents ke seluruh repository yang dipilih, bukan hanya JSON; cabut token jika bocor. Tidak ada penyimpanan draft permanen. Pendidikan dan sertifikasi mengikuti satu entri pada renderer lama. Kategori proyek berasal dari data proyek. PDF viewer lama masih memakai CDN PDF.js. Uji browser, token, GitHub API dan deployment dengan repository uji sebelum produksi.
