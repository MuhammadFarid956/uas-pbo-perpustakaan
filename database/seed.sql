-- =====================================================================
-- FILE    : database/seed.sql
-- PROYEK  : Sistem Peminjaman Buku Perpustakaan Kampus (Kelompok 3)
-- ANGGOTA : Ahmad Kholil Y (250101001)
--           Alfian Cahyo N (250101004)
--           Muhammad Farid I M (250101019)
-- DB      : db_perpustakaan (MySQL, InnoDB, utf8mb4)
-- =====================================================================
-- PETUNJUK EKSEKUSI (dengan TypeORM synchronize: true):
-- 1. Buat database kosong di MySQL:
--      CREATE DATABASE IF NOT EXISTS db_perpustakaan
--        CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- 2. Jalankan aplikasi NestJS pertama kali (npm run start:dev) agar
--    TypeORM otomatis membuat ke-7 tabel beserta relasinya.
-- 3. Sebelum meng-import file ini, ganti placeholder hash password
--    pada bagian INSERT INTO `user` menggunakan hash bcrypt asli.
--    Cara membuat hash bcrypt di terminal (dari folder proyek):
--      node -e "import('bcrypt').then(m => (m.default || m).hash('admin123', 10).then(console.log))"
--      node -e "import('bcrypt').then(m => (m.default || m).hash('petugas123', 10).then(console.log))"
--    Alternatif: biarkan INSERT `user` dilewati, lalu tambahkan user
--    lewat Swagger POST /users agar hook @BeforeInsert() meng-hash otomatis
--    (pastikan id_user 1 dan 2 sudah ada sebelum INSERT `peminjaman`).
-- 4. Jalankan file ini (via phpMyAdmin, DBeaver, atau CLI mysql):
--      mysql -u root -p db_perpustakaan < seed.sql
-- =====================================================================

USE `db_perpustakaan`;

-- ---------------------------------------------------------------------
-- 1. Master Program Studi (program_studi)
--    P001 & P002 mengikuti sampel praktikum Pertemuan 11.
-- ---------------------------------------------------------------------
INSERT INTO `program_studi` (`kode_prodi`, `nama_prodi`, `created_at`, `updated_at`, `deleted_at`) VALUES
('P001', 'S1-Sistem Informasi',      '2026-12-04 17:38:14', '2026-12-04 17:38:18', NULL),
('P002', 'S1-Teknik Informatika',    '2026-12-04 17:38:31', '2026-12-04 17:38:33', NULL),
('P003', 'D3-Manajemen Informatika', '2026-12-04 17:40:00', '2026-12-04 17:40:00', NULL);

-- ---------------------------------------------------------------------
-- 2. Petugas Perpustakaan (user)
--    PENTING: Ganti placeholder di bawah dengan hash bcrypt asli
--    agar cocok dengan validasi bcrypt.compare() di AuthService.
-- ---------------------------------------------------------------------
INSERT INTO `user` (`id_user`, `username`, `nama`, `password`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'admin',    'Admin Perpustakaan', '<HASH_BCRYPT_ADMIN>',    '2026-12-04 17:45:00', '2026-12-04 17:45:00', NULL),
(2, 'petugas1', 'Rina Wijaya',        '<HASH_BCRYPT_PETUGAS1>', '2026-12-04 17:46:00', '2026-12-04 17:46:00', NULL);

-- ---------------------------------------------------------------------
-- 3. Anggota Perpustakaan / Mahasiswa (mahasiswa)
--    NIM 202501001 (Budi Santoso) mengikuti contoh DTO Pertemuan 10.
-- ---------------------------------------------------------------------
INSERT INTO `mahasiswa` (`nim`, `nama`, `alamat`, `kode_prodi`, `created_at`, `updated_at`, `deleted_at`) VALUES
('202501001', 'Budi Santoso',   'Jl. Pemuda No. 10, Solo',           'P001', '2026-12-05 09:00:00', '2026-12-05 09:00:00', NULL),
('202501002', 'Siti Rahmawati', 'Jl. Slamet Riyadi No. 45, Solo',    'P001', '2026-12-05 09:05:00', '2026-12-05 09:05:00', NULL),
('202502001', 'Andi Pratama',   'Jl. Adi Sucipto No. 12, Surakarta', 'P002', '2026-12-05 09:10:00', '2026-12-05 09:10:00', NULL),
('202503001', 'Dewi Lestari',   'Jl. Veteran No. 8, Sukoharjo',      'P003', '2026-12-05 09:15:00', '2026-12-05 09:15:00', NULL);

