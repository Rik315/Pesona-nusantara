# PesonaNusantara

PesonaNusantara adalah portal informasi wisata Indonesia dengan panduan rute, waktu kunjungan, daya tarik, fasilitas, dan ulasan untuk 10 destinasi. Proyek ini dibuat sebagai tugas mata kuliah **Pemrograman Web Dasar** di Universitas Indraprasta PGRI (UNINDRA).

Situs berjalan sepenuhnya di browser tanpa backend. Tidak ada pemesanan tiket atau pengiriman ulasan ke server.

## Fitur

- Pencarian destinasi berdasarkan nama, provinsi, wilayah, kategori, dan informasi terkait.
- Filter berdasarkan wilayah dan jenis wisata.
- Carousel destinasi unggulan.
- Detail destinasi berisi deskripsi, waktu kunjungan, rute, daya tarik, dan fasilitas.
- Ulasan dengan rating 1–5; ulasan disimpan pada browser yang digunakan.
- Daftar destinasi tersimpan, dengan opsi untuk menghapus atau membatalkan penghapusan.
- Pop-up perkenalan di beranda dengan pilihan untuk tidak menampilkannya lagi.
- Tampilan responsif dan animasi yang menghormati pengaturan reduced motion perangkat.

## Teknologi

- HTML5, CSS3, dan JavaScript ES6.
- Bootstrap 5.3.8 untuk komponen dan layout.
- CSS glassmorphism / liquid glass dan font sistem (Apple system font dengan fallback).
- `localStorage` untuk menyimpan favorit, ulasan, dan pilihan pop-up perkenalan.
- Gambar destinasi dimuat dari Wikimedia Commons.

## Menjalankan proyek

1. Buka folder proyek di Visual Studio Code.
2. Pasang ekstensi **Live Server**.
3. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
4. Gunakan menu **Tentang Kelompok** untuk melihat profil kelompok.

Koneksi internet diperlukan untuk memuat Bootstrap dari CDN dan foto dari Wikimedia Commons. Font memakai font sistem sehingga tidak memerlukan unduhan font tambahan.

## Struktur proyek

```text
PesonaNusantara/
├── index.html                 # Beranda dan komponen interaktif
├── about.html                 # Profil anggota dan informasi proyek
├── README.md
└── assets/
    ├── css/
    │   └── liquid-glass.css   # Gaya, layout, dan responsivitas
    ├── js/
    │   └── app.js             # Data destinasi dan interaksi
    └── img/
        └── BACA-INI.txt       # Catatan folder gambar
```

Foto anggota dirujuk dari `assets/img/` oleh `about.html`. Jika foto tidak tersedia, aplikasi menampilkan avatar berisi inisial nama.

## Destinasi

| No. | Destinasi | Provinsi | Wilayah |
|---:|---|---|---|
| 1 | Ubud & Tegalalang | Bali | Bali & Nusa Tenggara |
| 2 | Candi Borobudur | Jawa Tengah | Jawa |
| 3 | Kaldera Gunung Bromo | Jawa Timur | Jawa |
| 4 | Danau Toba & Samosir | Sumatera Utara | Sumatera |
| 5 | Labuan Bajo & Pulau Padar | Nusa Tenggara Timur | Bali & Nusa Tenggara |
| 6 | Kepulauan Raja Ampat | Papua Barat Daya | Papua |
| 7 | Kota Tua & Pelataran Monas | DKI Jakarta | Jawa |
| 8 | Dataran Tinggi Dieng | Jawa Tengah | Jawa |
| 9 | Istana Maimun Medan | Sumatera Utara | Sumatera |
| 10 | Danau Kelimutu & Sumba | Nusa Tenggara Timur | Bali & Nusa Tenggara |

## Anggota kelompok

1. Thariq Anugrah (Atha)
2. Adit
3. Jay
4. Jeki
5. Rapi
6. Rifqi

## Fungsi utama di `assets/js/app.js`

### Data dan utilitas

- `findDestination`, `escapeHTML`, `$`, dan `$$`: mencari data/elemen dan menyiapkan teks untuk ditampilkan dengan aman.
- `storage.get` dan `storage.set`: membaca serta menyimpan data JSON pada `localStorage`.
- `imageURL`, `creditURL`, `svgURI`, `placeholder`, `avatar`, dan `applyFallback`: memuat foto, menampilkan kredit, dan menyediakan gambar pengganti.

### Destinasi dan ulasan

- `getFiltered`, `selectRegion`, `selectTag`, `movePill`, `cardTemplate`, dan `renderGrid`: memfilter serta merender kartu destinasi.
- `initFilters` dan `initCarousel`: menyiapkan kontrol filter dan carousel.
- `openDetail`, `renderReviews`, `averageRating`, `ratingLabel`, dan `initReviewForm`: mengelola detail destinasi, rating, dan ulasan.

### Favorit dan antarmuka

- `isFavorite`, `saveFavorites`, `toggleFavorite`, `syncFavoriteButtons`, dan `renderFavorites`: mengelola daftar destinasi tersimpan.
- `showToast`: menampilkan notifikasi dan tindakan opsional.
- `handleClick`: menangani aksi klik pada kartu, favorit, dan ulasan.
- `init`: memasang event listener dan menyiapkan komponen halaman.
- `initWelcome`: menampilkan pop-up perkenalan sesuai pilihan pengguna.
- `revealObserver`: menampilkan elemen saat masuk ke area pandang.

## Penyimpanan dan catatan

- Favorit (`pn_favorites`), ulasan (`pn_reviews`), dan pilihan pop-up (`pn_hide_welcome`) disimpan di browser masing-masing. Data tidak dibagikan antarperangkat dan dapat hilang jika data situs dihapus.
- Informasi rute dan waktu kunjungan dapat berubah. Periksa kanal resmi pengelola sebelum berangkat.
- Foto destinasi berasal dari [Wikimedia Commons](https://commons.wikimedia.org); kredit foto tersedia pada detail destinasi.
