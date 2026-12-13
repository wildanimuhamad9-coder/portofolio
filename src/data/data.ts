// ===================================================================
//  DATA PRIBADI — semua teks yang tampil di website ada di file ini.
//  Foto karakter: public/avatar.png (PNG latar transparan).
// ===================================================================

export const profile = {
  name: 'M. Zharfan Naufal W',
  short: 'MZ',
  role: 'Web Developer',
  city: 'Indonesia',
  timezone: 'Asia/Jakarta', // untuk jam lokal yang tampil di website
  tzLabel: 'WIB',
  status: 'lagi menyelesaikan project pemrograman web',
  // TODO: ganti email serta akun Instagram/LinkedIn dengan milik Anda
  email: 'email@anda.com',
  socials: [
    { label: 'GitHub', url: 'https://github.com/wildanimuhamad9-coder' },
    { label: 'Instagram', url: 'https://instagram.com/' },
    { label: 'LinkedIn', url: 'https://linkedin.com/' },
  ],
}

// Penjelasan singkat di hero (di bawah nama) + chip teknologi.
export const heroIntro = {
  text: 'Mahasiswa Sistem Informasi Universitas Pamulang yang senang membangun website yang rapi, responsif, dan nyaman dipakai, dari HTML dasar sampai aplikasi React.',
  chips: ['HTML', 'CSS', 'JavaScript', 'React'],
  note: ['+ jelajahi karya saya di bawah', '/ mahasiswa Sistem Informasi'],
}

// Kartu ID yang tergantung di hero.
export const idCard = {
  photo: 'avatar.png',
  id: 'NIM 241091700705',
  role: 'Sistem Informasi',
}

// Paragraf "surat" (cadangan). Kata di antara *bintang* ditulis miring & berwarna.
export const letter = [
  'Halo, saya *M. Zharfan Naufal W*, mahasiswa Sistem Informasi di Universitas Pamulang. Saya suka membuat website yang terasa *hidup* dan mudah dipakai.',
]

// Bagian "About Me".
export const about = {
  role: 'Mahasiswa Sistem Informasi',
  paragraphs: [
    'Halo, saya M. Zharfan Naufal W (NIM 241091700705), mahasiswa semester 5 Program Studi Sistem Informasi, Universitas Pamulang.',
    'Saya belajar pengembangan web mulai dari struktur HTML, tata letak dengan CSS, sampai logika interaktif dengan JavaScript. Website portofolio ini saya bangun dengan React, Three.js, dan GSAP sebagai project mata kuliah Pemrograman Web 1.',
  ],
  stats: [
    { value: '18', label: 'Tugas pertemuan' },
    { value: '7', label: 'Proyek' },
    { value: '5', label: 'Semester' },
  ],
}

