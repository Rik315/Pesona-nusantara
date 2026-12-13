/* =========================================================
   PesonaNusantara - app.js 
   Dipakai oleh index.html dan about.html
   ========================================================= */
'use strict';

/* ---------- 1. Dataset ---------- */
const DESTINATIONS = [
  {
    id: 'ubud', name: 'Ubud & Tegalalang', province: 'Bali', region: 'balinusra',
    tags: ['Alam', 'Budaya'], file: 'Rice terraces, Bali.jpg',
    summary: 'Sawah berundak, sistem irigasi subak, dan kampung seni yang masih hidup.',
    description: 'Ubud dikenal lewat sanggar tari, galeri, dan pura di tengah desa. Sekitar setengah jam ke utara, teras sawah Tegalalang memperlihatkan cara petani Bali mengatur air lewat subak.',
    season: 'April sampai Oktober (musim kemarau). Datang sebelum pukul 09.00 agar udara masih sejuk.',
    route: ['Mendarat di Bandara I Gusti Ngurah Rai, Denpasar.', 'Lanjut naik mobil atau taksi ke Ubud, sekitar 1,5 jam tergantung lalu lintas.', 'Dari pusat Ubud ke Tegalalang sekitar 30 menit dengan motor atau mobil.'],
    highlights: ['Teras sawah Tegalalang', 'Puri Saren dan pertunjukan tari', 'Monkey Forest Ubud', 'Jalur jalan kaki Campuhan'],
    facilities: ['Area parkir', 'Toilet', 'Warung & kafe', 'Penginapan', 'Sewa motor']
  },
  {
    id: 'borobudur', name: 'Candi Borobudur', province: 'Jawa Tengah', region: 'jawa',
    tags: ['Sejarah', 'Budaya'], file: 'Borobudur-Temple-Park Indonesia Stupas-of-Borobudur-03.jpg',
    summary: 'Candi Buddha abad ke-9 dengan ribuan panel relief dan deretan stupa.',
    description: 'Borobudur dibangun pada masa Wangsa Syailendra dan diakui UNESCO sebagai Warisan Dunia. Reliefnya bisa dibaca berurutan sambil berjalan mengelilingi setiap tingkat.',
    season: 'Mei sampai September. Pagi hari lebih nyaman. Akses naik ke struktur candi dibatasi, jadi cek ketentuan resmi terlebih dahulu.',
    route: ['Tiba di Yogyakarta lewat Bandara YIA atau Stasiun Tugu.', 'Naik bus, travel, atau mobil ke Magelang, sekitar 1 sampai 2 jam.', 'Masuk melalui kawasan taman wisata Borobudur.'],
    highlights: ['Stupa berlubang di tingkat atas', 'Relief Karmawibhangga dan Lalitavistara', 'Candi Mendut dan Pawon di sekitarnya', 'Pemandangan Perbukitan Menoreh'],
    facilities: ['Pusat informasi', 'Pemandu wisata', 'Museum', 'Toilet', 'Mushola', 'Area parkir']
  },
  {
    id: 'bromo', name: 'Kaldera Gunung Bromo', province: 'Jawa Timur', region: 'jawa',
    tags: ['Alam', 'Pegunungan'], file: 'Mount Bromo at sunrise, showing its volcanoes and Mount Semeru (background).jpg',
    summary: 'Lautan pasir, kawah aktif, dan matahari terbit dengan latar Semeru.',
    description: 'Bromo berada di dalam kaldera Tengger. Masyarakat Tengger menjaga kawasan ini dan setiap tahun menggelar upacara Yadnya Kasada di sekitar kawah.',
    season: 'Juni sampai September. Suhu dini hari bisa di bawah 10°C. Cek status aktivitas gunung sebelum berangkat.',
    route: ['Capai Surabaya atau Malang dengan pesawat atau kereta.', 'Lanjut ke Probolinggo, lalu naik ke Desa Cemoro Lawang.', 'Sewa jip untuk menuju Penanjakan dan lautan pasir.'],
    highlights: ['Matahari terbit dari Penanjakan', 'Pasir Berbisik', 'Kawah Bromo', 'Bukit Teletubbies'],
    facilities: ['Sewa jip', 'Homestay', 'Warung', 'Toilet', 'Sewa jaket']
  },
  {
    id: 'toba', name: 'Danau Toba & Samosir', province: 'Sumatera Utara', region: 'sumatera',
    tags: ['Alam', 'Budaya'], file: 'Lake Toba and the surrounding hills.jpg',
    summary: 'Danau vulkanik raksasa dengan pulau di tengahnya dan kampung adat Batak.',
    description: 'Danau Toba terbentuk dari letusan gunung api purba. Di Pulau Samosir, rumah adat, makam batu, dan tenun ulos masih menjadi bagian dari keseharian.',
    season: 'Juni sampai September, ketika hujan lebih jarang dan penyeberangan lebih nyaman.',
    route: ['Terbang ke Bandara Silangit, atau ke Kualanamu lalu lewat jalur darat.', 'Menuju Pelabuhan Ajibata di Parapat.', 'Naik kapal feri ke Tomok atau Tuktuk di Samosir.'],
    highlights: ['Desa Tomok dan patung Sigale-gale', 'Huta Siallagan', 'Bukit Holbung', 'Tenun ulos'],
    facilities: ['Dermaga feri', 'Penginapan tepi danau', 'Rumah makan', 'Sewa motor', 'Toko suvenir']
  },
  {
    id: 'labuanbajo', name: 'Labuan Bajo & Pulau Padar', province: 'Nusa Tenggara Timur', region: 'balinusra',
    tags: ['Bahari', 'Alam'], file: 'Pulau Padar 1.jpg',
    summary: 'Teluk melengkung, bukit savana, dan gerbang menuju Taman Nasional Komodo.',
    description: 'Labuan Bajo adalah titik berangkat kapal ke pulau-pulau Komodo. Dari puncak Padar terlihat beberapa teluk sekaligus dengan warna pasir yang berbeda.',
    season: 'April sampai November. Laut biasanya lebih tenang untuk berlayar.',
    route: ['Terbang ke Bandara Komodo di Labuan Bajo.', 'Ikut kapal wisata atau sewa speedboat dari pelabuhan.', 'Daki ratusan anak tangga menuju titik pandang Padar.'],
    highlights: ['Puncak Pulau Padar', 'Melihat komodo bersama ranger', 'Pink Beach', 'Snorkeling di Manta Point'],
    facilities: ['Pelabuhan wisata', 'Operator kapal', 'Ranger', 'Penginapan', 'Sewa alat snorkeling']
  },
  {
    id: 'rajaampat', name: 'Kepulauan Raja Ampat', province: 'Papua Barat Daya', region: 'papua',
    tags: ['Bahari', 'Alam'], file: 'Pulau Piaynemo, Raja Ampat.jpg',
    summary: 'Gugusan karst di air jernih dan salah satu terumbu karang terkaya di dunia.',
    description: 'Raja Ampat berada di kawasan Segitiga Terumbu Karang. Banyak desa wisata mengelola homestay sendiri, sehingga kunjungan ikut menghidupi warga setempat.',
    season: 'Oktober sampai April, saat angin dan gelombang cenderung bersahabat.',
    route: ['Terbang ke Bandara Domine Eduard Osok di Sorong.', 'Naik kapal cepat dari Pelabuhan Sorong ke Waisai, sekitar 2 jam.', 'Lanjut dengan speedboat ke Piaynemo atau pulau tujuan.'],
    highlights: ['Titik pandang Piaynemo', 'Desa Wisata Arborek', 'Menyelam dan snorkeling', 'Burung cenderawasih di Waigeo'],
    facilities: ['Homestay warga', 'Dive center', 'Sewa speedboat', 'Dermaga', 'Pemandu lokal']
  },
  {
    id: 'kotatua', name: 'Kota Tua & Pelataran Monas', province: 'DKI Jakarta', region: 'jawa',
    tags: ['Sejarah', 'Kota'], file: 'Stadhuis Batavia, Jakarta.jpg',
    summary: 'Jejak Batavia dan ruang terbuka di jantung ibu kota, mudah dicapai transportasi umum.',
    description: 'Taman Fatahillah dikelilingi bangunan kolonial yang kini menjadi museum. Setelah itu, perjalanan bisa diteruskan ke pelataran Monumen Nasional di Jakarta Pusat.',
    season: 'Sepanjang tahun. Pagi atau sore hari lebih teduh. Sebagian museum tutup pada hari tertentu.',
    route: ['Naik KRL ke Stasiun Jakarta Kota, lalu jalan kaki ke Taman Fatahillah.', 'Dari Kota Tua, naik TransJakarta ke arah Monas.', 'Masuk ke pelataran Monas melalui pintu yang dibuka untuk umum.'],
    highlights: ['Museum Sejarah Jakarta (Fatahillah)', 'Museum Wayang', 'Sepeda ontel di pelataran', 'Puncak Monas'],
    facilities: ['Akses KRL & TransJakarta', 'Toilet', 'Mushola', 'Sewa sepeda', 'Pedagang makanan']
  },
  {
    id: 'dieng', name: 'Dataran Tinggi Dieng', province: 'Jawa Tengah', region: 'jawa',
    tags: ['Pegunungan', 'Sejarah'], file: 'Arjuna Temple Complex in the Dieng Plateau.jpg',
    summary: 'Candi Hindu tua, telaga berwarna, dan kabut pagi di ketinggian.',
    description: 'Dieng menyimpan kompleks Candi Arjuna, salah satu peninggalan Hindu tertua di Jawa, berdampingan dengan kawah aktif dan ladang kentang warga.',
    season: 'Juni sampai Agustus untuk langit cerah. Kadang muncul embun beku, jadi bawa pakaian hangat.',
    route: ['Capai Wonosobo dari Yogyakarta atau Semarang lewat jalur darat.', 'Naik bus kecil atau mobil ke Dieng, sekitar 1 jam.', 'Jelajahi candi, telaga, dan kawah dengan motor atau mobil.'],
    highlights: ['Kompleks Candi Arjuna', 'Telaga Warna', 'Kawah Sikidang', 'Matahari terbit di Sikunir'],
    facilities: ['Homestay', 'Area parkir', 'Toilet', 'Warung', 'Pemandu lokal']
  },
  {
    id: 'maimun', name: 'Istana Maimun Medan', province: 'Sumatera Utara', region: 'sumatera',
    tags: ['Sejarah', 'Budaya', 'Kota'], file: 'Istana maimun(2013).jpg',
    summary: 'Istana Kesultanan Deli berwarna kuning dengan perpaduan gaya Melayu, Islam, dan Eropa.',
    description: 'Dibangun pada 1888, Istana Maimun menjadi penanda sejarah Kesultanan Deli di Medan. Pengunjung dapat melihat ruang singgasana dan koleksi keluarga kesultanan.',
    season: 'Sepanjang tahun. Hari kerja biasanya lebih lengang.',
    route: ['Dari Bandara Kualanamu, naik kereta bandara ke Stasiun Medan.', 'Lanjut taksi atau ojek ke Jalan Brigjen Katamso, sekitar 15 menit.', 'Gabungkan dengan kunjungan ke Masjid Raya Al-Mashun yang berdekatan.'],
    highlights: ['Ruang singgasana', 'Arsitektur lengkung khas Melayu-Moor', 'Meriam Puntung', 'Sewa pakaian adat untuk berfoto'],
    facilities: ['Area parkir', 'Toko suvenir', 'Sewa pakaian adat', 'Toilet']
  },
  {
    id: 'kelimutu', name: 'Danau Kelimutu & Sumba', province: 'Nusa Tenggara Timur', region: 'balinusra',
    tags: ['Alam', 'Budaya', 'Pegunungan'], file: 'Kelimutu 2008-08-08.jpg',
    summary: 'Tiga danau kawah yang warnanya berubah, lalu savana dan kampung adat Sumba.',
    description: 'Kelimutu di Pulau Flores dan Pulau Sumba adalah dua perjalanan yang berbeda pulau. Keduanya cocok dirangkai bila punya waktu sekitar satu minggu.',
    season: 'Mei sampai September. Di Kelimutu, berangkat sebelum subuh agar sempat melihat danau sebelum tertutup kabut.',
    route: ['Terbang ke Ende, lalu jalan darat ke Desa Moni sekitar 2 jam.', 'Dari Moni naik ke area parkir Kelimutu dan berjalan kaki ke puncak.', 'Untuk Sumba, terbang ke Tambolaka atau Waingapu.'],
    highlights: ['Tiga danau kawah Kelimutu', 'Pasar dan tenun Moni', 'Kampung adat Ratenggaro', 'Bukit Wairinding'],
    facilities: ['Homestay di Moni', 'Area parkir', 'Jalur trekking', 'Sewa mobil', 'Pemandu lokal']
  }
];

