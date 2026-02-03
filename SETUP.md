# Setup Instructions - Aplikasi Manajemen Produk

## Prasyarat

- Node.js 18+ dan npm/yarn
- PostgreSQL 12+ terinstall dan running
- Akses terminal/command prompt

## Langkah Instalasi

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Database

#### A. Buat file .env.local

Copy file `.env.local.example` menjadi `.env.local` dan sesuaikan konfigurasi database:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` dengan kredensial PostgreSQL Anda:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=your_password
```

#### B. Buat Schema dan Seed Data

Buka PostgreSQL client (psql atau GUI seperti pgAdmin):

```bash
# Gunakan psql dari terminal
psql -U postgres -h localhost
```

Atau jika menggunakan file SQL:

```bash
# Windows
psql -U postgres -h localhost -f sql\schema.sql
psql -U postgres -h localhost -f sql\seed.sql

# Linux/Mac
psql -U postgres -h localhost -f sql/schema.sql
psql -U postgres -h localhost -f sql/seed.sql
```

Atau salin-tempel script SQL dari folder `sql/` ke GUI database Anda:

- Jalankan `sql/schema.sql` terlebih dahulu
- Kemudian jalankan `sql/seed.sql`

### 3. Jalankan Development Server

```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000`

### 4. Akses Aplikasi

Buka browser dan navigasi ke:

```
http://localhost:3000/produk
```

## Fitur Aplikasi

✅ **Tampilkan Data Produk**

- Lihat semua produk dalam tabel yang rapi
- Filter hanya produk dengan status "Bisa dijual"

✅ **Tambah Produk**

- Form dengan validasi:
  - Nama produk harus diisi
  - Harga harus berupa angka positif
- Pilih kategori dan status dari dropdown

✅ **Edit Produk**

- Klik tombol "Edit" pada baris produk
- Ubah data dan simpan
- Validasi sama seperti fitur tambah

✅ **Hapus Produk**

- Klik tombol "Hapus"
- Konfirmasi dengan dialog "Apakah Anda yakin?"
- Produk akan dihapus dari database

✅ **Filter dan Display**

- Button "Semua Produk" - tampilkan semua produk
- Button "Bisa Dijual" - tampilkan hanya produk dengan status "Bisa dijual"

## Database Schema

### Tabel Status

| id_status | nama_status |
| --------- | ----------- |
| 1         | Bisa dijual |
| 2         | Habis       |
| 3         | Pending     |

### Tabel Kategori

| id_kategori | nama_kategori   |
| ----------- | --------------- |
| 1           | Elektronik      |
| 2           | Fashion         |
| 3           | Makanan         |
| 4           | Buku            |
| 5           | Peralatan Rumah |

### Tabel Produk

| id_produk | nama_produk | harga | kategori_id | status_id | created_at | updated_at |

## Troubleshooting

### Error: "connect ECONNREFUSED"

- Pastikan PostgreSQL service berjalan
- Cek konfigurasi DB di `.env.local`
- Test koneksi: `psql -U postgres -h localhost -c "SELECT 1"`

### Error: "relation does not exist"

- Jalankan ulang `sql/schema.sql` dan `sql/seed.sql`
- Pastikan database name di `.env.local` sesuai dengan database yang dibuat

### Port 3000 sudah digunakan

```bash
npm run dev -- -p 3001
```

Atau ubah port di konfigurasi Next.js

## API Endpoints

```
GET    /api/produk              - Ambil semua produk
GET    /api/produk?status=bisa%20dijual  - Filter produk "Bisa dijual"
POST   /api/produk              - Tambah produk baru
PUT    /api/produk/[id]         - Update produk
DELETE /api/produk/[id]         - Hapus produk

GET    /api/kategori            - Ambil semua kategori
GET    /api/status              - Ambil semua status
```

## Stack Teknologi

- **Frontend**: Next.js 16, React 19, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL
- **ORM/Client**: node-postgres (pg)

---

Semoga sukses! 🎉
