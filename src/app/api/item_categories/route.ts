import { NextResponse } from "next/server";
import prisma from "../lib/prisma";

export async function GET() {
  try {
    const itemCategories = await prisma.itemCategory.findMany();
    return NextResponse.json(itemCategories);
  } catch (error) {
    return NextResponse.json(
      { error: "データの取得に失敗しました" },
      { status: 500 },
    );
  }
}
