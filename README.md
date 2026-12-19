# sendang-explore.# Sendang Explore — paket siap dijalankan

Website informasi dan promosi potensi Desa Sendang, Kecamatan Donorojo, Kabupaten Pacitan. Menggunakan HTML, CSS, Vanilla JavaScript ES Modules, Supabase, dan Leaflet.

## Yang tersedia
- Halaman publik responsif: profil, wisata/potensi, UMKM, program, berita, galeri, kontak.
- Pencarian dan filter direktori.
- Peta Leaflet; marker hanya muncul jika koordinat valid diisi admin.
- Galeri foto dengan tampilan lightbox.
- Dashboard admin dengan login, pemeriksaan role, tambah/edit/hapus, dan status draf/terbit.
- Data tidak direkayasa: konten publik akan kosong sampai pengelola memasukkan data terverifikasi.

## Jalankan di komputer
1. Ekstrak ZIP.
2. Buka folder `sendang-explore-ready` di VS Code.
3. Jalankan `index.html` dengan Live Server (jangan buka lewat `file://`).
4. Halaman publik dapat dibuka. Untuk konten dinamis dan dashboard, lanjutkan konfigurasi Supabase di bawah.

## Aktifkan database dan dashboard
1. Buat project di Supabase.
2. Buka SQL Editor, jalankan seluruh isi `supabase-schema.sql`.
3. Buka Project Settings → API, salin Project URL dan anon/publishable key.
4. Masukkan keduanya ke `config.js`:
   - `supabaseUrl`: URL project.
   - `supabaseAnonKey`: anon/publishable key.
   - Jangan gunakan `service_role` key di website.
5. Buka Authentication → Users, buat akun admin (jangan aktifkan pendaftaran publik).
6. Salin UUID akun admin, lalu jalankan query berikut di SQL Editor dengan UUID yang benar:
   ```sql
   insert into public.user_roles (user_id, role)
   values ('UUID_ADMIN_ANDA', 'admin')
   on conflict (user_id) do update set role = 'admin';
   ```
7. Buka `admin.html`, login, lalu tambahkan data. Gunakan status “Terbitkan” setelah informasi diperiksa.

## Terbitkan ke internet gratis (GitHub Pages)
1. Buat repository baru di GitHub.
2. Unggah semua isi folder ini ke root repository, termasuk folder `js`.
3. Buka Settings → Pages.
4. Pilih Deploy from a branch, branch `main`, folder `/ (root)`, lalu Save.
5. Setelah proses selesai, alamat website biasanya `https://USERNAME.github.io/NAMA-REPOSITORY/`.

## Catatan
- Supabase belum terhubung sampai URL dan key milik pengelola dimasukkan. Karena itu, file ini siap dijalankan sebagai tampilan, tetapi database dan login admin perlu konfigurasi sekali.
- Data sejarah, profil, alamat, wisata, UMKM, foto, kontak, dan koordinat wajib dikonfirmasi sebelum diterbitkan.
- Tampilkan nomor kontak/foto UMKM hanya dengan persetujuan pemilik.
- Gunakan akun dan project yang nantinya dapat diserahkan kepada pengelola desa, bukan hanya akun pribadi mahasiswa.
