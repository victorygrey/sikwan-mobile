# Integrasi Supabase - SIKWAN

## Status Integrasi Modul

### ✅ Modul yang Sudah Terintegrasi dengan Supabase

#### 1. **Authentication & Profile Management**

- **Web & Mobile**: Login dengan email & password
- **Web & Mobile**: Session persistence (auto-login)
- **Web & Mobile**: Fetch profile data dari tabel `profiles`
- **Web Only**: Registrasi karyawan baru oleh Admin

#### 2. **Attendance (Absensi)**

- **Web & Mobile**: Check-in dengan verifikasi wajah AI
- **Web & Mobile**: Check-out otomatis untuk hari yang sama
- **Web & Mobile**: Penyimpanan lokasi GPS (latitude & longitude)
- **Web & Mobile**: Riwayat absensi dari database
- **Web & Mobile**: Status absensi (present/late)

#### 3. **Timesheet**

- **Web & Mobile**: Tambah tugas harian/bulanan
- **Web & Mobile**: Fetch daftar timesheet dari database
- **Web & Mobile**: Filter berdasarkan tipe (daily/monthly)
- **Web & Mobile**: Status approval (pending/approved/rejected)

#### 4. **Leave Requests (Izin/Cuti)**

- **Web & Mobile**: Form pengajuan izin/cuti (sakit, cuti, izin)
- **Web & Mobile**: Fetch daftar pengajuan dari database
- **Web & Mobile**: Tampilan status approval (pending/approved/rejected)
- **Web & Mobile**: Validasi input form
- **Mobile**: Modal form dengan UI yang user-friendly

#### 5. **Overtime Requests (Lembur)**

- **Web & Mobile**: Form pengajuan lembur dengan waktu mulai-selesai
- **Web & Mobile**: Fetch daftar pengajuan lembur dari database
- **Web & Mobile**: Tampilan status approval
- **Web & Mobile**: Keterangan pekerjaan lembur
- **Mobile**: Modal form dengan validasi lengkap

#### 6. **Client Visits (Kunjungan Marketing)**

- **Web & Mobile**: Form input kunjungan klien (nama, lokasi, tujuan)
- **Web & Mobile**: Fetch daftar kunjungan dari database
- **Web & Mobile**: Tampilan status approval
- **Web & Mobile**: Validasi input form
- **Mobile**: Conditional tab - hanya muncul untuk user marketing
- **Mobile**: Modal form dengan UI yang user-friendly

#### 7. **Approval System (Manager/Admin)**

- **Web & Mobile**: Fetch semua pengajuan dari database (Leave, Overtime, Timesheet, Visits)
- **Web & Mobile**: Filter berdasarkan tipe pengajuan
- **Web & Mobile**: Approve atau Reject pengajuan dengan update ke database
- **Web & Mobile**: Badge counter untuk pending requests
- **Web & Mobile**: Tampilan card dengan detail lengkap
- **Mobile**: Conditional tab - hanya muncul untuk Manager/Admin
- **Mobile**: Horizontal scrollable tabs untuk filter

---

## 🎉 Semua Modul Telah Terintegrasi!

Semua modul utama SIKWAN telah berhasil diintegrasikan dengan Supabase untuk Web dan Mobile. Aplikasi siap untuk testing dan deployment!

---

## Cara Menjalankan Aplikasi

### Prerequisites

1. Buat project di [Supabase](https://supabase.com)
2. Jalankan SQL dari file `schema.sql` di SQL Editor Supabase
3. Copy URL dan Anon Key dari Supabase Dashboard

### Setup Web Application

```bash
cd d:/Project/sikwan---sistem-informasi-karyawan

# Edit .env.local
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
GEMINI_API_KEY=your_gemini_key

# Install & Run
npm install
npm run dev
```

### Setup Mobile Application

```bash
cd d:/Project/sikwan---sistem-informasi-karyawan/mobile

# Edit .env.local
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
EXPO_PUBLIC_GEMINI_API_KEY=your_gemini_key

# Install & Run
npm install --legacy-peer-deps
npm start
```

---

## Catatan Penting

### Verifikasi Wajah

Saat ini menggunakan **Gemini AI** untuk verifikasi wajah. Alternatif yang bisa dipertimbangkan:

- **Face-api.js** (gratis, offline, client-side)
- **Amazon Rekognition** (berbayar, akurasi tinggi)
- **MediaPipe Face Detection** (gratis, ringan)

### Keamanan

- Password default untuk karyawan baru: `karyawan123`
- Nonaktifkan email confirmation di Supabase untuk testing
- Aktifkan Row Level Security (RLS) di production

### Database Schema

Semua tabel sudah dibuat via `schema.sql`:

- `profiles` - Data karyawan
- `attendance` - Riwayat absensi
- `timesheets` - Daftar tugas
- `leave_requests` - Pengajuan izin/cuti
- `overtime_requests` - Pengajuan lembur
- `client_visits` - Kunjungan marketing

---

## Deployment

### Web (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

**Catatan**: Pastikan environment variables sudah diset di Vercel Dashboard.

### Mobile (Expo)

```bash
# Build APK
eas build --platform android --profile preview

# Submit to Play Store
eas submit --platform android
```

---

## Troubleshooting

### Error: "Invalid API Key"

- Pastikan environment variables sudah benar
- Restart dev server setelah mengubah `.env.local`

### Error: "Row Level Security"

- Untuk testing, disable RLS di Supabase
- Untuk production, buat policy yang sesuai

### Mobile: "Network request failed"

- Pastikan URL Supabase tidak menggunakan `localhost`
- Cek koneksi internet perangkat
- Pastikan `react-native-url-polyfill` sudah terinstall

---

**Last Updated**: 2026-01-29
**Version**: 1.0.0-beta
