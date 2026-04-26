# Excel Staff Input Helper

Extension Google Chrome modern yang dirancang untuk mempercepat proses input kode staff di Microsoft Excel Online (SharePoint & Office Live). Dengan antarmuka yang premium dan fitur pencarian real-time, extension ini mengubah proses mengetik manual menjadi sistem klik-dan-tempel yang instan.

## 🚀 Fitur Utama

- **Premium UI/UX (v2.2)**: Antarmuka berbasis *Glassmorphism* dengan navigasi *Horizontal Scroll Chips* yang sangat halus.
- **Instant Auto-Copy Mode**: Klik nama staff, kode langsung tersalin ke clipboard dan fokus otomatis kembali ke Excel.
- **Dashboard Pengaturan (Storage Mode)**: Kelola database staff Anda sendiri melalui halaman Options tanpa perlu menyentuh kode program.
- **Smart Search**: Temukan nama atau kode staff dalam hitungan detik dengan fitur pencarian real-time.
- **Multi-Category Support**: Mendukung banyak kategori staff (Analis, Admin, Helper, dll) dengan tampilan yang tetap rapi.
- **Cross-Domain Support**: Berjalan lancar di SharePoint, Office Live, dan OfficeApps.

## 🛠️ Cara Instalasi (Manual)

Karena extension ini belum dipublikasikan secara global, Anda bisa memasangnya melalui mode pengembang:

1. Unduh atau salin folder `StarsExcel` ke komputer Anda.
2. Buka browser Chrome dan akses `chrome://extensions/`.
3. Aktifkan **Developer Mode** di pojok kanan atas.
4. Klik tombol **Load Unpacked**.
5. Pilih folder `StarsExcel` yang berisi file `manifest.json`.
6. Klik ikon **Puzzle (🧩)** di toolbar Chrome dan **Pin (📌)** extension ini agar ikonnya muncul di toolbar.

## 📋 Cara Penggunaan

1. Buka dokumen Excel di SharePoint atau Office Live.
2. **Klik pada sel** mana saja yang ingin Anda isi.
3. Popup **Excel Staff Helper** akan muncul secara otomatis di dekat kursor Anda.
4. Pilih kategori staff (geser ke samping jika banyak).
5. Klik **Nama Staff** yang diinginkan.
6. Popup akan tertutup otomatis. Tekan **`Ctrl + V`** di keyboard untuk memasukkan kodenya ke sel Excel.
7. Gunakan shortcut **`Ctrl + Space`** untuk memunculkan popup secara manual di mana saja.

## ⚙️ Mengelola Database Staff

Anda tidak perlu mengedit file `data.js` untuk mengubah nama staff. Gunakan Dashboard Pengaturan:

1. Klik kanan ikon **Excel Staff Helper** di toolbar Chrome.
2. Pilih **Options**.
3. Di Dashboard ini, Anda bisa menambah kategori baru, mengedit nama staff, atau menghapus data yang sudah lama.
4. Klik **Simpan Semua Perubahan** untuk memperbarui database.

## 📁 Struktur File

- `manifest.json`: Konfigurasi utama extension.
- `content.js`: Logika deteksi sel Excel dan injeksi popup.
- `style.css`: Desain antarmuka premium dan animasi.
- `options.html/js`: Antarmuka dashboard pengaturan staff.
- `data.js`: Cadangan database staff (fallback).
- `icon.png`: Ikon resmi aplikasi.

---
Dikembangkan oleh **@bintangprsda**
