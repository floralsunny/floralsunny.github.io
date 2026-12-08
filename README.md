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
Jika `app.js` / `style.css` berubah, naikkan angka versi di tiga tempat: `?v=17` pada `index.html`, `VERSI` dan daftar `SHELL` di `service-worker.js` (mis. `pos-v17`, `?v=17`).

## Catatan penting
- Panggilan data memakai `fetch` POST bertipe `text/plain` (tanpa preflight CORS), sehingga tidak perlu pengaturan CORS khusus.
- Mode offline: tampilan aplikasi tetap terbuka, tetapi transaksi/simpan data butuh internet (ada pita merah "Offline"). Data tidak diantrekan.
- Keamanan: endpoint bisa dipanggil siapa saja yang tahu URL-nya, jadi akses dijaga PIN. Backend membatasi 15 percobaan PIN salah per 5 menit. Gunakan PIN 6 angka dan jangan sebar URL.
- Jika muncul "Tidak ada koneksi ke server": pastikan deployment Web app = **Anyone**, URL berakhiran `/exec` (bukan `/dev`), dan sudah deploy versi terbaru.
- iPhone dapat menghapus data situs bila aplikasi tidak dibuka lama; cukup login ulang.

## Catatan tampilan (v11)
- HP: menu tab bawah (4 menu utama + tombol Menu), keranjang kasir berupa bottom-sheet dengan bilah "N item · total" di atas menu. Tablet: tab bawah penuh + kasir 2 panel. Desktop (>= 1024 px): sidebar kiri.
- Ikon aplikasi: `icons/icon.svg` (sumber) dan PNG 192/512/maskable/apple-touch. Ganti file ini bila ingin logo toko sendiri, lalu naikkan versi cache.

## Catatan versi v12
- Semua tanggal berupa kalender klik-pilih (tidak perlu mengetik). Riwayat order punya pilihan Hari ini, Kemarin, Minggu ini, Bulan ini, Semua.
- Menu baru **HPP Maker** (simulator & penilaian harga, audit harga semua produk, skenario tersimpan). Beri akses lewat Akun > Peran.
- Dashboard, Kas, Produksi, Pengeluaran, Pemasukan, Laba rugi tampil instan dari data terakhir lalu menyegarkan diri; backend menyimpan hasil query sampai data berubah.
- **Wajib deploy ulang Code.gs** (Manage deployments > New version) agar menu baru dan cache query aktif.

## Catatan versi v13 (F&B)
- **Menu baru:** Antrian (dapur / bar), Promo, Pelanggan (CRM mini), Jadwal Produksi. Beri akses di Akun > Peran.
- **Kas > Hutang & piutang**, ekspor Excel di semua menu, kalender klik-pilih, checkbox dirapikan, pratinjau struk 58 / 80 mm + tiket dapur / bar.
- **Perangkat ini** (Akun): sambungkan printer (Bluetooth BLE, USB, Serial, RawBT), cetak otomatis struk / tiket, peran perangkat dapur / bar, notifikasi.
- Setiap produk punya pilihan **Cetak tiket ke** (Dapur / Bar / Tidak dicetak). Kosong dianggap Dapur.
- **Wajib deploy ulang Code.gs** (versi baru). Sheet baru (Promo, Pelanggan, Hutang) dan kolom baru dibuat otomatis.
- Printer Bluetooth langsung dan notifikasi memakai Web Bluetooth / Notification API: butuh Chrome (Android / desktop) dan HTTPS (GitHub Pages sudah HTTPS). iPhone / Safari tidak mendukung Web Bluetooth.

## Catatan versi v14
- Perbaikan: tanggal & jam order yang diubah (admin) saat edit dari Riwayat kini tersimpan, dan tanggal di struk ikut berubah.
- HPP Maker: grafik titik impas (BEP) dan grafik pembagian harga jual (bahan, biaya, potongan, laba).

## Catatan versi v15
- Perbaikan urutan: daftar order/kas kini diurutkan menurut tanggal & jam, bukan urutan baris di Sheet. Order lama yang diedit tidak lagi muncul di paling atas.
- Tombol urut **Terbaru / Terlama** di Riwayat order, Kas, Pengeluaran, Pemasukan, Riwayat produksi, dan Log order dihapus.

## Catatan versi v16
- **Pengeluaran > Belanja Bahan Baku:** banyak bahan sekaligus dalam satu simpan (tiap bahan tetap punya baris Kas sendiri, bisa dihapus satu per satu).
- **Foto struk belanja:** ambil foto / pilih dari galeri, item dibaca otomatis lalu dicocokkan ke bahan. Hasil bisa dikoreksi sebelum disimpan.
- Pengaktifan pemindai (sekali saja, oleh admin):
  1. Buat API key di console.anthropic.com (akun API berbayar per pemakaian).
  2. Tempel `Code.gs` baru, di editor Apps Script pilih fungsi **authorize** lalu Run dan izinkan akses koneksi keluar, kemudian deploy versi baru.
  3. Di aplikasi: Akun > Pemindai struk (AI), isi API key, pilih model, Simpan.
- Key hanya disimpan di Script Properties server, tidak pernah dikirim ke perangkat. Batas 100 struk per hari.

## Catatan versi v17
- Katalog kasir: gelembung angka di pojok kanan atas tiap produk menunjukkan jumlah di pesanan (varian dijumlah per produk), dengan animasi pop dan efek +1 saat produk ditambahkan.
