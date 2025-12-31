"use client";

import { useSession, signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function ProfilePage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const [aiLevel, setAiLevel] = useState("");
  const [roboticsBackground, setRoboticsBackground] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState("en");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (session?.user) {
      setAiLevel(session.user.aiLevel || "beginner");
      setRoboticsBackground(session.user.roboticsBackground || "none");
      setPreferredLanguage(session.user.preferredLanguage || "en");
    }
  }, [session]);

  if (isPending) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!session) {
    router.push("/auth/signin");
    return null;
  }

  const handleSave = async () => {
    setSaving(true);
    setMessage("");

    try {
      // Update profile via API
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          aiLevel,
          roboticsBackground,
          preferredLanguage,
        }),
      });

      if (response.ok) {
        setMessage("Profile updated successfully");
      } else {
        setMessage("Failed to update profile");
      }
    } catch (error) {
      setMessage("Error updating profile");
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
          <button
            onClick={handleSignOut}
            className="text-sm text-red-600 hover:underline"
          >
            Sign Out
          </button>
        </div>

        <div className="bg-white shadow rounded-lg p-6 space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p><span className="font-medium">Email:</span> {session.user.email}</p>
              <p><span className="font-medium">Name:</span> {session.user.name || "Not set"}</p>
            </div>
          </div>

          <hr />

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Preferences</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  AI/ML Experience Level
                </label>
                <select
                  value={aiLevel}
                  onChange={(e) => setAiLevel(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                  <option value="expert">Expert</option>
                </select>
                <p className="mt-1 text-xs text-gray-500">
                  Used to personalize explanations and question difficulty
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Robotics Background
                </label>
                <select
                  value={roboticsBackground}
                  onChange={(e) => setRoboticsBackground(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="none">None</option>
                  <option value="hobbyist">Hobbyist</option>
                  <option value="academic">Academic</option>
                  <option value="professional">Professional</option>
                </select>
                <p className="mt-1 text-xs text-gray-500">
                  Helps tailor content to your experience level
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Preferred Language
                </label>
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="en">English</option>
                  <option value="ur">اردو (Urdu)</option>
                </select>
                <p className="mt-1 text-xs text-gray-500">
                  RAG answers will be provided in this language
                </p>
              </div>
            </div>
          </div>

          {message && (
            <div className={`p-3 rounded text-sm ${
              message.includes("success") ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
            }`}>
              {message}
            </div>
          )}

          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        <div className="text-center">
          <a href="/" className="text-sm text-gray-600 hover:underline">
            ← Back to home
          </a>
        </div>
      </div>
    </div>
  );
}
