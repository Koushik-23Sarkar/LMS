import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";


// GET /api/courses
// Query params: ?search=&minPrice=&maxPrice=&page=1&limit=12
// Public — no auth required
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search   = searchParams.get("search") ?? "";
    const minPrice = parseFloat(searchParams.get("minPrice") ?? "0");
    const maxPrice = parseFloat(searchParams.get("maxPrice") ?? "999999");
    const page     = parseInt(searchParams.get("page") ?? "1");
    const limit    = parseInt(searchParams.get("limit") ?? "12");
    const skip     = (page - 1) * limit;

    const where = {
      ...(search && {
        OR: [
          { title:       { contains: search, mode: "insensitive" as const } },
          { description: { contains: search, mode: "insensitive" as const } },
        ],
      }),
      amount: { gte: minPrice, lte: maxPrice },
    };

    const [courses, total] = await Promise.all([
      prisma.course.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
        select: {
          id: true, title: true, description: true,
          thumbnail: true, amount: true, createdAt: true,
          teacher: { select: { id: true, name: true, avatar: true } },
          _count: {
            select: {
              enrollments: true,
              reviews: true,
              sections: true,
            },
          },
          reviews: { select: { rating: true } },
        },
      }),
      prisma.course.count({ where }),
    ]);

    // Compute derived avg_rating per course
    const result = courses.map((c) => ({
      ...c,
      avgRating:
        c.reviews.length > 0
          ? parseFloat(
              (c.reviews.reduce((s, r) => s + r.rating, 0) / c.reviews.length).toFixed(1)
            )
          : null,
      reviews: undefined, // strip raw reviews from response
    }));

    return NextResponse.json({
      data: result,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) {
    console.error("[GET /api/courses]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}



