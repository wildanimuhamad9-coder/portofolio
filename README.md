# Portofolio — M. Zharfan Naufal W

Website portofolio pribadi dengan scene 3D interaktif di bagian depan.

Project Pemrograman Web 1 — M. Zharfan Naufal W (NIM 241091700705), Sistem Informasi, Universitas Pamulang.

**Website online:** https://wildanimuhamad9-coder.github.io/portofolio/

Dibuat dengan **React**, **TypeScript**, **Three.js**, **GSAP** dan **Motion**, lalu di-bundle memakai **Vite**.

---

## Cara menjalankan

```bash
npm install      # pasang semua library (sekali saja)
npm run dev      # buka di http://localhost:5173
npm run build    # buat versi siap online di folder dist/
```

---

## Struktur folder

```
portofolio/
├── index.html              → halaman HTML utama, tempat React dipasang (#root)
├── package.json            → daftar library & perintah (dev, build)
├── vite.config.ts          → pengaturan Vite (bundler)
├── tsconfig*.json          → pengaturan TypeScript
│
├── public/                 → file statis, disalin apa adanya
│   ├── avatar.png          → gambar karakter (dipakai di hero, kartu ID, About)
│   ├── favicon.svg         → ikon tab browser
│   ├── lottie/             → animasi alien (LottieFiles): alien.lottie (tombol) & alien-pop.lottie (menu)
│   ├── pertemuan/          → tugas Rekayasa Web tiap pertemuan (p2 … p18), dibuka dari section Tugas
│   └── models/             → tempat file 3D .glb (opsional)
│
└── src/                    → semua kode sumber
    ├── main.tsx            → titik awal: memasang <App /> ke halaman
    ├── App.tsx             → susunan halaman: loader, navigasi, hero, semua section, footer
    │
    ├── data/
    │   └── data.ts         → SEMUA ISI TEKS: nama, email, proyek, sertifikat, perjalanan
    │
    ├── components/
    │   ├── Lanyard.tsx     → kartu ID yang tergantung di tali dan bisa ditarik
    │   ├── AlienButton.tsx → tombol gelap bercahaya ungu, alien naik saat di-hover
    │   └── HoverAlien.tsx  → menu & tombol showcase: saat di-hover jadi kotak hitam-ungu dan alien naik
    │
    ├── sections/
    │   ├── AboutTools.tsx  → section "About" (kartu profil) dan "Tools & Skills"
    │   ├── Showcase.tsx    → section "Portfolio Showcase" (tab, slider proyek, modal)
    │   └── Pertemuan.tsx   → section "Tugas Pertemuan": kotak untuk setiap tugas Rekayasa Web
    │
    ├── three/              → semua yang 3D (Three.js)
    │   ├── HeroScene.tsx   → scene hero: kamera, lampu, lantai, efek cahaya
    │   ├── Workspace.tsx   → meja kerja: monitor berisi kode, laptop, mug, tanaman, buku
    │   └── Models.tsx      → memuat model 3D .glb (kalau ada)
    │
    ├── utils/
    │   ├── intro.ts        → waktu mulai animasi pembuka (dipakai kamera 3D)
    │   └── springs.ts      → pengaturan animasi pegas (Motion)
    │
    └── styles/
        └── index.css       → semua tampilan: warna, font, layout, animasi CSS
```

---

## Alur halaman

1. **Loader** — nama muncul dan angka menghitung 000 → 100.
2. **Hero** — scene 3D meja kerja. Kamera meluncur masuk, lalu bergerak mengikuti mouse.
   Saat di-scroll, kamera "masuk" ke layar monitor.
3. **Kartu ID** — bisa ditarik dan diayun (fisika tali, *Verlet integration*).
4. **About** — kartu profil yang bisa ditarik dan miring mengikuti kursor.
5. **Tools & Skills** — ikon tools bisa dilempar dan memantul kembali.
6. **Portfolio Showcase** — tab Proyek / Sertifikat, slider dengan mockup HP, detail dalam modal.
7. **Tugas Pertemuan** — kotak kaca untuk setiap tugas Rekayasa Web, klik untuk membuka hasilnya.
8. **Sekarang, Perjalanan, Kontak** — muncul bertahap saat di-scroll.

---

## Library yang dipakai

| Library | Untuk apa |
|---|---|
| React | menyusun halaman dari komponen |
| Three.js + React Three Fiber + Drei | scene 3D di hero |
| @react-three/postprocessing | efek cahaya (bloom) dan vignette |
| GSAP + ScrollTrigger | animasi pembuka dan animasi saat scroll |
| Lenis | scroll yang halus |
| Motion | animasi interaksi: tab, slider, modal, hover |
| dotLottie (LottieFiles) | animasi alien pada tombol dan menu navigasi |

---

## Mengganti isi

Hampir semua teks ada di **`src/data/data.ts`**. Ganti nama, email, link sosial media,
proyek dan sertifikat di sana. Foto karakter: ganti `public/avatar.png` (PNG latar transparan).
