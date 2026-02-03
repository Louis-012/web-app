-- Create tables
CREATE TABLE IF NOT EXISTS "Status" (
  id_status SERIAL PRIMARY KEY,
  nama_status VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS "Kategori" (
  id_kategori SERIAL PRIMARY KEY,
  nama_kategori VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS "Produk" (
  id_produk SERIAL PRIMARY KEY,
  nama_produk VARCHAR(150) NOT NULL,
  harga NUMERIC(12, 2) NOT NULL CHECK (harga >= 0),
  kategori_id INT NOT NULL REFERENCES "Kategori"(id_kategori) ON DELETE RESTRICT,
  status_id INT NOT NULL REFERENCES "Status"(id_status) ON DELETE RESTRICT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_produk_status ON "Produk"(status_id);
CREATE INDEX IF NOT EXISTS idx_produk_kategori ON "Produk"(kategori_id);
