
import db from "@/lib/db";
import { NextResponse } from "next/server";

// เพิ่มข้อมูล Project
export async function POST(request) {
  try {
    const {
      prj_name_th,
      prj_name_en,
      prj_stt_id,
      prj_ppt_id,
      prj_lct_id
    } = await request.json();

    if (
      !prj_name_th ||
      !prj_name_en ||
      !prj_stt_id ||
      !prj_ppt_id ||
      !prj_lct_id
    ) {
      return NextResponse.json({
        message: "กรุณากรอกข้อมูลโครงงานให้ครบ"
      }, { status: 400 });
    }

    const [result] = await db.execute(
      `INSERT INTO project
      (prj_name_th, prj_name_en, prj_stt_id,
       prj_ppt_id, prj_lct_id)
      VALUES (?, ?, ?, ?, ?)`,
      [
        prj_name_th,
        prj_name_en,
        prj_stt_id,
        prj_ppt_id,
        prj_lct_id
      ]
    );

    return NextResponse.json({
      message: "เพิ่มข้อมูล Project สำเร็จ",
      prj_id: result.insertId,
      data: {
        prj_name_th,
        prj_name_en,
        prj_stt_id,
        prj_ppt_id,
        prj_lct_id
      }
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json({
      message: "เกิดข้อผิดพลาด",
      error: error.message
    }, { status: 500 });
  }
}

// แสดงข้อมูล Project
export async function GET() {
  try {
    const [rows] = await db.execute(`
      SELECT
        p.prj_id,
        p.prj_name_th,
        p.prj_name_en,
        pt.ptt_name,
        ps.pst_name,
        t.ttl_name,
        l.lct_fname,
        l.lct_lname
      FROM project p
      LEFT JOIN project_type pt
        ON p.prj_ppt_id = pt.ptt_id
      LEFT JOIN project_status ps
        ON p.prj_stt_id = ps.pst_id
      LEFT JOIN lecturer l
        ON p.prj_lct_id = l.lct_id
      LEFT JOIN title t
        ON l.lct_ttl_id = t.ttl_id
      ORDER BY p.prj_id DESC
    `);

    return NextResponse.json({
      message: "แสดงข้อมูล Project สำเร็จ",
      total: rows.length,
      data: rows
    }, { status: 200 });

  } catch (error) {
    return NextResponse.json({
      message: "เกิดข้อผิดพลาด",
      error: error.message
    }, { status: 500 });
  }
}
