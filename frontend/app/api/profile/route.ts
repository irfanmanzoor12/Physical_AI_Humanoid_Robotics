import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function PATCH(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { aiLevel, roboticsBackground, preferredLanguage } = body;

    // Update user profile in database
    // Note: Better Auth handles this through its user update API
    await auth.api.updateUser({
      userId: session.user.id,
      update: {
        aiLevel,
        roboticsBackground,
        preferredLanguage,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Profile update error:", error);
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
  }
}
