import { query } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { nama_produk, harga, kategori_id, status_id } = await request.json();

    // validation
    if (!nama_produk || !nama_produk.trim()) {
      return NextResponse.json(
        { success: false, error: "Nama produk harus diisi" },
        { status: 400 },
      );
    }

    if (isNaN(harga) || harga < 0) {
      return NextResponse.json(
        { success: false, error: "Harga harus berupa angka positif" },
        { status: 400 },
      );
    }

    if (!kategori_id || !status_id) {
      return NextResponse.json(
        { success: false, error: "Kategori dan Status harus dipilih" },
        { status: 400 },
      );
    }

    const result = await query(
      `UPDATE "Produk" 
       SET nama_produk = $1, harga = $2, kategori_id = $3, status_id = $4, updated_at = CURRENT_TIMESTAMP
       WHERE id_produk = $5
       RETURNING *`,
      [nama_produk.trim(), parseFloat(harga), kategori_id, status_id, id],
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Produk tidak ditemukan" },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update product" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const result = await query(
      `DELETE FROM "Produk" WHERE id_produk = $1 RETURNING id_produk`,
      [id],
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Produk tidak ditemukan" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Produk berhasil dihapus",
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete product" },
      { status: 500 },
    );
  }
}
