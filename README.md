📘 Physical AI & Humanoid Robotics

An AI-Native, Spec-Driven Academic Textbook with Integrated RAG Platform

🏆 Hackathon Submission Overview

This repository contains a complete, AI-native academic textbook project built using Spec-Kit Plus, Claude Code, and Docusaurus, with a fully implemented Retrieval-Augmented Generation (RAG) platform, authentication, personalization, and Urdu translation.

The project demonstrates spec-driven governance, publication-quality content, and working AI infrastructure, not prototypes.

📚 Book Content Status
Module 0 — Foundations of Physical AI ✅ (Complete)

Conceptual foundations of embodied intelligence.

Chapters:

What Is Physical AI?

Embodiment Constraints

Sensor–Action Loops

Physical Grounding of Intelligence

Module 1 — The Robotic Nervous System (ROS 2, Conceptual) ✅ (Complete)

Architectural understanding of robotic nervous systems without tutorials or APIs.

Chapters:

Why Robots Need a Nervous System

Nodes as Computational Units

Communication Patterns (Topics, Services, Actions)

Real-Time Coordination and Distributed Control

Designing Nervous Systems for Embodied Intelligence

⚠️ All chapters are concept-first, implementation-free, and designed to remain valid for years.

🧠 Platform Features (Fully Implemented)
✅ RAG Chatbot (Mandatory Requirement)

FastAPI backend

Qdrant vector database

OpenAI embeddings and chat completion

Markdown ingestion from book content

✅ Selected-Text-Only Answering

Answers generated strictly from retrieved textbook sections

No hallucinated content

Source citations included

✅ Authentication

User signup & signin

Profile captured (AI level, robotics background, language preference)

✅ Personalization

Prompt conditioning based on:

Beginner / Intermediate / Expert

Hobbyist / Academic / Professional background

✅ Urdu Translation

On-demand translation

Technical terms preserved with parenthetical English
Example: سینسر (sensor)

🏗️ Architecture Overview
docs/               → Book content (Docusaurus)
.specify/           → Constitution, specs, governance
history/prompts/    → Prompt History Records (audit trail)
rag/                → FastAPI RAG backend
frontend/           → Authenticated chat UI
SUBMISSION.md       → Judge-facing submission document
JUDGE_DEMO_SCRIPT.md→ 5-minute live demo guide

🚀 How Judges Can Run the Project (Quick)
1️⃣ Start Qdrant
docker run -d -p 6333:6333 qdrant/qdrant

2️⃣ Start RAG Backend
cd rag
source .venv/bin/activate
uvicorn app.main:app --reload

3️⃣ Ingest Book Content
curl -X POST http://localhost:8000/ingest \
  -H "Content-Type: application/json" \
  -d '{"docs_path": "../docs"}'

4️⃣ Start Frontend
cd frontend
npm install
npm run dev


Open: http://localhost:3000

🎥 Demo & Verification

📄 SUBMISSION.md — Full requirement mapping

🎬 JUDGE_DEMO_SCRIPT.md — 5-minute step-by-step demo

🔍 Every feature is testable via UI or cURL

🧾 Governance & Quality Guarantees

Project Constitution (immutable rules)

Spec hierarchy enforced

Prompt History Records for traceability

No tutorial drift

No hallucinated APIs

RAG-ready semantic structure

🔮 Intentional Deferrals (Transparent)

The following are explicitly deferred to future work:

Learning paths & progress tracking

Advanced ROS 2 middleware tuning

Simulation environments (Gazebo, Isaac)

VLA / humanoid control stacks

No deferred feature is required for this submission.

✅ Submission Status

✔ All mandatory hackathon requirements implemented
✔ Bonus features completed (auth, personalization, Urdu)
✔ Content + platform both complete
✔ Judge-ready, reproducible, auditable

Author: Irfan Manzoor
Hackathon Track: AI-Native Book + Agentic Infrastructure
Status: ✅ Ready for Evaluation
