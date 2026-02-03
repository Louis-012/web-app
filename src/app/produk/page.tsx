"use client";

import { useEffect, useState } from "react";

interface Product {
  id_produk: number;
  nama_produk: string;
  harga: number;
  kategori_id: number;
  status_id: number;
  nama_kategori: string;
  nama_status: string;
}

interface Kategori {
  id_kategori: number;
  nama_kategori: string;
}

interface Status {
  id_status: number;
  nama_status: string;
}

interface FormData {
  nama_produk: string;
  harga: string;
  kategori_id: string;
  status_id: string;
}

// mock data
const MOCK_CATEGORIES = [
  { id_kategori: 1, nama_kategori: "Elektronik" },
  { id_kategori: 2, nama_kategori: "Fashion" },
  { id_kategori: 3, nama_kategori: "Makanan" },
  { id_kategori: 4, nama_kategori: "Buku" },
  { id_kategori: 5, nama_kategori: "Peralatan Rumah" },
];

const MOCK_STATUSES = [
  { id_status: 1, nama_status: "Bisa dijual" },
  { id_status: 2, nama_status: "Habis" },
  { id_status: 3, nama_status: "Pending" },
];

const INITIAL_MOCK_PRODUCTS: Product[] = [
  {
    id_produk: 1,
    nama_produk: "Laptop Dell XPS 13",
    harga: 15000000,
    kategori_id: 1,
    status_id: 1,
    nama_kategori: "Elektronik",
    nama_status: "Bisa dijual",
  },
  {
    id_produk: 2,
    nama_produk: "T-Shirt Pria Cotton",
    harga: 150000,
    kategori_id: 2,
    status_id: 1,
    nama_kategori: "Fashion",
    nama_status: "Bisa dijual",
  },
  {
    id_produk: 3,
    nama_produk: "Kopi Premium Arabika 500g",
    harga: 85000,
    kategori_id: 3,
    status_id: 1,
    nama_kategori: "Makanan",
    nama_status: "Bisa dijual",
  },
  {
    id_produk: 4,
    nama_produk: "Clean Code - Robert Martin",
    harga: 320000,
    kategori_id: 4,
    status_id: 1,
    nama_kategori: "Buku",
    nama_status: "Bisa dijual",
  },
  {
    id_produk: 5,
    nama_produk: "Panci Set Stainless Steel",
    harga: 450000,
    kategori_id: 5,
    status_id: 1,
    nama_kategori: "Peralatan Rumah",
    nama_status: "Bisa dijual",
  },
  {
    id_produk: 6,
    nama_produk: "iPhone 15 Pro",
    harga: 18000000,
    kategori_id: 1,
    status_id: 1,
    nama_kategori: "Elektronik",
    nama_status: "Bisa dijual",
  },
  {
    id_produk: 7,
    nama_produk: "Jeans Premium Levi's",
    harga: 580000,
    kategori_id: 2,
    status_id: 2,
    nama_kategori: "Fashion",
    nama_status: "Habis",
  },
  {
    id_produk: 8,
    nama_produk: "Cokelat Belgia Premium",
    harga: 75000,
    kategori_id: 3,
    status_id: 1,
    nama_kategori: "Makanan",
    nama_status: "Bisa dijual",
  },
  {
    id_produk: 9,
    nama_produk: "Buku Programming Go",
    harga: 280000,
    kategori_id: 4,
    status_id: 1,
    nama_kategori: "Buku",
    nama_status: "Bisa dijual",
  },
  {
    id_produk: 10,
    nama_produk: "Blender Philips",
    harga: 1200000,
    kategori_id: 5,
    status_id: 3,
    nama_kategori: "Peralatan Rumah",
    nama_status: "Pending",
  },
];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(INITIAL_MOCK_PRODUCTS);
  const [kategoriList, setKategoriList] = useState<Kategori[]>(MOCK_CATEGORIES);
  const [statusList, setStatusList] = useState<Status[]>(MOCK_STATUSES);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<"all" | "bisa dijual">("all");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [nextId, setNextId] = useState(11);
  const [formData, setFormData] = useState<FormData>({
    nama_produk: "",
    harga: "",
    kategori_id: "",
    status_id: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // fetch products
  function fetchProducts(filterStatus?: string) {
    setLoading(true);
    try {
      let filtered = INITIAL_MOCK_PRODUCTS;
      if (filterStatus === "bisa dijual") {
        filtered = INITIAL_MOCK_PRODUCTS.filter(
          (p) => p.nama_status === "Bisa dijual",
        );
      }
      // simulate async
      setTimeout(() => {
        setProducts(filtered);
        setLoading(false);
      }, 300);
    } catch (error) {
      console.error("Error fetching products:", error);
      showMessage("error", "Gagal mengambil data produk");
      setLoading(false);
    }
  }

  // fetch metadata
  async function fetchMetadata() {
    try {
      const [kategorRes, statusRes] = await Promise.all([
        fetch("/api/kategori"),
        fetch("/api/status"),
      ]);
      const kategorJson = await kategorRes.json();
      const statusJson = await statusRes.json();
      if (kategorJson.success) setKategoriList(kategorJson.data);
      if (statusJson.success) setStatusList(statusJson.data);
    } catch (error) {
      console.error("Error fetching metadata:", error);
    }
  }

  useEffect(() => {
    // fetchMetadata();
    // fetchProducts();
    // data dari mock, tidak perlu fetch
    const filtered =
      filter === "bisa dijual"
        ? INITIAL_MOCK_PRODUCTS.filter((p) => p.nama_status === "Bisa dijual")
        : INITIAL_MOCK_PRODUCTS;
    setProducts(filtered);
  }, [filter]);

  function showMessage(type: "success" | "error", text: string) {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  }

  function validateForm(): boolean {
    const newErrors: Record<string, string> = {};

    if (!formData.nama_produk.trim()) {
      newErrors.nama_produk = "Nama produk harus diisi";
    }

    const hargaNum = parseFloat(formData.harga);
    if (isNaN(hargaNum) || hargaNum < 0) {
      newErrors.harga = "Harga harus berupa angka positif";
    }

    if (!formData.kategori_id) {
      newErrors.kategori_id = "Kategori harus dipilih";
    }

    if (!formData.status_id) {
      newErrors.status_id = "Status harus dipilih";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const newProduct: Product = {
        id_produk: editingId || nextId,
        nama_produk: formData.nama_produk,
        harga: parseFloat(formData.harga),
        kategori_id: parseInt(formData.kategori_id),
        status_id: parseInt(formData.status_id),
        nama_kategori:
          MOCK_CATEGORIES.find(
            (k) => k.id_kategori === parseInt(formData.kategori_id),
          )?.nama_kategori || "",
        nama_status:
          MOCK_STATUSES.find(
            (s) => s.id_status === parseInt(formData.status_id),
          )?.nama_status || "",
      };

      if (editingId) {
        // edit
        setProducts(
          products.map((p) => (p.id_produk === editingId ? newProduct : p)),
        );
        showMessage("success", "Produk berhasil diperbarui");
      } else {
        // add
        setProducts([newProduct, ...products]);
        setNextId(nextId + 1);
        showMessage("success", "Produk berhasil ditambahkan");
      }

      resetForm();
      setShowForm(false);
    } catch (error) {
      console.error("Error saving product:", error);
      showMessage("error", "Terjadi kesalahan saat menyimpan");
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setFormData({
      nama_produk: "",
      harga: "",
      kategori_id: "",
      status_id: "",
    });
    setErrors({});
    setEditingId(null);
  }

  function startEdit(product: Product) {
    setEditingId(product.id_produk);
    setFormData({
      nama_produk: product.nama_produk,
      harga: product.harga.toString(),
      kategori_id: product.kategori_id.toString(),
      status_id: product.status_id.toString(),
    });
    setShowForm(true);
  }

  function handleCancel() {
    resetForm();
    setShowForm(false);
  }

  async function handleDelete(id: number) {
    if (!confirm("Apakah Anda yakin ingin menghapus produk ini?")) {
      return;
    }

    setLoading(true);
    try {
      // remove
      setProducts(products.filter((p) => p.id_produk !== id));
      showMessage("success", "Produk berhasil dihapus");
    } catch (error) {
      console.error("Error deleting product:", error);
      showMessage("error", "Terjadi kesalahan saat menghapus");
    } finally {
      setLoading(false);
    }
  }

  async function handleFilterChange(newFilter: "all" | "bisa dijual") {
    setFilter(newFilter);
  }

  return (
    <div className="min-h-screen bg-gray-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            Manajemen Produk
          </h1>
          <p className="text-gray-300">Kelola data produk Anda dengan mudah</p>
        </div>

        {/* alert */}
        {message && (
          <div
            className={`mb-4 p-4 rounded-lg ${
              message.type === "success"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {message.text}
          </div>
        )}

        {/* controls */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => handleFilterChange("all")}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-800 text-gray-300 border border-gray-700 hover:bg-gray-700"
              }`}
            >
              Semua Produk
            </button>
            <button
              onClick={() => handleFilterChange("bisa dijual")}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === "bisa dijual"
                  ? "bg-green-600 text-white"
                  : "bg-gray-800 text-gray-300 border border-gray-700 hover:bg-gray-700"
              }`}
            >
              Bisa Dijual
            </button>
          </div>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
            >
              + Tambah Produk
            </button>
          )}
        </div>

        {/* form */}
        {showForm && (
          <div className="mb-8 bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-white">
              {editingId ? "Edit Produk" : "Tambah Produk Baru"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* nama */}
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Nama Produk *
                  </label>
                  <input
                    type="text"
                    value={formData.nama_produk}
                    onChange={(e) =>
                      setFormData({ ...formData, nama_produk: e.target.value })
                    }
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-700 text-white placeholder-gray-400 ${
                      errors.nama_produk ? "border-red-500" : "border-gray-600"
                    }`}
                    placeholder="Masukkan nama produk"
                  />
                  {errors.nama_produk && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.nama_produk}
                    </p>
                  )}
                </div>

                {/* harga */}
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Harga (Rp) *
                  </label>
                  <input
                    type="number"
                    value={formData.harga}
                    onChange={(e) =>
                      setFormData({ ...formData, harga: e.target.value })
                    }
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-700 text-white placeholder-gray-400 ${
                      errors.harga ? "border-red-500" : "border-gray-600"
                    }`}
                    placeholder="0"
                    step="0.01"
                    min="0"
                  />
                  {errors.harga && (
                    <p className="text-red-500 text-sm mt-1">{errors.harga}</p>
                  )}
                </div>

                {/* kategori */}
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Kategori *
                  </label>
                  <select
                    value={formData.kategori_id}
                    onChange={(e) =>
                      setFormData({ ...formData, kategori_id: e.target.value })
                    }
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-700 text-white ${
                      errors.kategori_id ? "border-red-500" : "border-gray-600"
                    }`}
                  >
                    <option value="" className="bg-gray-700 text-white">
                      -- Pilih Kategori --
                    </option>
                    {kategoriList.map((k) => (
                      <option
                        key={k.id_kategori}
                        value={k.id_kategori}
                        className="bg-gray-700 text-white"
                      >
                        {k.nama_kategori}
                      </option>
                    ))}
                  </select>
                  {errors.kategori_id && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.kategori_id}
                    </p>
                  )}
                </div>

                {/* status */}
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Status *
                  </label>
                  <select
                    value={formData.status_id}
                    onChange={(e) =>
                      setFormData({ ...formData, status_id: e.target.value })
                    }
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-700 text-white ${
                      errors.status_id ? "border-red-500" : "border-gray-600"
                    }`}
                  >
                    <option value="" className="bg-gray-700 text-white">
                      -- Pilih Status --
                    </option>
                    {statusList.map((s) => (
                      <option
                        key={s.id_status}
                        value={s.id_status}
                        className="bg-gray-700 text-white"
                      >
                        {s.nama_status}
                      </option>
                    ))}
                  </select>
                  {errors.status_id && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.status_id}
                    </p>
                  )}
                </div>
              </div>

              {/* buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition disabled:opacity-50"
                >
                  {loading ? "Menyimpan..." : "Simpan"}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-6 py-2 bg-gray-700 text-gray-200 rounded-lg font-medium hover:bg-gray-600 transition"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        )}

        {/* table */}
        <div className="bg-gray-800 rounded-lg shadow-md overflow-hidden">
          {loading && !showForm ? (
            <div className="p-8 text-center text-gray-400">Memuat data...</div>
          ) : products.length === 0 ? (
            <div className="p-8 text-center text-gray-400">
              Tidak ada produk ditemukan
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-700 border-b border-gray-600">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-200">
                      ID
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-200">
                      Nama Produk
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-200">
                      Harga
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-200">
                      Kategori
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-200">
                      Status
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr
                      key={product.id_produk}
                      className="border-b border-gray-700 hover:bg-gray-700 transition"
                    >
                      <td className="px-6 py-3 text-sm text-gray-300">
                        {product.id_produk}
                      </td>
                      <td className="px-6 py-3 text-sm text-gray-300">
                        {product.nama_produk}
                      </td>
                      <td className="px-6 py-3 text-sm text-gray-300 font-medium">
                        Rp{product.harga.toLocaleString("id-ID")}
                      </td>
                      <td className="px-6 py-3 text-sm text-gray-300">
                        {product.nama_kategori}
                      </td>
                      <td className="px-6 py-3 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            product.nama_status === "Bisa dijual"
                              ? "bg-green-900 text-green-200"
                              : product.nama_status === "Habis"
                                ? "bg-red-900 text-red-200"
                                : "bg-yellow-900 text-yellow-200"
                          }`}
                        >
                          {product.nama_status}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-center">
                        <div className="flex gap-2 justify-center flex-wrap">
                          <button
                            onClick={() => startEdit(product)}
                            className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(product.id_produk)}
                            className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600 transition"
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* footer */}
        <div className="mt-8 text-center text-sm text-gray-400">
          Total Produk:{" "}
          <span className="font-semibold text-gray-200">{products.length}</span>
        </div>
      </div>
    </div>
  );
}
