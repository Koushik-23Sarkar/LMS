import { NextRequest, NextResponse } from "next/server";

import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/options";

// GET /api/users/me
// Returns the authenticated user's profile.
// Auth: any authenticated user
export async function GET(_req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const userId = session?.user._id as string;
    console.log("userId: "+userId);
    const user = await prisma.user.findUnique({
      where: { id: userId },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          avatar: true,
          phoneNumber: true,
          createdAt: true,
          _count: {
            select: {
              enrollments: true,
              reviews: true,
              notes: true,
            },
          },
        },
    });

    if (!user)
      return NextResponse.json({ error: "User not found" }, { status: 404 });

    return NextResponse.json({ data: user });
  } catch (err) {
    console.error("[GET /api/users/me]", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// PUT /api/users/me
// Body: { name?, avatar?, phoneNumber?, currentPassword?, newPassword? }
// Auth: any authenticated user
export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const userId = session?.user._id as string;
    const { name, avatar, phoneNumber, currentPassword, newPassword } =
      await req.json();

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user)
      return NextResponse.json({ error: "User not found" }, { status: 404 });

    let hashedPassword: string | undefined;
    if (newPassword) {
      if (!currentPassword) {
        return NextResponse.json(
          { error: "currentPassword is required to change password" },
          { status: 400 },
        );
      }
      const valid = await bcrypt.compare(currentPassword, user.password);
      if (!valid) {
        return NextResponse.json(
          { error: "Current password is incorrect" },
          { status: 400 },
        );
      }
      hashedPassword = await bcrypt.hash(newPassword, 12);
    }

    const updated = await prisma.user.update({
      where: { id: userId },
      data: {
        ...(name ? { name } : {}),
        ...(avatar ? { avatar } : {}),
        ...(phoneNumber ? { phoneNumber } : {}),
        ...(hashedPassword ? { password: hashedPassword } : {}),
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatar: true,
        phoneNumber: true,
      },
    });

    return NextResponse.json({ data: updated });
  } catch (err) {
    console.error("[PUT /api/users/me]", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
