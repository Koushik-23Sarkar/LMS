import { NextRequest, NextResponse } from "next/server";
import { uploadFileLocal } from "@/utils/uploadFile";
import { ApiResponse } from "@/utils/ApiResponce";
import { asyncHandler } from "@/utils/AsyncHandler";
import { ApiError } from "@/utils/ApiError";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";


// POST /api/auth/register
// Body: { name, email, password, role }
export const POST = asyncHandler(async (req: NextRequest) => {
  try {
    const { email, name, role, password } = await req.json();
    if (!email || !name || !role || !password) {
      return NextResponse.json(new ApiError(400, "All fields are required"), {
        status: 400,
      });
    }

    if (!["STUDENT", "TEACHER"].includes(role)) {
      return NextResponse.json(
        { error: "Invalid role. Must be STUDENT or TEACHER" },
        { status: 400 },
      );
    }
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json(new ApiError(400, "Email already in use"), {
        status: 400,
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword, role: role },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });
    return NextResponse.json(new ApiResponse(200, user, "Account created!"));
  } catch (error) {
    console.error("[REGISTER]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
});
