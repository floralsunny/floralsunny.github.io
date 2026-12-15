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
Jika `app.js` / `style.css` berubah, naikkan angka versi di tiga tempat: `?v=22` pada `index.html`, `VERSI` dan daftar `SHELL` di `service-worker.js` (mis. `pos-v22`, `?v=22`).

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

## Catatan versi v18: Rekening
- Menu baru **Rekening** (beri akses di Akun > Peran): daftar rekening tunai / bank / e-wallet, saldo per rekening, tambah / ubah / nonaktifkan / hapus, **Transfer** antar rekening, **Atur saldo** (rekonsiliasi), **Mutasi** dengan saldo berjalan.
- Dua rekening dibuat otomatis: **Kas Tunai** dan **QRIS**. Riwayat lama tetap di dua rekening itu, saldo tidak berubah.
- Pembayaran Tunai di kasir masuk ke *kas tunai utama*, pembayaran QRIS masuk ke *rekening tujuan QRIS* (bisa diganti ke rekening bank).
- **MDR QRIS** diisi per rekening tujuan (default 0%). Bila lebih dari 0%, tiap penjualan QRIS otomatis mencatat biaya "MDR QRIS".
- Pengeluaran, Pemasukan, Hutang & piutang, dan Kas punya pilihan rekening. Transfer tidak masuk Laba Rugi; selisih saldo dan biaya bank dicatat sebagai biaya.
- **Deploy ulang Code.gs** (versi baru). Kolom `rek` dan sheet Rekening dibuat otomatis.

## Catatan versi v19
- **Perbaikan penting:** beberapa tombol saling menimpa karena nama handler sama (hapus produksi memicu hapus promo; tombol Resep bentrok dengan Rekening; hapus produk di Resep bentrok dengan hapus pemasukan). Semua dipisah, dan ada pemeriksaan otomatis agar tidak terulang.
- **Arsip produk:** tombol Arsipkan / Aktifkan di menu Produk (filter Aktif / Arsip / Semua). Produk arsip tidak tampil di kasir dan tidak bisa dijual, riwayat dan resep tetap utuh.
- **Opname produk jadi:** tab baru di menu Opname, plus tombol Edit stok di daftar Produk. Selisih dicatat sebagai Material Loss.
- **R&D resep:** menu baru R&D (beri akses di Akun > Peran). Uji coba produksi mengurangi stok bahan, tercatat di riwayat produksi (tanda R&D) dan sebagai Biaya R&D, tanpa menambah stok produk. Tombol Gunakan resep membuat Resep master.
- Deploy ulang Code.gs (versi baru). Kolom `arsip`, `rnd` dan sheet `Rnd` dibuat otomatis.

## Catatan versi v20
- Struk utama tidak lagi menampilkan nomor antrian (hanya tiket Dapur / Bar dan menu Antrian).
- **Kecepatan kasir:** simpan order lebih ringan (tanpa memindai seluruh kolom ID, katalog dari cache, nomor transaksi + antrian dalam satu tulis, cache dibersihkan sekali per order, sheet dibuka sekali). Keep-warm tiap 3 menit saat aplikasi kasir terbuka. Tombol Bayar menampilkan "Menyimpan...". Kartu **Kecepatan aplikasi** di Akun menampilkan waktu server vs total.
- Deploy ulang Code.gs (versi baru).

## Catatan versi v21: opsi & add-on, fitur dapat dimatikan
- **Opsi & Add-on menu** (menu baru, nonaktif bawaan): pilihan saat memesan, mis. *Tanpa stiker (white label)*: stok stiker tidak dikurangi dan biayanya keluar dari HPP. Add-on (extra topping) bisa menambah harga dan memakai stok bahan. Template Label / Topping / Level gula tersedia.
- **Akun > Fitur & modul** (admin): saklar untuk Opsi & add-on, Antrian, Promo, Pelanggan, Jadwal produksi, R&D, HPP Maker, dan Hutang & piutang. Yang dimatikan hilang dari menu semua pengguna (termasuk admin) dan tidak dimuat.
- Menu dikelompokkan (Penjualan, Produksi & stok, Keuangan, Sistem) di sidebar desktop dan di lembar Menu HP.
- Stiker harus berupa **bahan khusus varian** di Resep agar stoknya hanya berkurang saat terjual. Pemakaian stok di opsi dihitung server saat bayar.
- Deploy ulang Code.gs (versi baru). Sheet Opsi dibuat otomatis.

## Catatan versi v22: pembayaran biaya produksi tanpa hitungan ganda
- Kategori Pengeluaran baru: **Upah Produksi (di HPP)**, **Kemasan & Label (di HPP)**, **Biaya Produksi Lain (di HPP)**. Kategori apa pun yang berakhiran "(di HPP)" tidak dihitung sebagai biaya operasional di Laba Rugi, tetapi tetap mengurangi kas / saldo rekening.
- Laba Rugi menampilkan kartu **Biaya produksi yang sudah di HPP**: dibayar vs tercatat di HPP, beserta selisihnya.
- Peringatan otomatis bila Pengeluaran menyebut upah / kemasan tetapi dicatat sebagai biaya operasional biasa.
- Deploy ulang Code.gs (versi baru).
