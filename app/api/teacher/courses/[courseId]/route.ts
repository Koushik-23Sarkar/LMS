import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import { requireRole } from "@/lib/auth";
import { asyncHandler } from "@/utils/AsyncHandler";
import prisma from "@/lib/prisma";

type Params = { params: { courseId: string } };

async function ownershipCheck(courseId: string, teacherId: string) {
  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course) return { course: null, error: NextResponse.json({ error: "Course not found" }, { status: 404 }) };
  if (course.teacherId !== teacherId) return { course: null, error: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  return { course, error: null };
}

// GET /api/teacher/courses/[courseId]
// Full course detail including sections and contents for the editor.
// Auth: TEACHER (owner only)
export const GET = asyncHandler(async (_req: NextRequest, { params }: Params)=> {
  try {
    // TODO: Teacher auth and get Teacher Id

    const teacherId = "1234"
    const { courseId } = params;

    const { error, course } = await ownershipCheck(courseId, teacherId);
    if (error) return error;

    const full = await prisma.course.findUnique({
      where: { id: courseId },
      include: {
        sections: {
          orderBy: { order: "asc" },
          include: {
            Contents: { orderBy: { id: "asc" } },
            quizzes:  { include: { questions: { include: { options: true } } } },
          },
        },
        _count: { select: { enrollments: true, reviews: true } },
        reviews: { select: { rating: true } },
      },
    });

    const avgRating =
      full!.reviews.length > 0
        ? parseFloat(
            (full!.reviews.reduce((s, r) => s + r.rating, 0) / full!.reviews.length).toFixed(1)
          )
        : null;

    return NextResponse.json({ data: { ...full, avgRating } });
  } catch (err) {
    console.error("[GET /api/teacher/courses/[courseId]]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
});

// PUT /api/teacher/courses/[courseId]
// Body: { title?, description?, thumbnail?, amount? }
// Auth: TEACHER (owner only)
export const PUT = asyncHandler(async (req: NextRequest, { params }: Params)=> {
  try {
    // TODO: Teacher auth and get Teacher Id

    const teacherId = "1234"
    const { courseId } = params;

    const { error } = await ownershipCheck(courseId, teacherId);
    if (error) return error;

    const body = await req.json();
    const { title, description, thumbnail, amount } = body;

    const updated = await prisma.course.update({
      where: { id: courseId },
      data: {
        ...(title       ? { title }       : {}),
        ...(description ? { description } : {}),
        ...(thumbnail   ? { thumbnail }   : {}),
        ...(amount != null ? { amount: parseFloat(amount) } : {}),
      },
    });

    return NextResponse.json({ data: updated });
  } catch (err) {
    console.error("[PUT /api/teacher/courses/[courseId]]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
})

// DELETE /api/teacher/courses/[courseId]
// Auth: TEACHER (owner only)
export const DELETE = asyncHandler(async (_req: NextRequest, { params }: Params)=> {
  try {
    // TODO: Teacher auth and get Teacher Id

    const teacherId = "1234"
    const { courseId } = params;

    const { error } = await ownershipCheck(courseId, teacherId);
    if (error) return error;

    // Cascade delete in order to respect FK constraints:
    // WatchSessions → Notes → Reviews → Enrollments → Payments → Contents → Sections → Course
    await prisma.$transaction([
      prisma.watchSession.deleteMany({ where: { courseId } }),
      prisma.note.deleteMany({ where: { courseId } }),
      prisma.review.deleteMany({ where: { courseId } }),
      prisma.attempt.deleteMany({ where: { quiz: { section: { courseId } } } }),
      prisma.option.deleteMany({ where: { question: { courseId } } }),
      prisma.question.deleteMany({ where: { courseId } }),
      prisma.quiz.deleteMany({ where: { section: { courseId } } }),
      prisma.content.deleteMany({ where: { section: { courseId } } }),
      prisma.section.deleteMany({ where: { courseId } }),
      prisma.enrollment.deleteMany({ where: { courseId } }),
      prisma.payment.deleteMany({ where: { courseId } }),
      prisma.course.delete({ where: { id: courseId } }),
    ]);

    return NextResponse.json({ message: "Course deleted" });
  } catch (err) {
    console.error("[DELETE /api/teacher/courses/[courseId]]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
});
