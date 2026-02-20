
import { asyncHandler } from "@/utils/AsyncHandler";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { authOptions } from "../auth/[...nextauth]/options";
import { ApiError } from "@/utils/ApiError";
import prisma from "@/lib/prisma";
import { ApiResponse } from "@/utils/ApiResponce";

// GET /api/enrollments
// Returns all enrollments for the current student
// Auth: STUDENT
export const GET = asyncHandler(async (req: NextRequest) => {
  try {
    const session = await getServerSession(authOptions);
    const userId = session?.user._id;

    if (!userId) {
      throw new ApiError(400, "UserId not found!");
    }

    const enrollment = await prisma.enrollment.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: {
        course: {
          select: {
            id: true,
            title: true,
            description: true,
            thumbnail: true,
            amount: true,
            teacher: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
            sections: {
                select: {
                id: true,
                _count: { select: { Contents: true } },
              },
            },
            _count: {select: {sections:true}}
          },
        },
      },
    });

    return NextResponse.json(new ApiResponse(200,enrollment,"All enrollment data!"))
  } catch (error) {
    console.error("[GET /api/enrollments]",error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
});
