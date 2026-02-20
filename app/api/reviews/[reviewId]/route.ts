import prisma from "@/lib/prisma";
import { ApiError } from "@/utils/ApiError";
import { ApiResponse } from "@/utils/ApiResponce";
import { asyncHandler } from "@/utils/AsyncHandler";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { authOptions } from "../../auth/[...nextauth]/options";
type Params = { params: { reviewId: string } };

// PUT /api/reviews/[reviewId]
// Body: { rating?, comment? }
// Auth: STUDENT (own review only)
export const PUT = asyncHandler(
  async (req: NextRequest, { params }: Params) => {
    try {
      const { reviewId } = await params;
      if (reviewId == "") {
        throw new ApiError(400, "reviewId is missing!");
      }
      const session = await getServerSession(authOptions);
      if (!session) {
        throw new ApiError(500, "session is missing!");
      }
      const userId = session?.user?._id as string;
      const { rating, comment } = await req.json();

      if (rating != null && (Number(rating) < 1 || Number(rating) > 5)) {
        return NextResponse.json(
          new ApiError(500, "rating must be between 1 and 5"),
        );
      }
      const review = await prisma.review.findUnique({
        where: { id: reviewId },
      });
      if (!review) {
        return NextResponse.json(new ApiError(500, "review not found!"));
      }

      if (review.userId !== userId) {
        return NextResponse.json(new ApiError(403, "review not found!"));
      }

      const updated = await prisma.review.update({
        where: { id: reviewId },
        data: {
          ...(rating != null ? { rating } : {}),
          ...(comment != null ? { comment } : {}),
        },
      });
      return NextResponse.json(new ApiResponse(200, updated, ""));
    } catch (error) {
      console.error("[PUT /api/reviews/[reviewId]]", error);
      return NextResponse.json(new ApiError(500, "Internal Server Error!"));
    }
  },
);

// DELETE /api/reviews/[reviewId]
// Auth: STUDENT (own review only) or ADMIN
export const DELETE = asyncHandler(
  async (req: NextRequest, { params }: Params) => {
    try {
      const session = await getServerSession(authOptions);
      if (!session) {
        throw new ApiError(500, "session is missing!");
      }
      const userId = session?.user?._id as string;
      const { reviewId } = await params;
      const review = await prisma.review.findUnique({
        where: { id: reviewId },
      });
      if (!review)
        return NextResponse.json(
          { error: "Review not found" },
          { status: 404 },
        );
      if (review.userId !== userId) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
      await prisma.review.delete({ where: { id: reviewId } });
      return NextResponse.json({ message: "Review deleted" });
    } catch (error) {
      console.error("[DELETE /api/reviews/[reviewId]]", error);
      return NextResponse.json(
        new ApiError(500,"Internal server error")
      );
    }
  },
);
