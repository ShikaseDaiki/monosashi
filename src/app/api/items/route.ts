import { NextResponse } from "next/server";
import prisma from "../lib/prisma";

export async function POST(request: Request, response: Response) {
  try {
    const { name, userId, domainId, itemCategoryId } = await request.json();
    const item = await prisma.item.create({
      data: {
        name: name as string,
        userId: userId as string,
        domainId: domainId as string,
        itemCategoryId: itemCategoryId as string,
      },
    });
    return NextResponse.json(item);
  } catch (error) {
    return NextResponse.json(
      { error: "データの取得に失敗しました" },
      { status: 500 },
    );
  }
}
