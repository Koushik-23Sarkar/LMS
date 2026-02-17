import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { asyncHandler } from "@/utils/AsyncHandler";

type Params = { params: { courseId: string } };

// GET /api/courses/[courseId]
// Public — preview content only for unauthenticated / non-enrolled users.
// Enrolled students get full content access.

export const GET = asyncHandler(async ()=>{
    
})