const REGION_LABEL = { sumatera: 'Sumatera', jawa: 'Jawa', balinusra: 'Bali & Nusa Tenggara', papua: 'Papua' };
const FEATURED_IDS = ['rajaampat', 'bromo', 'labuanbajo', 'borobudur'];

/* ---------- 2. Utilitas ---------- */
// Memilih elemen pertama yang cocok dengan selector.
const $ = (selector, root = document) => root.querySelector(selector);
// Mengambil semua elemen yang cocok sebagai array.
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
// Mencari data destinasi berdasarkan ID.
const findDestination = (id) => DESTINATIONS.find((d) => d.id === id);

// Mengubah karakter khusus agar teks aman saat dimasukkan ke HTML.
const escapeHTML = (text) => String(text).replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

const storage = {
  // Membaca JSON dari localStorage dan memakai nilai cadangan jika gagal atau kosong.
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  },
  // Menyimpan nilai sebagai JSON; mengembalikan false jika browser menolak penyimpanan.
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
  }
};

/* ---------- 3. Gambar & fallback ---------- */
// Membuat URL gambar Wikimedia dengan ukuran yang diminta.
const imageURL = (d, width = 900) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(d.file)}?width=${width}`;
// Membuat tautan halaman kredit gambar di Wikimedia.
const creditURL = (d) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(d.file.replace(/ /g, '_'))}`;

