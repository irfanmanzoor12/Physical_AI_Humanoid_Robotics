import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    // Authenticate user
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in to use RAG chat." },
        { status: 401 }
      );
    }

    // Parse request body
    const body = await req.json();
    const { question, top_k = 5 } = body;

    if (!question || question.trim().length === 0) {
      return NextResponse.json(
        { error: "Question is required" },
        { status: 400 }
      );
    }

    // Extract user profile for personalization
    const userProfile = {
      ai_level: session.user.aiLevel || "beginner",
      robotics_background: session.user.roboticsBackground || "none",
      preferred_language: session.user.preferredLanguage || "en",
    };

    // Call RAG backend
    const ragApiUrl = process.env.RAG_API_URL || "http://localhost:8000";
    const ragResponse = await fetch(`${ragApiUrl}/query`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question,
        top_k,
        ...userProfile,
      }),
    });

    if (!ragResponse.ok) {
      const errorData = await ragResponse.json();
      return NextResponse.json(
        { error: errorData.detail || "RAG query failed" },
        { status: ragResponse.status }
      );
    }

    const data = await ragResponse.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error("Query API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
