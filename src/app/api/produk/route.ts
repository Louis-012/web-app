import { query } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const filterStatus = searchParams.get("status");

    let sql = `
      SELECT 
        p.id_produk, 
        p.nama_produk, 
        p.harga, 
        p.kategori_id, 
        p.status_id,
        k.nama_kategori,
        s.nama_status
      FROM "Produk" p
      JOIN "Kategori" k ON p.kategori_id = k.id_kategori
      JOIN "Status" s ON p.status_id = s.id_status
    `;

    if (filterStatus && filterStatus.toLowerCase() === "bisa dijual") {
      sql += ` WHERE s.nama_status = 'Bisa dijual'`;
    }

    sql += ` ORDER BY p.id_produk DESC`;

    const result = await query(sql);
    return NextResponse.json({ success: true, data: result.rows });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch products" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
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
      `INSERT INTO "Produk" (nama_produk, harga, kategori_id, status_id) 
       VALUES ($1, $2, $3, $4) 
       RETURNING *`,
      [nama_produk.trim(), parseFloat(harga), kategori_id, status_id],
    );

    return NextResponse.json(
      { success: true, data: result.rows[0] },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create product" },
      { status: 500 },
    );
  }
}
