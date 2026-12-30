
import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { lct_fname, lct_lname, lct_ttl_id } =
      await request.json();

    if (!lct_fname || !lct_lname) {
      return NextResponse.json({
        message: "กรุณากรอกชื่อและนามสกุลอาจารย์"
      }, { status: 400 });
    }

    const [result] = await db.execute(
      `INSERT INTO lecturer
      (lct_fname, lct_lname, lct_ttl_id)
      VALUES (?, ?, ?)`,
      [lct_fname, lct_lname, lct_ttl_id || null]
    );

    return NextResponse.json({
      message: "เพิ่มข้อมูล Lecturer สำเร็จ",
      lct_id: result.insertId,
      data: {
        lct_fname,
        lct_lname,
        lct_ttl_id
      }
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json({
      message: "เกิดข้อผิดพลาด",
      error: error.message
    }, { status: 500 });
  }
}
