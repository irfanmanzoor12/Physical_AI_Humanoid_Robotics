"use client";

import { useSession } from "@/lib/auth-client";
import Link from "next/link";

export default function HomePage() {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Physical AI & Humanoid Robotics
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            AI-Native Textbook with RAG-Powered Learning
          </p>
        </div>

        {session ? (
          <div className="bg-white shadow rounded-lg p-6 space-y-4">
            <div className="text-center">
              <p className="text-lg text-gray-700">
                Welcome, <span className="font-semibold">{session.user.email}</span>
              </p>
              <div className="mt-4 text-sm text-gray-600">
                <p>AI Level: {session.user.aiLevel || "Not set"}</p>
                <p>Robotics Background: {session.user.roboticsBackground || "Not set"}</p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                href="/textbook"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 text-center"
              >
                Browse Textbook
              </Link>
              <Link
                href="/chat"
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 text-center"
              >
                Ask Questions (RAG Chat)
              </Link>
              <Link
                href="/profile"
                className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 text-center"
              >
                Edit Profile
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-white shadow rounded-lg p-6 space-y-4">
            <p className="text-center text-gray-700 mb-6">
              Sign in to access personalized learning and RAG-powered Q&A
            </p>
            <div className="flex flex-col gap-3">
              <Link
                href="/auth/signin"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 text-center"
              >
                Sign In
              </Link>
              <Link
                href="/auth/signup"
                className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 text-center"
              >
                Create Account
              </Link>
            </div>
          </div>
        )}

        <div className="text-center text-sm text-gray-500">
          <p>Module 0: Foundations of Physical AI (Complete)</p>
          <p>Module 1: The Robotic Nervous System (Core Complete)</p>
        </div>
      </div>
    </div>
  );
}
