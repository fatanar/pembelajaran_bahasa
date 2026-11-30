# 🇯🇵 Nihongo Note — Platform Catatan & Anki Pembelajaran Bahasa Jepang

Aplikasi web interaktif untuk membuat **Catatan Bahasa Jepang**, **Kartu Anki Flashcard**, **Pemindai Foto Tulisan Jepang (OCR)**, dan **Latihan Soal Interaktif dengan Suara serta Canvas Menulis Karakter Jepang**.

---

## 🛠️ Tech Stack

- **Frontend**:
  - **Framework**: Next.js 14 (App Router), React.js 18
  - **Language**: TypeScript
  - **Styling**: Tailwind CSS
  - **HTTP Client**: Axios
  - **State Management**: Redux Toolkit & React Hooks
  - **Interactivity**: HTML5 Canvas Drawing Pad (Menulis Kanji), Web Speech API (Audio Pengucapan Bahasa Jepang), Tesseract.js (Client-side OCR Pemindai Foto)
- **Backend**:
  - **Framework**: Express.js
  - **Language**: TypeScript
  - **Database**: MySQL
  - **ORM**: Prisma ORM
  - **Authentication**: JWT (JSON Web Token) & bcryptjs
- **Arsitektur**: Monorepo Turborepo (`apps/api` & `apps/web`)

---

## ✨ Fitur-Fitur Utama

### 1. 🏠 Landing Page & Autentikasi
- **Halaman Utama (Landing Page)**: Menjelaskan platform catatan & flashcard bahasa Jepang dengan tombol **Masuk (Login)** dan **Daftar (Register)** yang mengarahkan pengguna ke halaman masing-masing (`/login` dan `/register`).
- **Sistem Akun Pribadi**: Setiap akun memiliki catatan dan kartu Anki miliknya sendiri secara terisolasi dan aman.

### 2. 🎴 Tombol "Create" (Buat Catatan Baru)
- Terdapat tombol mencolok bertulisan **"Create"** / **"Buat Catatan"**.
- Saat ditekan, muncul pilihan jenis catatan:
  - **🎴 Kartu Anki (Flashcard)**: Untuk hafalan kosakata/ungkapan bolak-balik dengan gambar, audio, dan latihan menulis.
  - **📝 Catatan Materi / Tata Bahasa**: Untuk rangkuman penjelasan tata bahasa lengkap.
- **Formulir Pembuatan**:
  - **Bahasa Indonesia**: Arti / Terjemahan.
  - **Bahasa Jepang**: Tulisan Kanji / Kana / Hiragana.
  - **Cara Baca**: Furigana / Romaji (misal: *がっこう / gakkou*).
  - **Kategori**: Pilih dari kategori yang ada atau ketik kategori baru langsung.
  - **Unggah Gambar**: Foto dari perangkat atau kamera.
  - **Keyboard Bantuan Kana**: Tombol bantuan cepat untuk mengetik karakter Hiragana/Katakana.

### 3. 📷 Fitur Scan Foto Tulisan Jepang (OCR)
- Terdapat tombol **"📷 Scan Foto Tulisan Jepang (OCR)"** pada modal pembuatan Anki.
- Pengguna dapat:
  1. Mengambil foto tulisan Jepang langsung lewat kamera perangkat, atau
  2. Mengunggah gambar dari galeri (buku teks, kemasan, komik/manga, papan nama).
- Sistem memindai gambar menggunakan OCR aksara Jepang (`jpn`), mengekstrak karakter teks tulisan Jepang secara otomatis, dan mengisikannya langsung ke kolom **Bahasa Jepang**!

### 4. 📂 Pengelompokan Kategori Anki
- Pengguna dapat mengelompokkan catatan/Anki ke dalam kategori:
  - 🏫 **Sekolah (学校)**
  - 💼 **Di Kantor (会社・仕事)**
  - 🍽️ **Restoran & Makanan (料理・食事)**
  - ✈️ **Perjalanan & Transportasi (旅行・交通)**
  - ☀️ **Kehidupan Sehari-hari (日常会話)**
  - 🛍️ **Kategori Baru Kustom** (dibuat secara instan saat menambah catatan)

### 5. 🎯 Fitur Latihan Soal (Practice)
Pengguna dapat memilih kategori Anki apa saja yang ingin dilatih (misal: hanya "Sekolah", atau hanya "Di Kantor", atau gabungan) dan memilih 3 mode latihan:
- ✍️ **Mode Menulis Bahasa Jepang (Stroke / Canvas Writing)**:
  - Menampilkan arti Bahasa Indonesia.
  - Tersedia **Canvas Interaktif Tempat Menulis**: Pengguna dapat menulis karakter Kanji/Kana menggunakan mouse atau layar sentuh (*touch*).
  - Fitur **Hapus Goresan (Clear)**, ganti warna kuas, dan **"Lihat Contoh Tulisan"** untuk membandingkan goresan tulisan tangan pengguna dengan karakter referensi aslinya.