// Mengubah markup SVG menjadi URL gambar yang dapat digunakan pada atribut src.
const svgURI = (svg) => `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;

// Membuat ilustrasi pengganti ketika foto destinasi tidak tersedia.
const placeholder = (label) => svgURI(
  `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
    <rect width="800" height="600" fill="#cfe3df"/>
    <path d="M0 470 220 250l140 130 150-190 290 280v130H0z" fill="#0f766e" opacity=".45"/>
    <text x="400" y="560" font-family="sans-serif" font-size="32" text-anchor="middle" fill="#132229">${escapeHTML(label)}</text>
  </svg>`
);

// Membuat avatar pengganti dari inisial nama anggota.
const avatar = (name) => {
  const initials = name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  return svgURI(
    `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
      <rect width="200" height="200" fill="#0f766e"/>
      <text x="100" y="126" font-family="Georgia, serif" font-size="76" text-anchor="middle" fill="#fff">${initials}</text>
    </svg>`
  );
};

// Mengganti gambar yang gagal dimuat dengan avatar atau ilustrasi pengganti.
function applyFallback(img) {
  if (img.dataset.failed) return;
  img.dataset.failed = '1';
  if (img.dataset.avatar) img.src = avatar(img.dataset.avatar);
  else if (img.dataset.fallback) img.src = placeholder(img.dataset.fallback);
}

// Menangani gambar yang gagal dimuat; event error ditangkap pada fase capture.
document.addEventListener('error', (e) => {
  if (e.target.tagName === 'IMG') applyFallback(e.target);
}, true);

/* ---------- 4. Toast ---------- */
// Menampilkan notifikasi sementara, dengan tombol tindakan opsional.
function showToast(message, action) {
  const toast = document.createElement('div');
  toast.className = 'toast glass-toast';
  toast.setAttribute('role', 'status');
  toast.innerHTML = `
    <div class="toast-body d-flex align-items-center gap-3">
      <span class="me-auto">${escapeHTML(message)}</span>
      ${action ? `<button type="button" class="btn btn-sm btn-teal">${escapeHTML(action.label)}</button>` : ''}
      <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Tutup"></button>
    </div>`;
  $('#toastArea').append(toast);
  const instance = new bootstrap.Toast(toast, { delay: action ? 6000 : 3000 });
  if (action) {
    $('.btn-teal', toast).addEventListener('click', () => { action.run(); instance.hide(); });
  }
  toast.addEventListener('hidden.bs.toast', () => toast.remove());
  instance.show();
}

/* ---------- 5. Favorit ---------- */
const FAV_KEY = 'pn_favorites';
let favorites = storage.get(FAV_KEY, []).filter(findDestination);

// Memeriksa apakah ID destinasi ada di daftar tersimpan.
const isFavorite = (id) => favorites.includes(id);

// Memperbarui daftar tersimpan, menyimpannya, lalu menyegarkan tampilan.
function saveFavorites(next) {
  favorites = next;
  if (!storage.set(FAV_KEY, favorites)) showToast('Browser menolak penyimpanan. Favorit hanya bertahan sementara.');
  renderFavorites();
  syncFavoriteButtons();
}

// Menambahkan atau menghapus destinasi dari daftar tersimpan.
function toggleFavorite(id) {
  const { name } = findDestination(id);
  if (isFavorite(id)) {
    saveFavorites(favorites.filter((f) => f !== id));
    showToast(`${name} dihapus dari daftar.`);
  } else {
    saveFavorites([...favorites, id]);
    showToast(`${name} disimpan.`);
  }
  const badge = $('#favCount');
  badge.classList.remove('bump');
  void badge.offsetWidth; // memulai ulang animasi
  badge.classList.add('bump');
}

// Menyamakan label, status aksesibilitas, dan tampilan tombol dengan data tersimpan.
function syncFavoriteButtons() {
  $$('.heart-btn[data-fav]').forEach((btn) => {
    const active = isFavorite(btn.dataset.fav);
    btn.classList.toggle('is-fav', active);
    btn.setAttribute('aria-pressed', active);
    btn.setAttribute('aria-label', `${active ? 'Hapus' : 'Simpan'} ${findDestination(btn.dataset.fav).name}${active ? ' dari tersimpan' : ''}`);
    btn.textContent = active ? 'Tersimpan' : 'Simpan';
  });
  const detailBtn = $('#detailFav');
  if (detailBtn?.dataset.fav) {
    detailBtn.textContent = isFavorite(detailBtn.dataset.fav) ? 'Hapus dari tersimpan' : 'Simpan destinasi';
  }
}

// Merender daftar tersimpan di panel samping.
function renderFavorites() {
  $('#favCount').textContent = favorites.length;
  $('#clearFavs').disabled = favorites.length === 0;

  $('#favList').innerHTML = favorites.length === 0
    ? '<p class="text-soft">Belum ada destinasi tersimpan. Tekan tombol Simpan pada kartu untuk menambahkannya.</p>'
    : favorites.map((id) => {
      const d = findDestination(id);
      return `
        <article class="fav-item">
          <img src="${imageURL(d, 200)}" alt="" data-fallback="${escapeHTML(d.name)}">
          <div class="flex-grow-1">
            <h3>${escapeHTML(d.name)}</h3>
            <p class="small text-soft mb-1">${d.province}</p>
            <button type="button" class="btn btn-sm btn-ghost py-1" data-detail="${d.id}">Detail</button>
            <button type="button" class="link-danger-soft ms-2" data-remove="${d.id}">Hapus</button>
          </div>
        </article>`;
    }).join('');
}

/* ---------- 6. Ulasan & modal ---------- */
const REVIEW_KEY = 'pn_reviews';
let reviews = storage.get(REVIEW_KEY, {});
let activeId = null;

// Menghitung rata-rata rating untuk satu destinasi.
const averageRating = (id) => {
  const list = reviews[id] || [];
  return list.length ? (list.reduce((sum, r) => sum + r.rating, 0) / list.length).toFixed(1) : null;
};

// Membuat ringkasan rating yang ditampilkan pada kartu destinasi.
const ratingLabel = (id) => {
  const avg = averageRating(id);
  return avg ? `<b>${avg} / 5</b> (${reviews[id].length})` : 'Belum diulas';
};

// Menampilkan ulasan destinasi pada modal dan memperbarui rating kartunya.
function renderReviews(id) {
  const list = reviews[id] || [];
  $('#reviewSummary').textContent = list.length
    ? `Rata-rata ${averageRating(id)} dari 5, berdasarkan ${list.length} ulasan di browser ini.`
    : 'Belum ada ulasan. Jadilah yang pertama.';
  $('#reviewList').innerHTML = list.map((r) => `
    <li>
      <div class="d-flex justify-content-between gap-2">
        <strong>${escapeHTML(r.name)}</strong>
        <span class="review-stars">${Number(r.rating)} / 5</span>
      </div>
      <p class="mb-1">${escapeHTML(r.note)}</p>
      <div class="d-flex justify-content-between">
        <small class="text-soft">${escapeHTML(r.date)}</small>
        <button type="button" class="link-danger-soft" data-delete-review="${r.id}">Hapus</button>
      </div>
    </li>`).join('');

  const cardRating = $(`[data-rating="${id}"]`);
  if (cardRating) cardRating.innerHTML = ratingLabel(id);
}

// Mengisi dan membuka modal detail; membuka halaman utama bila dipanggil dari halaman lain.
function openDetail(id) {
  const d = findDestination(id);
  if (!d) return;

  const modalEl = $('#detailModal');
  // Di halaman tanpa modal (about.html), arahkan ke beranda.
  if (!modalEl) { window.location.href = `index.html?destinasi=${id}`; return; }

  activeId = id;
  $('#detailTitle').textContent = d.name;
  $('#detailProvince').textContent = `${d.province} · ${d.tags.join(', ')}`;
  const img = $('#detailImage');
  delete img.dataset.failed;
  img.dataset.fallback = d.name;
  img.src = imageURL(d, 1200);
  img.alt = `Pemandangan ${d.name}`;
  $('#detailCredit').href = creditURL(d);
  $('#detailDescription').textContent = d.description;
  $('#detailSeason').textContent = d.season;
  // Mengubah daftar teks menjadi elemen list yang sudah di-escape.
  const toList = (items) => items.map((item) => `<li>${escapeHTML(item)}</li>`).join('');
  $('#detailRoute').innerHTML = toList(d.route);
  $('#detailHighlights').innerHTML = toList(d.highlights);
  $('#detailFacilities').innerHTML = toList(d.facilities);
  $('#detailFav').dataset.fav = id;

  const form = $('#reviewForm');
  form.reset();
  form.classList.remove('was-validated');
  renderReviews(id);
  syncFavoriteButtons();
  bootstrap.Modal.getOrCreateInstance(modalEl).show();
}

// Mengaktifkan validasi form ulasan dan menyimpan ulasan yang valid.
function initReviewForm() {
  const form = $('#reviewForm');
  if (!form) return;

  // Memvalidasi masukan, lalu menyimpan ulasan dan memperbarui modal.
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = $('#reviewName');
    const noteInput = $('#reviewNote');
    nameInput.value = nameInput.value.trim();
    noteInput.value = noteInput.value.trim();

    if (!form.checkValidity()) { form.classList.add('was-validated'); return; }

    const review = {
      id: Date.now().toString(36),
      name: nameInput.value,
      rating: Number(new FormData(form).get('rating')),
      note: noteInput.value,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    };
    reviews[activeId] = [review, ...(reviews[activeId] || [])];
    const saved = storage.set(REVIEW_KEY, reviews);
    form.reset();
    form.classList.remove('was-validated');
    renderReviews(activeId);
    showToast(saved ? 'Terima kasih, ulasanmu tersimpan.' : 'Ulasan tampil, tetapi tidak bisa disimpan di browser ini.');
  });

  // Menghubungkan tombol simpan di modal detail ke daftar favorit.
  $('#detailFav').addEventListener('click', (e) => toggleFavorite(e.currentTarget.dataset.fav));
}

/* ---------- 7. Filter, pencarian, sliding pill ---------- */
const state = { region: 'all', tag: 'Semua', query: '' };
let renderTimer;
let lastRendered = null;

// Mengatur posisi indikator bergerak agar sejajar dengan wilayah terpilih.
function movePill() {
  const active = $('.region-tab.active');
  const pill = $('#slidingPill');
  if (!active || !pill) return;
  pill.style.width = `${active.offsetWidth}px`;
  pill.style.transform = `translateX(${active.offsetLeft}px)`;
}

// Mengambil destinasi yang cocok dengan filter wilayah, kategori, dan pencarian.
function getFiltered() {
  const words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
  return DESTINATIONS.filter((d) => {
    const haystack = [d.name, d.province, REGION_LABEL[d.region], d.summary, ...d.tags, ...d.highlights]
      .join(' ').toLowerCase();
    return (state.region === 'all' || d.region === state.region)
      && (state.tag === 'Semua' || d.tags.includes(state.tag))
      && words.every((w) => haystack.includes(w));
  });
}

// Membuat markup satu kartu destinasi.
const cardTemplate = (d) => `
  <div class="col-md-6 col-lg-4 card-col">
    <article class="dest-card glass">
      <div class="dest-media">
        <img src="${imageURL(d, 700)}" alt="Pemandangan ${escapeHTML(d.name)}" loading="lazy" data-fallback="${escapeHTML(d.name)}">
        <span class="region-badge">${escapeHTML(REGION_LABEL[d.region])}</span>
        <button type="button" class="heart-btn" data-fav="${d.id}" aria-label="Simpan ${escapeHTML(d.name)}" aria-pressed="false">Simpan</button>
      </div>
      <div class="dest-body">
        <h3>${escapeHTML(d.name)}</h3>
        <p class="dest-province">${d.province}</p>
        <p class="dest-summary">${d.summary}</p>
        <ul class="chip-list">${d.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
        <div class="dest-foot">
          <span class="dest-rating" data-rating="${d.id}">${ratingLabel(d.id)}</span>
          <button type="button" class="btn btn-teal btn-sm" data-detail="${d.id}">Detail rute</button>
        </div>
      </div>
    </article>
  </div>`;

  // Menggambar ulang kartu destinasi setelah filter berubah.
function renderGrid() {
  const grid = $('#destinationGrid');
  if (!grid) return;

  const result = getFiltered();
  const key = result.map((d) => d.id).join();
  clearTimeout(renderTimer);
  if (key === lastRendered) { grid.classList.remove('is-leaving'); return; }

  // Menerapkan hasil filter ke halaman dan menyiapkan animasi kartu.
  const paint = () => {
    lastRendered = key;
    grid.innerHTML = result.map(cardTemplate).join('');
    grid.classList.remove('is-leaving');
    $('#emptyState').classList.toggle('d-none', result.length > 0);
    $('#resultCount').textContent = `Menampilkan ${result.length} dari ${DESTINATIONS.length} destinasi`;
    syncFavoriteButtons();
    $$('.card-col', grid).forEach((col) => revealObserver.observe(col));
  };

  if (lastRendered === null) { paint(); return; }
  grid.classList.add('is-leaving');          // fade out
  renderTimer = setTimeout(paint, 200);      // lalu muncul bertahap
}

// Memperbarui wilayah aktif, indikator, dan hasil pencarian destinasi.
function selectRegion(button) {
  $$('.region-tab').forEach((tab) => {
    const active = tab === button;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-pressed', active);
  });
  state.region = button.dataset.region;
  movePill();
  // Geser daftar tab di layar kecil tanpa menggulung halaman.
  const track = $('#regionTabs');
  track.scrollTo({ left: button.offsetLeft - (track.clientWidth - button.offsetWidth) / 2, behavior: 'smooth' });
  renderGrid();
}

// Memperbarui kategori aktif dan hasil pencarian destinasi.
function selectTag(tag) {
  state.tag = tag;
  $$('.tag-btn').forEach((btn) => {
    const active = btn.dataset.tag === tag;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active);
  });
  renderGrid();
}

// Menyiapkan filter, pencarian, reset, dan indikator wilayah.
function initFilters() {
  if (!$('#destinationGrid')) return;

  const tags = ['Semua', ...new Set(DESTINATIONS.flatMap((d) => d.tags))];
  $('#tagFilters').innerHTML = tags.map((t) => `
    <button type="button" class="tag-btn ${t === 'Semua' ? 'active' : ''}" data-tag="${t}" aria-pressed="${t === 'Semua'}">
      ${t === 'Semua' ? 'Semua jenis' : t}
    </button>`).join('');

  // Menerapkan filter wilayah saat salah satu tombol dipilih.
  $('#regionTabs').addEventListener('click', (e) => {
    const tab = e.target.closest('.region-tab');
    if (tab) selectRegion(tab);
  });
  // Menerapkan filter kategori saat salah satu tombol dipilih.
  $('#tagFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.tag-btn');
    if (btn) selectTag(btn.dataset.tag);
  });
  // Memperbarui hasil secara langsung saat kata kunci berubah.
  $('#searchInput').addEventListener('input', (e) => {
    state.query = e.target.value;
    renderGrid();
  });
  // Mengembalikan wilayah, kategori, dan kata kunci ke kondisi awal.
  $('#resetFilters').addEventListener('click', () => {
    state.query = '';
    $('#searchInput').value = '';
    selectTag('Semua');
    selectRegion($('.region-tab[data-region="all"]'));
  });

  window.addEventListener('resize', movePill);
  document.fonts?.ready.then(movePill); // lebar tombol berubah setelah font termuat
  movePill();
  renderGrid();
}

/* ---------- 8. Carousel hero ---------- */
// Membuat slide destinasi unggulan dan mengaktifkan carousel Bootstrap.
function initCarousel() {
  const el = $('#heroCarousel');
  if (!el) return;
  const items = FEATURED_IDS.map(findDestination);

  $('#heroSlides').innerHTML = items.map((d, i) => `
    <div class="carousel-item ${i === 0 ? 'active' : ''}">
      <img src="${imageURL(d, 1200)}" alt="Pemandangan ${escapeHTML(d.name)}" data-fallback="${escapeHTML(d.name)}">
      <div class="hero-caption glass">
        <div>
          <h2 class="serif">${escapeHTML(d.name)}</h2>
          <p>${d.province}</p>
        </div>
        <button type="button" class="btn btn-teal btn-sm" data-detail="${d.id}">Lihat rute</button>
      </div>
    </div>`).join('');

  $('#heroIndicators').innerHTML = items.map((d, i) => `
    <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="${i}"
      class="${i === 0 ? 'active' : ''}" aria-label="Slide ${i + 1}: ${escapeHTML(d.name)}"></button>`).join('');

  new bootstrap.Carousel(el, { interval: 5000, ride: 'carousel' });
}

/* ---------- 9. Scroll reveal ---------- */
// Menampilkan elemen saat masuk ke viewport dengan jeda animasi bertahap.
const revealObserver = new IntersectionObserver((entries, observer) => {
  let order = 0;
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.style.setProperty('--delay', `${order++ * 90}ms`); // efek bertahap
    el.classList.add('is-visible');
    observer.unobserve(el);
  });
}, { threshold: 0.08 });

/* ---------- 10. Event global & inisialisasi ---------- */
// Meneruskan klik pada kartu, favorit, detail, dan ulasan ke aksi yang sesuai.
function handleClick(e) {
  const fav = e.target.closest('.heart-btn[data-fav]');
  const detail = e.target.closest('[data-detail]');
  const remove = e.target.closest('[data-remove]');
  const deleteReview = e.target.closest('[data-delete-review]');

  if (fav) toggleFavorite(fav.dataset.fav);

  if (remove) toggleFavorite(remove.dataset.remove);

  if (detail) {
    const drawer = $('#favDrawer');
    if (drawer.contains(detail)) {
      // Tutup laci dulu agar tidak menumpuk dengan modal.
      // Membuka modal detail setelah panel samping selesai ditutup.
      drawer.addEventListener('hidden.bs.offcanvas', () => openDetail(detail.dataset.detail), { once: true });
      bootstrap.Offcanvas.getOrCreateInstance(drawer).hide();
    } else {
      openDetail(detail.dataset.detail);
    }
  }

  if (deleteReview) {
    reviews[activeId] = reviews[activeId].filter((r) => r.id !== deleteReview.dataset.deleteReview);
    storage.set(REVIEW_KEY, reviews);
    renderReviews(activeId);
    showToast('Ulasan dihapus.');
  }
}

// Memasang event global, memuat data awal, dan menginisialisasi komponen halaman.
function init() {
  document.documentElement.classList.add('js');
  document.addEventListener('click', handleClick);

  // Mengosongkan daftar dan menyediakan tindakan untuk membatalkannya.
  $('#clearFavs').addEventListener('click', () => {
    const backup = [...favorites];
    saveFavorites([]);
    showToast('Daftar favorit dikosongkan.', { label: 'Urungkan', run: () => saveFavorites(backup) });
  });

  // Sinkron bila favorit/ulasan diubah dari tab lain.
  // Menyegarkan tampilan saat data berubah dari tab browser lain.
  window.addEventListener('storage', () => {
    favorites = storage.get(FAV_KEY, []).filter(findDestination);
    reviews = storage.get(REVIEW_KEY, {});
    renderFavorites();
    syncFavoriteButtons();
  });

  renderFavorites();
  initCarousel();
  initFilters();
  initReviewForm();
  $$('.reveal').forEach((el) => revealObserver.observe(el));

  // Gambar yang sudah gagal sebelum script berjalan (mis. foto anggota belum ada).
  $$('img').forEach((img) => { if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) applyFallback(img); });

  const requested = new URLSearchParams(location.search).get('destinasi');
  if (requested) openDetail(requested);
}

init();

/* ---------- 11. Pop-up perkenalan ---------- */
const WELCOME_KEY = 'pn_hide_welcome';

// Menampilkan pop-up pengenalan hanya di beranda, kecuali pengguna memilih menyembunyikannya.
function initWelcome() {
  if (!$('#destinationGrid') || activeId || storage.get(WELCOME_KEY, false)) return;

  document.body.insertAdjacentHTML('beforeend', `
    <div class="modal fade" id="welcomeModal" tabindex="-1" aria-labelledby="welcomeTitle" aria-hidden="true">
      <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div class="modal-content glass-modal">
          <div class="modal-header">
            <h2 class="modal-title" id="welcomeTitle">Selamat datang di PesonaNusantara</h2>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Tutup"></button>
          </div>
          <div class="modal-body">
            <p>PesonaNusantara adalah portal informasi 10 destinasi wisata Indonesia. Temukan informasi rute, waktu kunjungan, dan fasilitas sebelum merencanakan perjalanan.</p>

            <h3>Cara menggunakan</h3>
            <ol>
              <li>Pilih wilayah atau jenis wisata, atau cari nama tempat.</li>
              <li>Pilih <strong>Detail rute</strong> untuk melihat informasi lengkap destinasi.</li>
              <li>Pilih <strong>Simpan</strong> untuk menambahkan destinasi ke daftar tersimpan.</li>
              <li>Buka daftar <strong>Tersimpan</strong> dari menu atas untuk melihat pilihanmu.</li>
            </ol>

            <h3>Fitur yang tersedia</h3>
            <ul class="mb-0">
              <li>Pencarian dan filter destinasi.</li>
              <li>Informasi rute, waktu kunjungan, daya tarik, dan fasilitas.</li>
              <li>Ulasan dengan rating 1 sampai 5.</li>
              <li>Daftar destinasi tersimpan di browser.</li>
            </ul>
          </div>
          <div class="modal-footer justify-content-between">
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="welcomeHide">
              <label class="form-check-label small" for="welcomeHide">Jangan tampilkan lagi</label>
            </div>
            <button type="button" class="btn btn-teal" data-bs-dismiss="modal">Mulai jelajahi</button>
          </div>
        </div>
      </div>
    </div>`);

  const el = $('#welcomeModal');
  const modal = new bootstrap.Modal(el);
  // Menyimpan pilihan pengguna ketika pop-up ditutup.
  el.addEventListener('hidden.bs.modal', () => {
    if ($('#welcomeHide').checked) storage.set(WELCOME_KEY, true);
    modal.dispose();
    el.remove();
  });
  modal.show();
}

initWelcome();

