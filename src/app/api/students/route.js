
import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const {
      std_id,
      std_sid,
      std_fname,
      std_lname,
      std_ttl_id,
      std_prg_id
    } = await request.json();

    if (!std_id || !std_sid || !std_fname || !std_lname) {
      return NextResponse.json({
        message: "กรุณากรอกข้อมูลนักศึกษาให้ครบ"
      }, { status: 400 });
    }

    await db.execute(
      `INSERT INTO student
      (std_id, std_sid, std_fname, std_lname,
       std_ttl_id, std_prg_id)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        std_id, std_sid, std_fname, std_lname,
        std_ttl_id || null, std_prg_id || null
      ]
    );

    return NextResponse.json({
      message: "เพิ่มข้อมูล Student สำเร็จ",
      data: {
        std_id, std_sid, std_fname, std_lname,
        std_ttl_id, std_prg_id
      }
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json({
      message: "เกิดข้อผิดพลาด",
      error: error.message
    }, { status: 500 });
  }
}
