"use client";

import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface Source {
  module: string | null;
  chapter: string | null;
  section: string | null;
  file_path: string;
  score: number;
}

interface QueryResponse {
  answer: string;
  sources: Source[];
  retrieved_chunks: number;
}

export default function ChatPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState<QueryResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!session) {
    router.push("/auth/signin");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!question.trim()) {
      setError("Please enter a question");
      return;
    }

    setLoading(true);
    setError("");
    setResponse(null);

    try {
      const res = await fetch("/api/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: question.trim(),
          top_k: 5,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to get answer");
        return;
      }

      setResponse(data);
    } catch (err) {
      setError("Network error. Make sure RAG backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const isUrdu = session.user.preferredLanguage === "ur";

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">RAG Chat</h1>
            <p className="text-sm text-gray-600 mt-1">
              Ask questions about Physical AI & Humanoid Robotics
            </p>
          </div>
          <a
            href="/"
            className="text-sm text-blue-600 hover:underline"
          >
            ← Back to home
          </a>
        </div>

        {/* User Profile Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="text-sm text-blue-900">
            <p><strong>Personalization Active:</strong></p>
            <ul className="mt-2 space-y-1 ml-4 list-disc">
              <li>AI Level: {session.user.aiLevel || "beginner"}</li>
              <li>Robotics Background: {session.user.roboticsBackground || "none"}</li>
              <li>Language: {isUrdu ? "اردو (Urdu)" : "English"}</li>
            </ul>
            <p className="mt-2 text-xs text-blue-700">
              Answers are personalized based on your profile. <a href="/profile" className="underline">Update preferences</a>
            </p>
          </div>
        </div>

        {/* Question Input */}
        <div className="bg-white shadow rounded-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Question
              </label>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="e.g., What are the main components of a humanoid robot?"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows={3}
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-medium"
            >
              {loading ? "Searching textbook..." : "Ask Question"}
            </button>
          </form>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {/* Response Display */}
        {response && (
          <div className="space-y-4">
            {/* Answer */}
            <div className="bg-white shadow rounded-lg p-6">
              <div className="flex justify-between items-start mb-3">
                <h2 className="text-lg font-semibold text-gray-900">Answer</h2>
                {isUrdu && (
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                    Translated to Urdu
                  </span>
                )}
              </div>
              <div className={`text-gray-800 leading-relaxed whitespace-pre-wrap ${isUrdu ? "text-right" : ""}`}>
                {response.answer}
              </div>
            </div>

            {/* Sources */}
            {response.sources.length > 0 && (
              <div className="bg-white shadow rounded-lg p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-3">
                  Sources ({response.retrieved_chunks} chunks retrieved)
                </h2>
                <div className="space-y-3">
                  {response.sources.map((source, idx) => (
                    <div
                      key={idx}
                      className="border-l-4 border-blue-500 pl-4 py-2 bg-gray-50"
                    >
                      <div className="text-sm">
                        <p className="font-medium text-gray-900">
                          Source {idx + 1} (relevance: {(source.score * 100).toFixed(1)}%)
                        </p>
                        <p className="text-gray-600 mt-1">
                          {source.module && <span>Module: {source.module} • </span>}
                          {source.chapter && <span>Chapter: {source.chapter} • </span>}
                          {source.section && <span>{source.section}</span>}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {source.file_path}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
