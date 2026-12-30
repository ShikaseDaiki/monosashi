import { NextResponse } from "next/server";
import prisma from "../lib/prisma";
export async function GET() {
  try {
    const rooms = await prisma.room.findMany({ orderBy: { name: "asc" } });
    return NextResponse.json(rooms);
  } catch (error) {
    return NextResponse.json(
      { error: "データの取得に失敗しました" },
      { status: 500 },
    );
  }
}