-- ---------------------------------------------------------------------
-- 4. Master Kategori Buku (kategori)
-- ---------------------------------------------------------------------
INSERT INTO `kategori` (`kode_kategori`, `nama_kategori`, `created_at`, `updated_at`, `deleted_at`) VALUES
('K001', 'Pemrograman',       '2026-12-05 08:00:00', '2026-12-05 08:00:00', NULL),
('K002', 'Basis Data',        '2026-12-05 08:01:00', '2026-12-05 08:01:00', NULL),
('K003', 'Jaringan Komputer', '2026-12-05 08:02:00', '2026-12-05 08:02:00', NULL);

-- ---------------------------------------------------------------------
-- 5. Katalog Koleksi Buku (buku)
--    Kolom stok menyatakan eksemplar yang tersedia saat ini.
--    BK-005 sengaja memiliki stok = 0 untuk skenario uji stok habis.
-- ---------------------------------------------------------------------
INSERT INTO `buku` (`kode_buku`, `judul`, `penulis`, `penerbit`, `tahun_terbit`, `stok`, `kode_kategori`, `created_at`, `updated_at`, `deleted_at`) VALUES
('BK-001', 'Clean Code',               'Robert C. Martin',     'Prentice Hall',   2008, 5, 'K001', '2026-12-06 10:00:00', '2026-12-06 10:00:00', NULL),
('BK-002', 'Design Patterns',          'Erich Gamma dkk.',     'Addison-Wesley',  1994, 3, 'K001', '2026-12-06 10:05:00', '2026-12-06 10:05:00', NULL),
('BK-003', 'Database System Concepts', 'Abraham Silberschatz', 'McGraw-Hill',     2019, 4, 'K002', '2026-12-06 10:10:00', '2026-12-06 10:10:00', NULL),
('BK-004', 'Computer Networking',      'James F. Kurose',      'Pearson',         2021, 2, 'K003', '2026-12-06 10:15:00', '2026-12-06 10:15:00', NULL),
('BK-005', 'Belajar NestJS Praktis',   'Tim Kampus',           'Informatika',     2025, 0, 'K001', '2026-12-06 10:20:00', '2026-12-06 10:20:00', NULL);

-- ---------------------------------------------------------------------
-- 6. Header Transaksi Peminjaman (peminjaman)
--    Asumsi tarif denda keterlambatan: Rp2.000 / hari.
--    - ID 1: status dipinjam  (2 judul buku, belum kembali)
--    - ID 2: status kembali   (kembali tepat waktu, denda = 0)
--    - ID 3: status terlambat (lewat 3 hari: 12 Des -> 15 Des, denda = 6000)
-- ---------------------------------------------------------------------
INSERT INTO `peminjaman` (`id_peminjaman`, `nim`, `id_user`, `tanggal_pinjam`, `tanggal_jatuh_tempo`, `tanggal_kembali`, `status`, `denda`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, '202501001', 1, '2026-12-18', '2026-12-25', NULL,         'dipinjam',  0,    '2026-12-18 10:00:00', '2026-12-18 10:00:00', NULL),
(2, '202501002', 2, '2026-12-01', '2026-12-08', '2026-12-07', 'kembali',   0,    '2026-12-01 11:00:00', '2026-12-07 14:00:00', NULL),
(3, '202502001', 1, '2026-12-05', '2026-12-12', '2026-12-15', 'terlambat', 6000, '2026-12-05 09:30:00', '2026-12-15 15:00:00', NULL);

-- ---------------------------------------------------------------------
-- 7. Rincian Buku per Transaksi (detail_peminjaman)
--    Transaksi ID 1 memuat 2 judul buku sekaligus (BK-001 dan BK-003).
-- ---------------------------------------------------------------------
INSERT INTO `detail_peminjaman` (`id_detail`, `id_peminjaman`, `kode_buku`, `jumlah`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 1, 'BK-001', 1, '2026-12-18 10:00:00', '2026-12-18 10:00:00', NULL),
(2, 1, 'BK-003', 1, '2026-12-18 10:00:00', '2026-12-18 10:00:00', NULL),
(3, 2, 'BK-002', 1, '2026-12-01 11:00:00', '2026-12-01 11:00:00', NULL),
(4, 3, 'BK-004', 1, '2026-12-05 09:30:00', '2026-12-05 09:30:00', NULL);
