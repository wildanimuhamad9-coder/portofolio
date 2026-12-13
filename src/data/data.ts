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
    { value: '13', label: 'Tugas pertemuan' },
    { value: '6', label: 'Proyek web' },
    { value: '5', label: 'Semester' },
  ],
}

// Bagian "Tools & Skills". Ikon otomatis untuk HTML, CSS, JavaScript, TypeScript, React.
// Tool lain tampil dengan inisial.
export const toolset = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Three.js', 'GSAP', 'Git', 'VS Code']
export const skills = ['Responsive Layout', 'Semantic HTML', 'DOM Manipulation', 'Form & Validasi Input', 'Frontend Development', 'Problem Solving']

// "Portfolio Showcase" — proyek.
// Gambar opsional: taruh screenshot di public/works/ lalu isi image ('works/a.jpg'), image2 & image3 untuk HP kiri/kanan.
export const projects = [
  {
    type: 'Website', title: 'Portofolio Pribadi',
    desc: 'Website portofolio ini: scene 3D interaktif, animasi scroll, dan tampilan responsif.',
    tags: ['React', 'TypeScript', 'Three.js', 'GSAP'],
    long: ['Website portofolio pribadi yang dibangun dengan React dan Vite sebagai project Pemrograman Web 1.', 'Bagian depannya berupa meja kerja 3D (Three.js), dengan animasi scroll dari GSAP dan Motion.'],
    features: ['Scene 3D interaktif di hero', 'Navigasi menu ke setiap section', 'Tampilan responsif desktop & mobile'],
    demo: '', repo: 'https://github.com/wildanimuhamad9-coder/portofolio', image: '', image2: '', image3: '', colors: ['#7c3aed', '#22d3ee'],
  },
  {
    type: 'Website', title: 'Perpustakaan Digital',
    desc: 'Website perpustakaan kampus dengan semantic HTML, CSS, dan halaman login.',
    tags: ['Semantic HTML', 'CSS'],
    long: ['Website informasi perpustakaan digital kampus yang disusun dengan elemen semantic HTML.', 'Dilengkapi galeri kegiatan, video, dan halaman login.'],
    features: ['Struktur semantic (header, nav, main, footer)', 'Galeri foto dan video', 'Halaman login'],
    demo: 'pertemuan/p10/index.html', repo: '', image: '', image2: '', image3: '', colors: ['#2563ff', '#a855f7'],
  },
  {
    type: 'Web App', title: 'Simulasi Belanja',
    desc: 'Kalkulator total belanja dengan diskon bertingkat, dihitung dengan JavaScript.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    long: ['Aplikasi kecil untuk menghitung total bayar dari nama pembeli dan total belanja.', 'Diskon 10%, 15%, atau 20% diberikan otomatis sesuai besar belanja.'],
    features: ['Validasi input kosong & negatif', 'Diskon bertingkat dengan if-else', 'Format Rupiah otomatis'],
    demo: 'pertemuan/p15/index.html', repo: '', image: '', image2: '', image3: '', colors: ['#22c55e', '#facc15'],
  },
  {
    type: 'Web App', title: 'Aplikasi Nilai Mahasiswa',
    desc: 'Menentukan kelulusan mahasiswa dari nilai yang dimasukkan.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    long: ['Form sederhana untuk memasukkan nama dan nilai mahasiswa.', 'JavaScript memeriksa rentang nilai lalu menampilkan status Lulus atau Tidak Lulus.'],
    features: ['Validasi nilai 0–100', 'Hasil langsung tampil di halaman', 'Tampilan kartu yang rapi'],
    demo: 'pertemuan/p13/index.html', repo: '', image: '', image2: '', image3: '', colors: ['#f97316', '#ec4899'],
  },
  {
    type: 'Website', title: 'Pendaftaran Mahasiswa',
    desc: 'Form pendaftaran lengkap: teks, email, password, tanggal, upload, radio, dan dropdown.',
    tags: ['HTML', 'Form'],
    long: ['Website pendaftaran mahasiswa yang memakai hampir semua jenis input form HTML.'],
    features: ['Berbagai jenis input form', 'Validasi bawaan dengan required', 'Navigasi antar halaman'],
    demo: 'pertemuan/p8/pertemuan8.html', repo: '', image: '', image2: '', image3: '', colors: ['#06b6d4', '#3b82f6'],
  },
  {
    type: 'Mini Game', title: 'Button Menghindar',
    desc: 'Tombol iseng yang kabur ke posisi acak setiap kali kursor mendekat.',
    tags: ['CSS', 'JavaScript', 'Event'],
    long: ['Latihan event JavaScript: tombol berpindah ke posisi acak saat kursor mendekat.'],
    features: ['Event mouse', 'Posisi acak dengan Math.random', 'Animasi transisi CSS'],
    demo: 'pertemuan/p18/index.html', repo: '', image: '', image2: '', image3: '', colors: ['#ef4444', '#f59e0b'],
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

// Tugas tiap pertemuan. File aslinya ada di public/pertemuan/.
export const pertemuan = [
  { no: 2, title: 'Perkembangan Teknologi', desc: 'Artikel tentang teknologi di era digital dengan heading dan paragraf.', tags: ['HTML'], url: 'pertemuan/p2/pertemuan2.html' },
  { no: 3, title: 'Portal Mahasiswa', desc: 'Halaman portal mahasiswa Sistem Informasi: profil, form dan tabel data akademik.', tags: ['HTML', 'Form', 'Tabel'], url: 'pertemuan/p3/pertemuan3.html' },
  { no: 4, title: 'Informasi Akademik', desc: 'Website informasi akademik dengan navigasi dan daftar mata kuliah.', tags: ['HTML', 'List'], url: 'pertemuan/p4/pertemuan4.html' },
  { no: 5, title: 'Link pada HTML', desc: 'Latihan hyperlink: link antar halaman, anchor, file dan mailto.', tags: ['HTML', 'Link'], url: 'pertemuan/p5/pertemuan5.html' },
  { no: 6, title: 'Foto dan Video', desc: 'Menampilkan gambar dengan berbagai ukuran dan memutar video di halaman web.', tags: ['HTML', 'Media'], url: 'pertemuan/p6/pertemuan6.html' },
  { no: 7, title: 'Tabel HTML', desc: 'Berbagai bentuk tabel: banyak kolom, caption, dan penggabungan sel.', tags: ['HTML', 'Tabel'], url: 'pertemuan/p7/pertemuan7.html' },
  { no: 8, title: 'Pendaftaran Mahasiswa', desc: 'Website pendaftaran dengan form input lengkap yang disusun dalam tabel.', tags: ['HTML', 'Form'], url: 'pertemuan/p8/pertemuan8.html' },
  { no: 9, title: 'Profil Mahasiswa', desc: 'Halaman profil pribadi dengan foto, biodata dan navigasi.', tags: ['HTML'], url: 'pertemuan/p9/pertemuan9.html' },
  { no: 10, title: 'Perpustakaan Digital', desc: 'Website perpustakaan memakai semantic HTML dan CSS, lengkap dengan halaman login.', tags: ['Semantic HTML', 'CSS'], url: 'pertemuan/p10/index.html' },
  { no: 12, title: 'Belajar JavaScript', desc: 'Dasar JavaScript: membaca input dan merespons klik tombol.', tags: ['JavaScript', 'DOM'], url: 'pertemuan/p12/belajarr.html' },
  { no: 13, title: 'Aplikasi Nilai Mahasiswa', desc: 'Menentukan kelulusan dari nilai dengan percabangan if-else.', tags: ['JavaScript', 'Form'], url: 'pertemuan/p13/index.html' },
  { no: 15, title: 'Simulasi Belanja', desc: 'Kalkulator total belanja dari form input, dihitung dengan JavaScript.', tags: ['HTML', 'CSS', 'JavaScript'], url: 'pertemuan/p15/index.html' },
  { no: 18, title: 'Button Menghindar', desc: 'Tombol iseng yang kabur ke posisi acak setiap kali kursor mendekat.', tags: ['CSS', 'JavaScript', 'Event'], url: 'pertemuan/p18/index.html' },
]

export const tools = ['HTML', 'CSS', 'JavaScript', 'React', 'Three.js', 'GSAP']

// Model 3D (GLB) opsional. Taruh di public/models/. Kalau ada, menggantikan foto di meja kerja.
export const models = {
  sitting: { url: 'models/duduk.glb', rotation: 0 },
}
