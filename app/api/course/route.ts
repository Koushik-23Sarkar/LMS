import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      title,
      description,
      thumbnail,
      teacherId,
      amount
    } = body;

    const course = await prisma.course.create({
      data: {
        title,
        description,
        thumbnail,
        teacherId,
        amount,
      },
    });

    return NextResponse.json(
      { success: true, data: course },
      { status: 201 }
    );
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { success: false, message: "Failed to create course" },
      { status: 500 }
    );
  }
}
