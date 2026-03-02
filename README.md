
 ⚙️ Cara Menggunakan

 1. Setup Formspree (untuk menerima data ke email)

1. Buka [https://formspree.io](https://formspree.io) dan buat akun gratis
2. Buat project baru → klik "New Form"
3. Salin kode form Anda (contoh: `xpzgkbqr`)
4. Cari dan ganti `KODE_FORMSPREE_ANDA` di file-file berikut:
   - `pages/ppdb.html` → baris: `action="https://formspree.io/f/KODE_FORMSPREE_ANDA"`
   - `pages/kontak.html` → baris: `action="https://formspree.io/f/KODE_FORMSPREE_ANDA"`
5. Setelah diganti, data form akan langsung masuk ke email yang terdaftar di Formspree

 2. Sesuaikan Konten

- Nama sekolah: Cari `Inagata` dan ganti dengan nama sekolah Anda
- Alamat: Ubah di `pages/kontak.html` dan `pages/ppdb.html`
- No. telepon / email: Ubah di `pages/kontak.html` dan `pages/ppdb.html`
- Tahun PPDB: Ubah di `pages/ppdb.html` (gelombang, tanggal, biaya)
- Foto/gambar: Ganti SVG placeholder dengan tag `<img>` yang mengarah ke foto asli

 3. Hosting

Website ini adalah static HTML — bisa di-host di:
- Netlify (gratis) → drag & drop folder ke [netlify.com/drop](https://app.netlify.com/drop)
- Vercel (gratis) → upload via GitHub
- GitHub Pages (gratis)
- cPanel hosting biasa → upload semua file ke folder `public_html`

 ✅ Fitur PPDB

- Formulir multi-step 4 langkah (Data Siswa → Orang Tua → Dokumen → Konfirmasi)
- Validasi wajib isi sebelum bisa lanjut ke langkah berikutnya
- Upload dokumen dengan drag & drop
- Integrasi Formspree (data terkirim ke email)
- Nomor pendaftaran otomatis
- FAQ accordion
- Timeline jadwal PPDB

 🎨 Kustomisasi Warna

Buka `css/style.css` dan ubah bagian `:root`:

```css
:root {
  --primary:   1a6fb5;  / Warna utama (biru) /
  --secondary: 00c9a7;  / Warna sekunder (hijau toska) /
  --accent:    3db8e8;  / Warna aksen (biru muda) /
  --dark:      1a2340;  / Warna teks gelap /
}
```

 📝 Catatan

- Tanpa database — data tersimpan via Formspree ke email
- Formspree gratis: 50 submission/bulan (upgrade jika perlu lebih)
- Untuk fitur lebih canggih (cek status pendaftaran, admin dashboard), diperlukan backend
