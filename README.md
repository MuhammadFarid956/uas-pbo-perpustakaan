# UAS PBO — Sistem Peminjaman Buku Perpustakaan Kampus (Kelompok 3)

Backend REST API dibangun menggunakan **NestJS**, **TypeORM**, **MySQL**, **Swagger**, **class-validator**, dan **JWT + bcrypt**.

## Anggota Kelompok & Pembagian Modul (Anti Merge Conflict)

| Anggota | NIM | Branch Git | Folder Tanggung Jawab |
| :--- | :--- | :--- | :--- ||
| Ahmad Kholil Y | 250101001 | `fitur/peminjaman-transaksi` | `src/peminjaman/`, `src/detail-peminjaman/` 
| Alfian Cahyo N | 250101004 | `fitur/kategori-buku` | `src/kategori/`, `src/buku/` |
| Muhammad Farid I M | 250101019 | `fitur/auth-prodi-mahasiswa` | `src/common/`, `src/auth/`, `src/users/`, `src/program-studi/`, `src/mahasiswa/` |

> *Pembagian di atas adalah rekomendasi awal; anggota dapat bertukar peran sesuai kesepakatan tim. Aturan utama: setiap anggota hanya mengedit folder miliknya dan tidak mengubah `src/app.module.ts` atau `*.entity.ts` tanpa koordinasi di grup.*

---

## Penerapan Konsep PBO dalam Fondasi Proyek

- **Enkapsulasi (Pertemuan 3):** Properti repository bersifat `private readonly`, `User.password` disembunyikan dengan `select: false`, serta mutasi stok di `Buku` dienkapsulasi lewat method `kurangiStok()` dan `tambahStok()`.
- **Pewarisan (Pertemuan 4):** Semua 7 entity mewarisi `AuditableEntity` (`extends AuditableEntity`) untuk kolom waktu `created_at`, `updated_at`, `deleted_at` dan hook `@BeforeInsert` / `@BeforeUpdate`.
- **Abstraksi (Pertemuan 5):** Kontrak `IDendaCalculator` (`interface`) diimplementasikan oleh `DendaRegulerCalculator` (`implements`) untuk tarif denda Rp2.000/hari (siap dikembangkan untuk polimorfisme jenis buku).

---

## Langkah 0 — Setup Pertama Kali oleh Anggota 1 (Push Awal ke `main`)

1. Buat proyek NestJS baru (pilih **ESM** bila ditanya di CLI v11+, agar sesuai ekstensi impor `.js` di lembar praktikum):
   ```bash
   nest new uas-pbo-perpustakaan
   cd uas-pbo-perpustakaan
   ```
2. Install seluruh dependency sekaligus di awal:
   ```bash
   npm install @nestjs/typeorm typeorm mysql2 @nestjs/config @nestjs/swagger swagger-ui-express class-validator class-transformer @nestjs/passport passport passport-local passport-jwt @nestjs/jwt bcrypt
   npm install -D @types/passport-local @types/passport-jwt @types/bcrypt
   ```
3. Ekstrak isi **`fondasi-perpustakaan-nestjs.zip`** ke dalam folder root proyek (timpa `src/app.module.ts` dan `src/main.ts` bila diminta).
   - Pastikan `.env` sudah ada di dalam file `.gitignore` bawaan `nest new`.
   - Salin `.env.example` menjadi `.env` lalu sesuaikan `DB_PASSWORD` lokal.
4. Buat database kosong di MySQL lokal:
   ```sql
   CREATE DATABASE IF NOT EXISTS db_perpustakaan
     CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
5. Jalankan aplikasi sekali untuk memastikan **7 tabel otomatis terbentuk** (`synchronize: true`):
   ```bash
   npm run start:dev
   ```
   Buka `http://localhost:3000/api` untuk mengecek Swagger UI.
6. Push fondasi ke GitHub branch `main`:
   ```bash
   git init
   git add .
   git commit -m "chore: inisialisasi fondasi proyek perpustakaan & 7 entity"
   git branch -M main
   git remote add origin <URL_REPO_GITHUB>
   git push -u origin main
   ```

> **Catatan Impor `.js`:** Proyek mengikuti standar modul praktikum (NodeNext/ESM) sehingga impor lokal wajib memakai ekstensi `.js`. Cek `tsconfig.json` dan pastikan `"module": "nodenext"` serta `"moduleResolution": "nodenext"`. Jika laptop anggota menggunakan proyek CommonJS (`"module": "commonjs"`), gunakan `tsconfig.json` yang sama dari repo ini (jangan diubah sendiri-sendiri).

---

## Langkah Setup untuk Anggota 2 & 3

1. Clone repo & install dependency:
   ```bash
   git clone <URL_REPO_GITHUB>
   cd uas-pbo-perpustakaan
   npm install
   ```
2. Salin `.env.example` menjadi `.env`, sesuaikan `DB_PASSWORD` MySQL lokal masing-masing.
3. Buat database kosong `db_perpustakaan` di MySQL lokal.
4. Jalankan `npm run start:dev` satu kali agar `synchronize: true` membentuk ke-7 tabel secara otomatis.
5. *(Opsional)* Isi data awal:
   - Generate hash bcrypt di terminal:
     ```bash
     node -e "import('bcrypt').then(m => (m.default || m).hash('admin123', 10).then(console.log))"
     node -e "import('bcrypt').then(m => (m.default || m).hash('petugas123', 10).then(console.log))"
     ```
   - Ganti `<HASH_BCRYPT_ADMIN>` dan `<HASH_BCRYPT_PETUGAS1>` pada `database/seed.sql`, lalu import ke `db_perpustakaan`.
   - Alternatif cepat: buat 2 akun lewat Swagger `POST /users` terlebih dahulu (password minimal 8 karakter), lalu jalankan bagian `INSERT` selain `user` dari `database/seed.sql`.
6. Buat branch masing-masing dari `main`:
   ```bash
   git checkout -b fitur/kategori-buku      # atau fitur/peminjaman-transaksi
   ```

---

## Alur Kerja Harian Git

```bash
# Sebelum mulai ngoding, tarik update terbaru dari main
git pull origin main

# Setelah fitur selesai dan lolos uji di Swagger http://localhost:3000/api
git add .
git commit -m "feat(kategori): implementasi CRUD dan validasi relasi hapus"
git push -u origin <nama-branch>
```
Buka **Pull Request (PR)** di GitHub menuju `main`, review singkat bersama tim, lalu merge.

---

## Catatan Keamanan Endpoint `POST /users`

Pada fondasi ini, endpoint `POST /users` sengaja **dibuka sementara** (belum dipasang `@UseGuards(JwtAuthGuard)`) agar tim dapat membuat akun petugas pertama di database kosong tanpa terkunci. Endpoint `GET`, `PATCH`, dan `DELETE /users` sudah diproteksi JWT. Menjelang demo final (jika data user sudah ter-seed), tim dapat menambahkan `@UseGuards(JwtAuthGuard)` pada `POST /users` bila diinginkan.
