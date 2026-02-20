import { asyncHandler } from "@/utils/AsyncHandler";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import { NextRequest, NextResponse } from "next/server";
import { ApiError } from "@/utils/ApiError";
import { ApiResponse } from "@/utils/ApiResponce";
import prisma from "@/lib/prisma";

// POST /api/review
// Body: {courseId, rating, comment}
// Auth - student must be enrolled, one review per course
export const POST = asyncHandler(async (req: NextRequest) => {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      throw new ApiError(500, "Unauth");
    }
    const userId = session?.user?._id;
    if (!userId) {
      throw new ApiError(500, "userId is not found!");
    }
    const { courseId, rating, comment } = await req.json();
    if (!courseId || !rating) {
      return NextResponse.json(
        new ApiError(500, "courseId and rating are required!"),
      );
    }
    if (Number(rating) < 1 || Number(rating) > 5) {
      return NextResponse.json(
        new ApiError(500, "rating must be between 1 and 5"),
      );
    }

    // must be enrolled
    const enrollment = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });
    if (enrollment) {
      return NextResponse.json(
        new ApiError(500, "You must be enrolled to review!"),
      );
    }

    // Insert to the review model
    const review = await prisma.review.upsert({
      where: { userId_courseId: { userId, courseId } },
      update: { rating: Number(rating), comment: comment ?? null },
      create: { userId, courseId, rating, comment: comment ?? null },
    });
    return NextResponse.json(
      new ApiResponse(200, review, "Review Created Successfully!"),
    );
  } catch (error) {
    console.error("[POST /api/reviews]", error);
    return NextResponse.json(new ApiError(500, "Internal Server Error!"));
  }
});
