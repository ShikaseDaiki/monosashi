import { NextResponse } from "next/server";
import prisma from "../../lib/prisma";
import { notFound } from "next/navigation";

export async function GET(request: Request, { params }: ItemPageParams) {
  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId") ?? "";
  try {
    const item = await prisma.item.findFirst({
      where: {
        id: id,
        userId: userId,
      },
      include: {
        itemCategory: true,
        domain: true,
      },
    });
    if (!item) {
      notFound();
    }
    return NextResponse.json(item);
  } catch (error) {
    return NextResponse.json(
      { error: "データの取得に失敗しました。" },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request, { params }: ItemPageParams) {
  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId") ?? "";
  const { name, itemCategoryId, roomId, domainId } = await request.json();

  if (
    name !== undefined &&
    (typeof name !== "string" || name.trim() === "" || name.length > 20)
  ) {
    return NextResponse.json(
      { error: "アイテム名は20文字以内で入力してください。" },
      { status: 400 },
    );
  }

  try {
    const item = await prisma.item.update({
      where: { id: id, userId: userId },
      data: {
        name,
        itemCategoryId,
        roomId,
        domainId,
      },
      include: {
        itemCategory: true,
        room: true,
      },
    });
    return NextResponse.json(item);
  } catch (error) {
    return NextResponse.json(
      { error: "データの更新に失敗しました。" },
      { status: 500 },
    );
  }
}