// Bagian "Tools & Skills". Ikon otomatis untuk: Figma, Photoshop, Illustrator, Canva,
// HTML, CSS, JavaScript, TypeScript, React, Tailwind.
// Tool lain tampil dengan inisial.
export const toolset = ['Figma', 'Photoshop', 'Illustrator', 'Canva', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind']
export const skills = ['UI Design', 'Responsive Layout', 'Frontend Development', 'Problem Solving', 'Version Control', 'Teamwork']

// "Portfolio Showcase" — proyek.
// Gambar: taruh di public/works/. image = HP tengah, image2 & image3 = HP kiri/kanan, cover = gambar lebar di detail proyek.
export const projects = [
  {
    type: 'Website', title: 'Portofolio Pribadi',
    desc: 'Website portofolio ini: scene 3D interaktif, animasi scroll, dan tampilan responsif.',
    tags: ['React', 'TypeScript', 'Three.js', 'GSAP'],
    long: ['Website portofolio pribadi yang dibangun dengan React dan Vite sebagai project Pemrograman Web 1.', 'Bagian depannya berupa meja kerja 3D (Three.js), dengan animasi scroll dari GSAP dan Motion.'],
    features: ['Scene 3D interaktif di hero', 'Navigasi menu ke setiap section', 'Tampilan responsif desktop & mobile'],
    demo: '', repo: 'https://github.com/wildanimuhamad9-coder/portofolio', image: 'works/porto-1.jpg', image2: 'works/porto-2.jpg', image3: 'works/porto-3.jpg', cover: 'works/porto-cover.jpg', colors: ['#7c3aed', '#22d3ee'],
  },
  {
    type: 'Desain Grafis', title: 'Desain Poster',
    desc: 'Kumpulan poster format Instagram Story: pengumuman, seminar, dan promo.',
    tags: ['Canva', 'Poster', 'Layout', 'Tipografi'],
    long: ['Contoh desain poster ukuran Instagram Story (1080 × 1920) untuk berbagai kebutuhan.', 'Poster "Coming Soon" bergaya komik, poster seminar teknologi, dan poster grand opening kedai kopi.'],
    features: ['Komposisi visual dan hierarki teks', 'Perpaduan warna sesuai tema', 'Format siap unggah ke media sosial'],
    demo: 'works/poster-coming-soon.svg', repo: '', image: 'works/poster-coming-soon.svg', image2: 'works/poster-seminar.svg', image3: 'works/poster-kopi.svg', cover: '', colors: ['#ffc21a', '#a855f7'],
  },
  {
    type: 'Website', title: 'Perpustakaan Digital',
    desc: 'Website perpustakaan kampus dengan semantic HTML, galeri foto, dan video.',
    tags: ['Semantic HTML', 'CSS'],
    long: ['Website informasi perpustakaan digital kampus yang disusun dengan elemen semantic HTML.', 'Dilengkapi galeri kegiatan, video, dan halaman profil serta katalog.'],
    features: ['Struktur semantic (header, nav, main, footer)', 'Galeri foto dan video', 'Halaman profil dan katalog'],
    demo: 'pertemuan/p.10.html/index.html', repo: '', image: 'works/perpus-1.jpg', image2: 'works/perpus-2.jpg', image3: 'works/perpus-3.jpg', cover: 'works/perpus-cover.jpg', colors: ['#2563ff', '#a855f7'],
  },
  {
    type: 'Web App', title: 'Simulasi Belanja',
    desc: 'Kalkulator total belanja dengan diskon bertingkat, dihitung dengan JavaScript.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    long: ['Aplikasi kecil untuk menghitung total bayar dari nama pembeli dan total belanja.', 'Diskon 10%, 15%, atau 20% diberikan otomatis sesuai besar belanja.'],
    features: ['Validasi input kosong & negatif', 'Diskon bertingkat dengan if-else', 'Format Rupiah otomatis'],
    demo: 'pertemuan/p15/index.html', repo: '', image: 'works/belanja-1.jpg', image2: 'works/belanja-2.jpg', image3: 'works/belanja-3.jpg', cover: 'works/belanja-cover.jpg', colors: ['#22c55e', '#facc15'],
  },
  {
    type: 'Web App', title: 'Aplikasi Nilai Mahasiswa',
    desc: 'Menentukan kelulusan mahasiswa dari nilai yang dimasukkan.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    long: ['Form sederhana untuk memasukkan nama dan nilai mahasiswa.', 'JavaScript memeriksa rentang nilai lalu menampilkan status Lulus atau Tidak Lulus.'],
    features: ['Validasi nilai 0–100', 'Hasil langsung tampil di halaman', 'Tampilan kartu yang rapi'],
    demo: 'pertemuan/p13/index.html', repo: '', image: 'works/nilai-1.jpg', image2: 'works/nilai-2.jpg', image3: 'works/nilai-3.jpg', cover: 'works/nilai-cover.jpg', colors: ['#f97316', '#ec4899'],
  },
  {
    type: 'Website', title: 'Pendaftaran Mahasiswa',
    desc: 'Form pendaftaran lengkap: teks, email, password, tanggal, upload, radio, dan dropdown.',
    tags: ['HTML', 'Form'],
    long: ['Website pendaftaran mahasiswa yang memakai hampir semua jenis input form HTML.'],
    features: ['Berbagai jenis input form', 'Validasi bawaan dengan required', 'Navigasi antar halaman'],
    demo: 'pertemuan/pert8.html/pendaftaran.html', repo: '', image: 'works/daftar-1.jpg', image2: 'works/daftar-2.jpg', image3: 'works/daftar-3.jpg', cover: 'works/daftar-cover.jpg', colors: ['#06b6d4', '#3b82f6'],
  },
  {
    type: 'Mini Game', title: 'Button Menghindar',
    desc: 'Tombol iseng yang kabur ke posisi acak setiap kali kursor mendekat.',
    tags: ['CSS', 'JavaScript', 'Event'],
    long: ['Latihan event JavaScript: tombol berpindah ke posisi acak saat kursor mendekat.'],
    features: ['Event mouse', 'Posisi acak dengan Math.random', 'Animasi transisi CSS'],
    demo: 'pertemuan/p18/index.html', repo: '', image: 'works/tombol-1.jpg', image2: 'works/tombol-2.jpg', image3: 'works/tombol-3.jpg', cover: 'works/tombol-cover.jpg', colors: ['#ef4444', '#f59e0b'],
  },
  {
    type: 'Website', title: 'Praktikum jQuery',
    desc: 'Mengubah judul, menyembunyikan elemen, efek hover, dan sapaan nama dengan jQuery.',
    tags: ['HTML', 'CSS', 'jQuery'],
    long: ['Latihan dasar jQuery: memilih elemen, mengubah teks, dan merespons event klik, mouse, dan input.'],
    features: ['Ubah teks dengan .text()', 'hide() dan show()', 'Event mouseenter, mouseleave, dan blur'],
    demo: 'pertemuan/p19/index.html', repo: '', image: 'works/jquery-1.jpg', image2: 'works/jquery-2.jpg', image3: 'works/jquery-3.jpg', cover: 'works/jquery-cover.jpg', colors: ['#f97316', '#7c3aed'],
  },
  {
    type: 'Website', title: 'jQuery Logic',
    desc: 'Cek kelulusan, perulangan each, dan cek status stok barang dengan jQuery.',
    tags: ['HTML', 'CSS', 'jQuery'],
    long: ['Latihan logika di jQuery: percabangan if else untuk nilai dan stok, serta perulangan .each() untuk mengolah banyak elemen sekaligus.'],
    features: ['Validasi nilai 0–100', 'Perulangan .each()', 'Status stok Habis, Menipis, dan Tersedia'],
    demo: 'pertemuan/p21/index.html', repo: '', image: 'works/logic-1.jpg', image2: 'works/logic-2.jpg', image3: 'works/logic-3.jpg', cover: 'works/logic-cover.jpg', colors: ['#22c55e', '#4f46e5'],
  },
]

// Sertifikat. Tambahkan di sini kalau sudah punya, contoh:
// { issuer: 'Dicoding', title: 'Belajar Dasar Pemrograman Web', year: '2026', id: '', url: '', image: '', desc: '', tags: ['HTML'] },
// Selama daftar ini kosong, tab "Certificates" tidak ditampilkan.
export const certificates: { issuer: string; title: string; year: string; id: string; url: string; image: string; desc: string; tags: string[] }[] = []

// "Sekarang" — apa yang sedang dikerjakan dan dipelajari.
export const now = [
  { label: 'Lagi bikin', text: 'Website portofolio ini untuk project Pemrograman Web 1.' },
  { label: 'Lagi belajar', text: 'JavaScript lebih dalam, React, dan Three.js.' },
  { label: 'Lagi kuliah', text: 'Semester 5, Sistem Informasi, Universitas Pamulang.' },
]

// Perjalanan singkat — paling baru di atas.
export const journey = [
  { year: 'Sekarang', text: 'Semester 5 Sistem Informasi, membangun website portofolio dengan React.' },
  { year: '2025', text: 'Belajar JavaScript: DOM, function, object, dan perulangan.' },
  { year: '2024', text: 'Masuk Program Studi Sistem Informasi, Universitas Pamulang.' },
]

// Tugas tiap pertemuan. File aslinya ada di public/pertemuan/ (disalin dari folder "web 1").
export const pertemuan = [
  { no: 1, title: 'Halaman HTML Pertama', desc: 'Struktur dasar dokumen HTML: heading dan paragraf.', tags: ['HTML'], url: 'pertemuan/pert1/pert1.html' },
  { no: 2, title: 'Perkembangan Teknologi', desc: 'Artikel tentang teknologi di era digital dengan heading, paragraf, dan format teks.', tags: ['HTML'], url: 'pertemuan/pert2/pert2.html' },
  { no: 3, title: 'Portal Mahasiswa', desc: 'Portal mahasiswa Sistem Informasi: profil, tabel data akademik, dan form kontak.', tags: ['HTML', 'Form', 'Tabel'], url: 'pertemuan/pert3/pert3.html' },
  { no: 4, title: 'Informasi Akademik', desc: 'Website informasi akademik dengan navigasi, list bersarang, dan description list.', tags: ['HTML', 'List'], url: 'pertemuan/pert4/Pert4.html' },
  { no: 5, title: 'Link pada HTML', desc: 'Latihan hyperlink: anchor, link antar halaman, download file, dan mailto.', tags: ['HTML', 'Link'], url: 'pertemuan/pert5/pert5.html' },
  { no: 6, title: 'Foto dan Video', desc: 'Menampilkan gambar dengan berbagai ukuran, video, dan embed YouTube.', tags: ['HTML', 'Media'], url: 'pertemuan/pert6/pert6.html' },
  { no: 7, title: 'Tabel HTML', desc: 'Berbagai bentuk tabel: banyak kolom, caption, colspan, dan rowspan.', tags: ['HTML', 'Tabel'], url: 'pertemuan/pert7/pert7.html' },
  { no: 8, title: 'Pendaftaran Mahasiswa', desc: 'Website pendaftaran dengan form input lengkap dan halaman profil.', tags: ['HTML', 'Form', 'CSS'], url: 'pertemuan/pert8.html/index.html' },
  { no: 9, title: 'Profil Mahasiswa', desc: 'Halaman profil pribadi dengan avatar, biodata, hobi, dan keahlian.', tags: ['HTML', 'CSS'], url: 'pertemuan/pert9/pert9.html' },
  { no: 10, title: 'Perpustakaan Digital', desc: 'Website perpustakaan memakai semantic HTML: figure, video, dan beberapa halaman.', tags: ['Semantic HTML', 'CSS'], url: 'pertemuan/p.10.html/index.html' },
  { no: 11, title: 'E-commerce Shopkita', desc: 'Toko online sederhana dengan banner, kartu produk, dan grid responsif.', tags: ['HTML', 'CSS', 'Grid'], url: 'pertemuan/pert11/pert11.html' },
  { no: 12, title: 'Belajar JavaScript', desc: 'Dasar JavaScript: membaca input dan merespons klik tombol.', tags: ['JavaScript', 'DOM'], url: 'pertemuan/p12/test.html' },
  { no: 13, title: 'Aplikasi Nilai Mahasiswa', desc: 'Menentukan kelulusan dari nilai dengan percabangan if-else.', tags: ['JavaScript', 'Form'], url: 'pertemuan/p13/index.html' },
  { no: 14, title: 'Function, Object & Method', desc: 'Latihan function, object, dan method JavaScript (hasil di console).', tags: ['JavaScript'], url: 'pertemuan/p14/index.html' },
  { no: 15, title: 'Simulasi Belanja', desc: 'Kalkulator total belanja dengan diskon bertingkat.', tags: ['HTML', 'CSS', 'JavaScript'], url: 'pertemuan/p15/index.html' },
  { no: 16, title: 'Perulangan JavaScript', desc: 'for, while, do while, for..of, dan for..in (hasil di console).', tags: ['JavaScript'], url: 'pertemuan/p16/index.html' },
  { no: 17, title: 'DOM Selection', desc: 'Memilih dan mengubah elemen dengan getElementById, tag name, class, dan querySelector.', tags: ['JavaScript', 'DOM'], url: 'pertemuan/p17/index.html' },
  { no: 18, title: 'Button Menghindar', desc: 'Tombol iseng yang kabur ke posisi acak setiap kali kursor mendekat.', tags: ['CSS', 'JavaScript', 'Event'], url: 'pertemuan/p18/index.html' },
  { no: 19, title: 'Praktikum jQuery', desc: 'Ubah judul, sembunyikan dan tampilkan elemen, efek hover, dan sapaan nama dengan jQuery.', tags: ['jQuery', 'Event'], url: 'pertemuan/p19/index.html' },
  { no: 21, title: 'jQuery Logic', desc: 'IF ELSE untuk cek kelulusan dan stok, serta perulangan .each() di jQuery.', tags: ['jQuery', 'Logika'], url: 'pertemuan/p21/index.html' },
]

export const tools = ['HTML', 'CSS', 'JavaScript', 'React', 'Three.js', 'GSAP']

// Model 3D (GLB) opsional. Taruh di public/models/. Kalau ada, menggantikan foto di meja kerja.
export const models = {
  sitting: { url: 'models/duduk.glb', rotation: 0 },
}
