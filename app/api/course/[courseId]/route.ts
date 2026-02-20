import { NextRequest, NextResponse } from "next/server";
import { asyncHandler } from "@/utils/AsyncHandler";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/options";
import { ApiResponse } from "@/utils/ApiResponce";
import prisma from "@/lib/prisma";
import { ApiError } from "@/utils/ApiError";

type Params = { params: { courseId: string } };

// GET /api/courses/[courseId]
// Public — preview content only for unauthenticated / non-enrolled users.
// Enrolled students get full content access.

export const GET = asyncHandler(
  async (req: NextRequest, { params }: Params) => {
    const session = await getServerSession(authOptions);
    const { courseId } = await params;
    // console.log("session: ", session);
    // console.log("courseId: ", courseId)
    if (!session) {
      return NextResponse.json(
        new ApiResponse(200, {}, "You must be logged in."),
      );
    }
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: {
        teacher: { select: { id: true, name: true, avatar: true } },
        sections: {
          orderBy: { order: "asc" },
          include: {
            Contents: {
              select: {
                id: true,
                title: true,
                description: true,
                type: true,
                duration: true,
                preview: true,
                // Only expose videoUrl / fileUrl for preview content here;
                // full URLs served via the learn route for enrolled users.
                videoUrl: false,
                fileUrl: false,
              },
            },
            quizzes: { select: { id: true, title: true, totalMarks: true } },
          },
        },
        reviews: {
          orderBy: { createdAt: "desc" },
          take: 5,
          select: {
            id: true,
            rating: true,
            comment: true,
            createdAt: true,
            user: { select: { id: true, name: true, avatar: true } },
          },
        },
        _count: { select: { enrollments: true, reviews: true } },
      },
    });

    if (!course) {
      return NextResponse.json(new ApiResponse(400, "Course not found"));
    }
    const userId = session?.user?._id as string | undefined;
    let isEnrolled = false;
    if (userId) {
      const enrollment = await prisma.enrollment.findUnique({
        where: { userId_courseId: { userId, courseId } },
      });
      isEnrolled = !!enrollment;
    }
    // Compute derived attributes
    const avgRating =
      course._count.reviews > 0
        ? parseFloat(
            (
              course.reviews.reduce((s, r) => s + r.rating, 0) /
              course.reviews.length
            ).toFixed(1),
          )
        : null;

    const totalDuration = await prisma.content.aggregate({
      where: { section: { courseId } },
      _sum: { duration: true },
    });

    const totalVideos = await prisma.content.count({
      where: { section: { courseId }, type: "VIDEO" },
    });

    return NextResponse.json({
      ...course,
      isEnrolled,
      avgRating,
      totalStudents: course._count.enrollments,
      totalVideos,
      totalDuration: totalDuration._sum.duration ?? 0, // seconds
    });
  },
);
