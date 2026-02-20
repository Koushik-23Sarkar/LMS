import prisma from "@/lib/prisma";
import { ApiError } from "@/utils/ApiError";
import { ApiResponse } from "@/utils/ApiResponce";
import { asyncHandler } from "@/utils/AsyncHandler";
import { uploadFileLocal } from "@/utils/uploadFile";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { authOptions } from "../../auth/[...nextauth]/options";
import { uploadOnCloudinary } from "@/utils/cloudinary";
// import { uploadOnCloudinary } from "@/utils/cloudinary";





// POST /api/teacher/courses
// Body: { title, description, thumbnail, amount }
// Auth: TEACHER
export const POST = asyncHandler(async (req: NextRequest) => {
  try {
    // TODO: check authentication of that teacher, get Id of that Teacher
    const session = await getServerSession(authOptions);
    if(!session){
      throw new ApiError(400, "Error in session!");
    }
    const teacherId = session?.user._id;
    if(!teacherId){
      throw new ApiError(501,"teacherId is missing");
    }
    const formData = await req.formData();
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const thumbnailFile = formData.get("thumbnail") as File;
    const amount = formData.get("amount") as number | null;

    console.log('thumbnailfile: '+thumbnailFile)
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
      // await uploadOnCloudinary(thumbnailLocalPath);
      const cloudinaryResponse = await uploadOnCloudinary('public'+thumbnailLocalPath);

      // 3. Check if upload was successful and extract the URL
      if (!cloudinaryResponse) {
          throw new ApiError(500, "Failed to upload thumbnail to Cloudinary");
      }
      uploadedThumbnailURL = cloudinaryResponse.url;
    }
    console.log('uploadedThumbnailURL: '+uploadedThumbnailURL)
    // if (uploadedThumbnailURL == "") {
    //   throw new ApiError(400, "Error In Uploading Thumbnail!");
    // }
    const course = await prisma.course.create({
      data: {
        title,
        description,
        thumbnail: uploadedThumbnailURL,
        amount: Number(amount),
        teacherId: teacherId,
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

