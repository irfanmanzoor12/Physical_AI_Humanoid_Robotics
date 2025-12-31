import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Physical AI & Humanoid Robotics Textbook",
  description: "AI-native textbook with RAG-powered learning",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        {children}
      </body>
    </html>
  );
}