- 🔊 **Mode Flashcard & Audio Suara Jepang**:
  - Kartu bolak-balik (klik untuk flip arti).
  - Tombol **Audio Pengucapan Suara Asli Jepang** (*Text-to-Speech ja-JP*).
  - Penilaian *Spaced Repetition* Anki (*Lupa / Again*, *Sulit / Hard*, *Bagus / Good*, *Mudah / Easy*).
- 📝 **Mode Kuis Pilihan Ganda**:
  - Soal tebak arti dinamis 4 pilihan dengan feedback benar/salah instan dan skor akhir.

---

## 📁 Struktur Folder Project

```
Pembelajaran_Bahasa/
├── apps/
│   ├── api/                           # Backend (Express.js + Prisma + MySQL)
│   │   ├── prisma/
│   │   │   ├── schema.prisma          # Skema database MySQL
│   │   │   └── seed.ts                # Seeder kurikulum & akun demo
│   │   ├── src/
│   │   │   ├── controllers/           # Note, Category, Practice, Auth, Admin
│   │   │   ├── lib/                   # Auth JWT, ErrorHandler, Response
│   │   │   ├── routers/               # note.router, category.router, practice.router
│   │   │   ├── services/              # note.service, category.service, practice.service
│   │   │   ├── app.ts                 # Express application & CORS
│   │   │   ├── config.ts              # Konfigurasi env
│   │   │   ├── index.ts               # Server entry point
│   │   │   └── prisma.ts              # Prisma singleton
│   │   ├── .env
│   │   └── package.json
│   │
│   └── web/                           # Frontend (Next.js 14 + Tailwind + TypeScript)
│       ├── public/
│       ├── src/
│       │   ├── app/
│       │   │   ├── (auth)/            # Login & Register
│       │   │   ├── (learning)/
│       │   │   │   ├── notes/page.tsx # Dashboard Catatan, Tombol "Create", Filter Kategori
│       │   │   │   ├── practice/page.tsx # Latihan Soal (Pilih Kategori, Canvas Menulis, Audio)
│       │   │   │   ├── dashboard/page.tsx# Dashboard Belajar Minna
│       │   │   │   ├── chapters/page.tsx # Peta Bab
│       │   │   │   └── layout.tsx
│       │   │   ├── admin/             # Dashboard Admin CRUD
│       │   │   ├── globals.css
│       │   │   ├── layout.tsx
│       │   │   └── page.tsx           # Landing Page
│       │   ├── components/
│       │   │   ├── notes/
│       │   │   │   ├── CreateNoteModal.tsx # Form Modal Create Anki / Catatan
│       │   │   │   ├── NoteCard.tsx        # Kartu Anki dengan Flip & Audio
│       │   │   │   ├── OcrScannerModal.tsx # Pemindai Foto Tulisan Jepang (OCR)
│       │   │   │   └── WritingCanvas.tsx   # Canvas Interaktif Menulis Kanji/Kana
│       │   │   ├── layout/        # Navbar & Sidebar
│       │   │   └── ui/            # Button, Card, Modal, Progress, Badge
│       │   ├── hooks/             # useAuth, useLesson, useProgress
│       │   ├── lib/               # api.ts (Axios client) & utils.ts
│       │   ├── redux/             # Redux toolkit store & slices
│       │   ├── types/             # TypeScript interfaces
│       │   ├── hooks.ts
│       │   ├── middleware.ts      # Proteksi route autentikasi
│       │   └── store.ts
│       ├── next.config.js
│       ├── tailwind.config.js
│       └── package.json
├── package.json
└── README.md
```

---

## 🚀 Panduan Menjalankan Aplikasi

### 1. Pastikan Database MySQL Aktif
Buat database baru bernama `nihongo_db` di MySQL Anda (misalnya via XAMPP, Laragon, atau Docker).

Sesuaikan koneksi di `apps/api/.env`:
```env
DATABASE_URL="mysql://root:password_anda@localhost:3306/nihongo_db"
JWT_SECRET="nihongo_super_secret_jwt_key_2024_secure"
PORT=5000
FRONTEND_URL="http://localhost:3000"
```

### 2. Migrasi Database & Seed Data
Jalankan di folder `apps/api`:
```bash
cd apps/api
npx prisma db push
npx ts-node prisma/seed.ts
cd ../..
```

### 3. Jalankan Backend (API Express)
Buka terminal baru:
```bash
cd apps/api
npm run dev
```
*API berjalan di `http://localhost:5000`*

### 4. Jalankan Frontend (Next.js)
Buka terminal baru:
```bash
cd apps/web
npm run dev
```
*Website berjalan di `http://localhost:3000`*

---

## 🔑 Akun Demo Cepat
Tersedia akun demo di halaman `/login`:
- **Akun Murid**: `user@nihongo.com` / `user123`
- **Akun Administrator**: `admin@nihongo.com` / `admin123`
# pembelajaran_bahasa
