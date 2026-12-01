import { NextResponse } from "next/server"
import prisma from "../lib/prisma"

export async function GET(
    request: Request,
) {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') ?? '';
    console.log(userId)
    try {
        const items = await prisma.item.findMany({
            where: {
                userId: userId,
            },
            include: {
                domain: true,
            }
        })
        return NextResponse.json(items)
    } catch (error) {
        return NextResponse.json({ error: "データの取得に失敗しました" }, { status: 500 })
    }
}