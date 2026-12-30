
import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { tls_name } = await request.json();

    if (!tls_name) {
      return NextResponse.json(
        { message: "กรุณาระบุชื่อเครื่องมือ" },
        { status: 400 }
      );
    }

    const [result] = await db.execute(
      "INSERT INTO tools (tls_name) VALUES (?)",
      [tls_name]
    );

    return NextResponse.json({
      message: "เพิ่มข้อมูล Tools สำเร็จ",
      tls_id: result.insertId,
      tls_name
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json({
      message: "เกิดข้อผิดพลาด",
      error: error.message
    }, { status: 500 });
  }
}
