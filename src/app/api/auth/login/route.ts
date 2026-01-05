import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const { access_token } = body;

  if (!access_token) {
    return NextResponse.json(
      { error: "Access token missing" },
      { status: 400 }
    );
  }

  const cookieStore = await cookies(); // ✅ REQUIRED IN NEXT 16

  cookieStore.set(
    "access_token",
    access_token,
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24, // 1 day
    }
  );

  return NextResponse.json({ success: true });
}
