# 🍽️ MakanDip - Aplikasi Persebaran Tempat Makan UNDIP Tembalang

Aplikasi web interaktif untuk menemukan tempat makan di sekitar Universitas Diponegoro (UNDIP) Tembalang, Semarang dengan mudah!

## 📋 Daftar Isi
- [Fitur Utama](#fitur-utama)
- [Cara Penggunaan](#cara-penggunaan)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Struktur File](#struktur-file)
- [Instalasi](#instalasi)
- [Spesifikasi Desain](#spesifikasi-desain)

## ✨ Fitur Utama

### 1. **Peta Interaktif**
- Menggunakan Leaflet.js dan OpenStreetMap
- Menampilkan semua tempat makan sebagai markers
- Markers dapat diklik untuk melihat informasi singkat
- Automatic zoom dan pan untuk menampilkan hasil search

### 2. **Geolocation Pengguna**
- Meminta izin lokasi pengguna secara otomatis
- Menampilkan posisi pengguna dengan marker berbeda (warna hijau)
- Sistem otomatis menghitung jarak dari lokasi pengguna ke setiap tempat makan
- Default ke pusat UNDIP jika geolocation tidak tersedia

### 3. **Sistem Filter Lengkap**

#### Filter Nama
- Pencarian real-time nama tempat makan

#### Filter Rentang Harga
- < Rp10.000
- Rp10.000 - Rp20.000
- Rp20.000 - Rp35.000
- Rp35.000+

#### Filter Rentang Jarak
- < 500 m
- < 1 km
- < 2 km
- < 5 km

#### Filter Lokasi
- Sekitar UNDIP
- Tembalang Atas
- Tembalang Bawah
- Jalan Prof. Soedarto
- Tirto Agung
- Ngesrep
- Bulusan

#### Filter Kategori
- Warung Makan
- Restoran
- Cafe
- Makanan Indonesia
- Makanan Cepat Saji
- Minuman & Dessert

### 4. **Sistem Rekomendasi**
- Hasil ditampilkan dalam bentuk cards yang menarik
- Otomatis diurutkan berdasarkan jarak terdekat
- Menampilkan:
  - Nama tempat makan
  - Icon/emoji kategori
  - Jarak dari lokasi pengguna
  - Rating
  - Kisaran harga
  - Alamat singkat
  - Tombol "Lihat di Maps" untuk membuka di Google Maps

### 5. **Animasi & UX**
- Smooth transitions pada setiap interaksi
- Loading animation saat memproses pencarian
- Hover effects pada cards
- Markers muncul dengan efek smooth
- Toast notifications untuk feedback

### 6. **Responsive Design**
- Optimal untuk desktop (dua panel: filter kiri, peta kanan)
- Responsive untuk tablet (panel berjajaran)
- Mobile-friendly (panel berubah menjadi vertikal)
- Automatic map resizing

## 🚀 Cara Penggunaan

### Langkah-Langkah Dasar:

1. **Buka Aplikasi**
   - Buka file `index.html` di browser

2. **Izinkan Geolocation**
   - Browser akan meminta izin untuk mengakses lokasi Anda
   - Klik "Allow" untuk hasil yang lebih akurat

3. **Pilih Filter** (Opsional)
   - Gunakan panel kiri untuk memilih kriteria pencarian
   - Centang kategori, harga, jarak, atau lokasi yang diinginkan
   - Masukkan nama tempat makan di kolom pencarian

4. **Klik Tombol "Cari Tempat Makan"**
   - Sistem akan memproses filter dan menampilkan hasilnya
   - Hasil akan muncul sebagai cards di sidebar
   - Markers akan berubah di peta sesuai hasil

5. **Interaksi dengan Hasil**
   - Klik card untuk fokus pada marker di peta
   - Klik marker di peta untuk melihat popup informasi
   - Klik tombol "Lihat di Maps" untuk membuka di Google Maps

### Tips & Trik:

- **Pencarian Cepat**: Kosongkan semua filter untuk melihat semua 28 tempat makan
- **Tekan Enter**: Di kolom pencarian nama, tekan Enter untuk langsung search
- **Kombinasi Filter**: Gunakan multiple filters sekaligus untuk hasil yang lebih spesifik
- **Keyboard Shortcut**: Tekan Ctrl+Enter (atau Cmd+Enter di Mac) untuk search

## 🛠️ Teknologi yang Digunakan

### Frontend
- **HTML5**: Struktur semantik dan markup
- **CSS3**: Styling modern dengan CSS Variables dan Grid/Flexbox
- **Vanilla JavaScript**: Logic aplikasi tanpa dependencies berat

### Peta & Geolocation
- **Leaflet.js 1.9.4**: Library peta interaktif lightweight
- **OpenStreetMap**: Data peta open-source
- **Geolocation API**: Browser native geolocation

### Design
- **Minimalis Modern**: Desain bersih dengan fokus pada UX
- **Warna Netral**: Dominasi biru, hijau, dan oranye lembut
- **Responsive Design**: Mobile-first approach

## 📁 Struktur File

```
TUGAS KELOMPOK/
├── index.html       # Struktur HTML utama
├── styles.css       # Styling dan responsiveness
├── script.js        # Logic aplikasi dan interaksi
├── data.js          # Data mock tempat makan
└── README.md        # Dokumentasi (file ini)
```

### Penjelasan File:

**index.html**
- Header dengan logo dan tagline
- Sidebar dengan filter panel
- Map container untuk Leaflet
- Struktur semantic HTML5

**styles.css**
- CSS Variables untuk tema warna konsisten
- Grid/Flexbox untuk layout responsif
- Animasi dan transitions smooth
- Media queries untuk berbagai ukuran screen
- Custom scrollbar styling

**script.js**
- Inisialisasi Leaflet map
- Geolocation handling
- Filter logic dan search functionality
- Distance calculation dan sorting
- Event listeners dan interaksi user

**data.js**
- Array dengan 28 tempat makan
- Data termasuk: nama, koordinat, harga, rating, kategori, lokasi
- Helper function untuk distance calculation
- UNDIP center coordinates

## 💻 Instalasi

### Cara Cepat:
1. Download atau clone file dari folder ini
2. Pastikan semua file ada dalam satu folder
3. Buka `index.html` dengan browser apapun
4. Tidak perlu server atau instalasi dependencies!

### Requirements:
- Browser modern (Chrome, Firefox, Safari, Edge)
- Koneksi internet untuk load map tiles dan library
- Location permission direkomendasikan

## 🎨 Spesifikasi Desain

### Warna Palette:
- **Primary Blue**: `#4A90E2` - Tombol, header, highlight
- **Accent Green**: `#50C878` - User location, positive actions
- **Warning Orange**: `#FF9F43` - Food markers, ratings
- **Neutral**: `#F8F9FA` (light), `#2C3E50` (dark)

### Typography:
- **Font Family**: System fonts (San Francisco, Segoe UI, Roboto)
- **Heading Size**: 1.3-1.8rem
- **Body Size**: 0.9-1rem

### Layout:
- **Sidebar Width**: 350px (desktop), 100% (mobile)
- **Margin/Padding**: 1rem-2rem
- **Border Radius**: 6-8px
- **Box Shadow**: Subtle untuk depth

### Animasi:
- **Transition**: 0.3s cubic-bezier easing
- **Loading Spinner**: Rotate 0.8s infinite
- **Card Animation**: Staggered entry (50ms delay)

## 📊 Data Tempat Makan

Aplikasi sudah dilengkapi dengan **28 data tempat makan** di sekitar UNDIP Tembalang, mencakup:

- **Sekitar UNDIP**: Warung Nasi Kuning, Bakso Borobudur, KFC, dll
- **Tembalang Atas**: Nasi Goreng Istimewa, Soto Ayam, Toko Roti
- **Tembalang Bawah**: Mie Ayam Goreng, Warteg, Pizza Hut
- **Prof. Soedarto**: Restoran Minang, Ayam Betutu, Kopi Kita
- **Tirto Agung**: Gado-gado, Lumpia Semarang, Minuman Segar
- **Ngesrep**: Warung Soto Betawi, Pecel Lele, Kopi
- **Bulusan**: Ayam Goreng, Nasi Kucing, Kebab Turki

Setiap data mencakup:
- Koordinat GPS presisi
- Harga rata-rata
- Rating (0-5 bintang)
- Kategori makanan
- Lokasi area
- Alamat

## 🔄 Workflow Aplikasi

```
1. User membuka aplikasi
   ↓
2. Browser meminta izin geolocation
   ↓
3. Lokasi user ditampilkan di peta (marker hijau)
   ↓
4. Semua 28 tempat makan ditampilkan sebagai markers oranye
   ↓
5. User memilih filter di sidebar (opsional)
   ↓
6. User klik tombol "Cari Tempat Makan"
   ↓
7. Sistem:
   - Filter data sesuai kriteria
   - Hitung jarak dari user ke setiap tempat
   - Sort berdasarkan jarak terdekat
   - Display hasil sebagai cards
   - Update markers di peta
   ↓
8. User dapat:
   - Klik card untuk focus di peta
   - Klik marker untuk popup info
   - Klik "Lihat di Maps" untuk Google Maps
   ↓
9. Filter lagi atau ubah kriteria untuk hasil berbeda
```

## 🎯 User Experience Priorities

1. **Intuitif**: Mudah dipahami mahasiswa baru
2. **Cepat**: Response time minimal untuk search
3. **Akurat**: Distance calculation presisi
4. **Menarik**: Animasi dan visual yang smooth
5. **Accessible**: Responsif di semua device

## 🐛 Troubleshooting

### Peta tidak loading?
- Periksa koneksi internet
- Tunggu beberapa detik untuk tile load
- Refresh browser

### Geolocation tidak bekerja?
- Pastikan browser mendukung geolocation API
- Check privacy/permission settings
- Aplikasi akan default ke pusat UNDIP

### Marker tidak muncul?
- Refresh halaman
- Clear browser cache
- Pastikan data.js loaded dengan benar

### Filter tidak bekerja?
- Pastikan JavaScript enabled di browser
- Cek console untuk error messages
- Try hard refresh (Ctrl+Shift+R)

## 📝 Lisensi & Kredit

- **Map Tiles**: OpenStreetMap (ODbL)
- **Library Peta**: Leaflet.js (BSD 2-Clause)
- **Font**: System fonts default

## 👥 Info Tim

Dibuat untuk Project Kelompok - Persebaran Tempat Makan UNDIP Tembalang

## 📞 Support & Feedback

Untuk pertanyaan atau saran, silakan hubungi tim pengembang.

---

**Version**: 1.0  
**Last Updated**: Juni 2026  
**Status**: ✅ Siap Produksi
