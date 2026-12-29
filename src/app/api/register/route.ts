import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "../lib/prisma";

const PASSWORD_MIN_LENGTH = 8;

export async function POST(request: Request) {
  const { name, email, password } = await request.json();

  if (typeof email !== "string" || typeof password !== "string" || !email) {
    return NextResponse.json(
      { error: "メールアドレスとパスワードを入力してください" },
      { status: 400 },
    );
  }
  if (password.length < PASSWORD_MIN_LENGTH) {
    return NextResponse.json(
      { error: `パスワードは${PASSWORD_MIN_LENGTH}文字以上にしてください` },
      { status: 400 },
    );
  }

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      return NextResponse.json(
        { error: "このメールアドレスは既に登録されています" },
        { status: 409 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name: typeof name === "string" && name ? name : null,
        email,
        password: hashedPassword,
      },
    });
    return NextResponse.json(
      { id: user.id, name: user.name, email: user.email },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "会員登録に失敗しました" },
      { status: 500 },
    );
  }
}
