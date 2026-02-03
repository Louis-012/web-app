import { query } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const result = await query(`SELECT * FROM "Status" ORDER BY nama_status`);
    return NextResponse.json({ success: true, data: result.rows });
  } catch (error) {
    console.error("Error fetching statuses:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch statuses" },
      { status: 500 },
    );
  }
}
