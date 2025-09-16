import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      title,
      description,
      date,
      time,
      location,
      category,
      maxParticipants,
      price,
      contactEmail,
      contactPhone,
    } = body;

    // 필수 필드 검증
    if (
      !title ||
      !description ||
      !date ||
      !time ||
      !location ||
      !category ||
      !contactEmail
    ) {
      return NextResponse.json(
        { error: "必須フィールドが不足しています" },
        { status: 400 }
      );
    }

    // 이벤트 생성
    const event = await prisma.event.create({
      data: {
        title,
        description,
        date: new Date(date),
        time,
        location,
        category,
        maxParticipants: maxParticipants ? parseInt(maxParticipants) : null,
        price: price ? parseInt(price) : 0,
        contactEmail,
        contactPhone: contactPhone || null,
      },
    });

    return NextResponse.json(
      {
        message: "イベントが正常に作成されました",
        event,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("イベント作成エラー:", error);
    return NextResponse.json(
      { error: "イベントの作成に失敗しました" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const events = await prisma.event.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({ events });
  } catch (error) {
    console.error("イベント取得エラー:", error);
    return NextResponse.json(
      { error: "イベントの取得に失敗しました" },
      { status: 500 }
    );
  }
}
