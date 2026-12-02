# POS TOKO – PWA (frontend terpisah)

Frontend ini di-host terpisah (GitHub Pages / Vercel / Netlify), sedangkan data tetap di Google Sheets lewat Apps Script.
Karena berjalan di domain sendiri (bukan iframe script.google.com), aplikasi bisa di-install ("Tambah ke Layar Utama") dengan ikon, splash screen, dan tampilan layar penuh.

## 1. Pasang backend (Apps Script)
1. Buka Google Sheet > Extensions > Apps Script. Ganti isi `Code.gs`, `Index.html`, `Stylesheet.html` dengan versi terbaru.
2. Deploy > **New deployment** > jenis **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone** (wajib "Anyone" agar PWA di domain lain bisa memanggil)
3. Salin URL web app (berakhiran `/exec`).
4. Setiap kali Code.gs diubah: Deploy > Manage deployments > ikon pensil > Version: **New version** > Deploy. URL tidak berubah.
5. Tes: buka `URL/exec?ping=1` di browser, harus muncul `{"ok":true,"r":"pong",...}`.

## 2. Atur frontend
Buka `config.js`, ganti isinya dengan URL tadi:

    window.POS_API = 'https://script.google.com/macros/s/XXXX/exec';

## 3. Hosting (pilih salah satu, harus HTTPS)
- **GitHub Pages**: upload semua isi folder ini ke repo, Settings > Pages > Branch `main` / root. File `.nojekyll` sudah disertakan.
- **Vercel / Netlify**: drag & drop folder ini. `vercel.json` dan `_headers` sudah mengatur agar `service-worker.js` dan `config.js` tidak tersangkut cache.

## 4. Install di HP
- Android (Chrome): buka URL, tombol **Pasang aplikasi** muncul di menu Akun, atau menu ⋮ > Instal aplikasi.
- iPhone/iPad (Safari): Bagikan > **Tambah ke Layar Utama**.
- Desktop (Chrome/Edge): ikon instal di address bar.

## 5. Memperbarui aplikasi
Jika `app.js` / `style.css` berubah, naikkan angka versi di tiga tempat: `?v=10` pada `index.html`, `VERSI` dan daftar `SHELL` di `service-worker.js` (mis. `pos-v11`, `?v=11`).

## Catatan penting
- Panggilan data memakai `fetch` POST bertipe `text/plain` (tanpa preflight CORS), sehingga tidak perlu pengaturan CORS khusus.
- Mode offline: tampilan aplikasi tetap terbuka, tetapi transaksi/simpan data butuh internet (ada pita merah "Offline"). Data tidak diantrekan.
- Keamanan: endpoint bisa dipanggil siapa saja yang tahu URL-nya, jadi akses dijaga PIN. Backend membatasi 15 percobaan PIN salah per 5 menit. Gunakan PIN 6 angka dan jangan sebar URL.
- Jika muncul "Tidak ada koneksi ke server": pastikan deployment Web app = **Anyone**, URL berakhiran `/exec` (bukan `/dev`), dan sudah deploy versi terbaru.
- iPhone dapat menghapus data situs bila aplikasi tidak dibuka lama; cukup login ulang.
