-- Insert Status data
INSERT INTO "Status" (nama_status) VALUES
('Bisa dijual'),
('Habis'),
('Pending')
ON CONFLICT (nama_status) DO NOTHING;

-- Insert Kategori data
INSERT INTO "Kategori" (nama_kategori) VALUES
('Elektronik'),
('Fashion'),
('Makanan'),
('Buku'),
('Peralatan Rumah')
ON CONFLICT (nama_kategori) DO NOTHING;

-- Insert Produk data
INSERT INTO "Produk" (nama_produk, harga, kategori_id, status_id) VALUES
('Laptop Dell XPS 13', 15000000, 1, 1),
('T-Shirt Pria Cotton', 150000, 2, 1),
('Kopi Premium Arabika 500g', 85000, 3, 1),
('Clean Code - Robert Martin', 320000, 4, 1),
('Panci Set Stainless Steel', 450000, 5, 1),
('iPhone 15 Pro', 18000000, 1, 1),
('Jeans Premium Levi''s', 580000, 2, 2),
('Cokelat Belgia Premium', 75000, 3, 1),
('Buku Programming Go', 280000, 4, 1),
('Blender Philips', 1200000, 5, 3)
ON CONFLICT DO NOTHING;
