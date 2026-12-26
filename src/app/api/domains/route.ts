import { NextResponse } from "next/server";
import prisma from "../lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId") ?? "";
  try {
    const domains = await prisma.domain.findMany({
      include: {
        items: {
          where: {
            userId: userId,
            deletedAt: null,
          },
          include: {
            room: true,
            itemCategory: true,
          },
        },
        verticalAxisOption: true,
        horizontalAxisOption: true,
      },
    });
    return NextResponse.json(domains);
  } catch (error) {
    return NextResponse.json(
      { error: "データの取得に失敗しました" },
      { status: 500 },
    );
  }
}
