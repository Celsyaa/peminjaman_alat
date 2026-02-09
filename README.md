# Aplikasi Peminjaman Alat (UKK 2025/2026)

Aplikasi ini dikembangkan untuk mengelola peminjaman alat di konsentrasi keahlian Rekayasa Perangkat Lunak.

## Fitur
- **Admin**: CRUD User, Alat, Kategori, Log.
- **Petugas**: Validasi Peminjaman, Pengembalian (Denda), Laporan.
- **Peminjam**: Katalog Alat, Ajukan Pinjam, Riwayat.

## Persyaratan
- Node.js
- MySQL Server

## Cara Instalasi

### 1. Database
Import file `database.sql` ke MySQL Anda:
1. Buka phpMyAdmin atau MySQL Workbench.
2. Buat database `peminjaman_alat`.
3. Import `database.sql`.

Atau jalankan seed script (jika MySQL sudah running):
```bash
cd backend
node src/seed.js
```

### 2. Backend
```bash
cd backend
npm install
node src/app.js
```
Server berjalan di `http://localhost:3000`.

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
Aplikasi berjalan dil `http://localhost:5173`.

## Akun Demo
- **Admin**: admin / 123456
- **Petugas**: petugas / 123456
- **Peminjam**: siswa / 123456
