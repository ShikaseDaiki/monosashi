import { NextResponse } from "next/server";
import prisma from "../lib/prisma";

export async function POST(request: Request) {
  try {
    const { name, userId, domainId, itemCategoryId, roomId } =
      await request.json();
    const item = await prisma.item.create({
      data: {
        name: name as string,
        userId: userId as string,
        domainId: domainId as string,
        itemCategoryId: itemCategoryId as string,
        roomId: roomId as string | null,
      },
    });
    return NextResponse.json(item);
  } catch (error) {
    return NextResponse.json(
      { error: "データの登録に失敗しました" },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request) {
  const userId = new URL(request.url).searchParams.get("userId");
  if (!userId) {
    return NextResponse.json(
      { error: "ユーザーIDが必要です" },
      { status: 400 },
    );
  }
  const { itemIds } = await request.json();
  if (!Array.isArray(itemIds) || itemIds.length === 0) {
    return NextResponse.json(
      { error: "削除するアイテムが指定されていません" },
      { status: 400 },
    );
  }
  try {
    const result = await prisma.item.updateMany({
      where: {
        id: { in: itemIds },
        userId,
        deletedAt: null,
        domain: {
          verticalAxisOption: {
            isPositive: false,
          },
          horizontalAxisOption: {
            isPositive: false,
          },
        },
      },
      data: {
        deletedAt: new Date(),
      },
    });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "データの更新に失敗しました" },
      { status: 500 },
    );
  }
}
