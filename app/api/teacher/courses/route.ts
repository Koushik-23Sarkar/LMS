import prisma from "@/lib/prisma";
import { ApiError } from "@/utils/ApiError";
import { ApiResponse } from "@/utils/ApiResponce";
import { asyncHandler } from "@/utils/AsyncHandler";
import { uploadFileLocal } from "@/utils/uploadFile";
import { NextRequest, NextResponse } from "next/server";





// POST /api/teacher/courses
// Body: { title, description, thumbnail, amount }
// Auth: TEACHER
export const POST = asyncHandler(async (req: NextRequest) => {
  try {
    // TODO: check authentication of that teacher, get Id of that Teacher

    const teacherId = "12334";
    const formData = await req.formData();
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const thumbnailFile = formData.get("thumbnail") as File;
    const amount = formData.get("amount") as number | null;

    if (!title || !description) {
      throw new ApiError(400, "Title and Description are required");
    } else if (!amount) {
      throw new ApiError(400, "Amount is required!");
    }
    let thumbnailLocalPath = "";
    let uploadedThumbnailURL = "";
    if (thumbnailFile) {
      thumbnailLocalPath = await uploadFileLocal(thumbnailFile);
      // TODO: upload to the Cloud
      uploadedThumbnailURL = "";
    }
    if (uploadedThumbnailURL == "") {
      throw new ApiError(400, "Error In Uploading Thumbnail!");
    }
    const course = await prisma.course.create({
      data: {
        title,
        description,
        thumbnail: uploadedThumbnailURL,
        amount: amount,
        teacherId,
      },
    });
    return NextResponse.json(
      new ApiResponse(201, course, "Course Created Successfully!"),
    );
  } catch (error) {
    console.error("[POST /api/teacher/courses]", error);
    return NextResponse.json(new ApiError(501, "Internal server error"));
  }
});
