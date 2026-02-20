import { NextRequest, NextResponse } from "next/server";
import { asyncHandler } from "@/utils/AsyncHandler";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/options";
import { ApiResponse } from "@/utils/ApiResponce";
import prisma from "@/lib/prisma";

type Params = { params: { courseId: string } };

// GET /api/courses/[courseId]
// Public — preview content only for unauthenticated / non-enrolled users.
// Enrolled students get full content access.

export const GET = asyncHandler(async (req: NextRequest,{params}:Params) => {
  const session = await getServerSession(authOptions);
  const {courseId} = await params;
  // console.log("session: ", session);
  // console.log("courseId: ", courseId)
  if (!session) {
    return NextResponse.json(
      new ApiResponse(200, {}, "You must be logged in."),
    );
  }

  const userId = session?.user?._id as string | undefined;
  

  return NextResponse.json(new ApiResponse(200, {}, "You are logged in."));
});
