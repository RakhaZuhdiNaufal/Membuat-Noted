# 📝 NOTAS — Aplikasi Catatan & Kalender Interaktif

**NOTAS** adalah aplikasi manajemen catatan pribadi dan kalender interaktif modern yang dibangun menggunakan **React Native**, **Expo SDK 54**, dan **Supabase Authentication**. Aplikasi ini mengusung estetika visual bergaya *Sage/Vintage Green* yang nyaman di mata dengan antarmuka pengguna yang bersih dan responsif.

---

## 🌟 Fitur Utama

- 🔐 **Supabase Authentication**: Sistem pendaftaran akun (*Register*) dan masuk (*Login*) terenkripsi dengan manajemen sesi otomatis (*Persistent Session* via `AsyncStorage`).
- 📝 **Dashboard Catatan (CRUD)**: Kelola catatan harian kamu dengan mudah — tambah catatan baru, lihat daftar catatan, perbarui (*edit*), dan hapus (*delete*).
- ⏰ **Widget Waktu & Tanggal Real-Time**: Tampilan jam dan tanggal berbahasa Indonesia yang diperbarui secara langsung di halaman dashboard.
- 📅 **Kalender Interaktif 2026**: Kalender lengkap tahun 2026 yang dilengkapi dengan daftar **Hari Libur Nasional Indonesia** serta penjelasannya saat tanggal diklik.
- 🎨 **Desain Elegtis (Vintage Sage Theme)**: Palet warna hijau sage yang lembut dan konsisten di seluruh aplikasi.
- 📱 **Multi-Platform Support**: Dapat dijalankan di Android, iOS, maupun Web.

---

## 🛠️ Teknologi yang Digunakan

- **Core & Framework**: [React Native](https://reactnative.dev/) (v0.81.5) & [Expo SDK 54](https://expo.dev/)
- **Routing & Navigasi**: [Expo Router v6](https://docs.expo.dev/router/introduction/) (File-based Routing)
- **Backend & Auth**: [Supabase](https://supabase.com/) (`@supabase/supabase-js`)
- **Session Storage**: [`@react-native-async-storage/async-storage`](https://github.com/react-native-async-storage/async-storage)
- **Icons**: `@expo/vector-icons` (Ionicons)
- **Language**: TypeScript

---

## 📁 Struktur Proyek

```text
Notas/
├── app/                      # Navigasi & Halaman (Expo Router)
│   ├── _layout.tsx           # Root Stack Navigator & Guard Autentikasi
│   ├── index.tsx             # Welcome / Splash Screen
│   ├── login.tsx             # Halaman Login
│   ├── register.tsx          # Halaman Register
│   ├── modal.tsx            # Halaman Modal
│   └── (tabs)/               # Bottom Tab Menu
│       ├── _layout.tsx       # Konfigurasi Tab Navigator
│       ├── dashboard.tsx     # Dashboard Catatan Utama (CRUD)
│       ├── calendar.tsx      # Kalender Libur Nasional 2026 & Logout
│       └── explore.tsx       # Halaman Eksplorasi
├── context/                  # React State Management
│   └── auth.tsx              # AuthProvider & Custom Hook useAuth()
├── lib/                      # Helper & Integrasi Eksternal
│   └── supabase.ts           # Inisialisasi Supabase Client
├── constants/                # Tema & Skema Warna
│   └── theme.ts
├── components/               # Komponen UI Reusable
│   ├── themed-text.tsx
│   ├── themed-view.tsx
│   └── ui/
├── assets/                   # Gambar, Font & Ilustrasi
├── .env.example              # Template variabel lingkungan
└── package.json
```

---

## 🚀 Cara Menjalankan Proyek

### 1. Prasyarat
Pastikan kamu telah menginstall:
- [Node.js](https://nodejs.org/) (versi LTS direkomendasikan)
- [Git](https://git-scm.com/)

### 2. Kloning Repositori
```bash
git clone https://github.com/username/notas.git
cd notas
```

### 3. Instalasi Dependencies
```bash
npm install
```

### 4. Konfigurasi Environment Variables
Buat file `.env` di direktori utama proyek (bisa menyalin dari `.env.example`):
```bash
cp .env.example .env
```

Isi nilai kredensial Supabase proyek kamu di dalam `.env`:
```env
EXPO_PUBLIC_SUPABASE_URL=https://<project-id>.supabase.co
EXPO_PUBLIC_SUPABASE_KEY=<anon-key-supabasemu>
EXPO_PUBLIC_SUPABASE_ANON_KEY=<anon-key-supabasemu>
```

### 5. Jalankan Aplikasi
```bash
# Membuka Expo CLI Server
npx expo start

# Untuk membuka di browser web langsung:
npx expo start --web
```

> **Tips**: Unduh aplikasi **Expo Go** di Play Store (Android) atau App Store (iOS) lalu scan QR code yang muncul di terminal untuk mencoba di perangkat asli.

---

## 📄 Lisensi

Proyek ini dibuat untuk keperluan akademik dan pembelajaran. Bebas dikembangkan lebih lanjut.
