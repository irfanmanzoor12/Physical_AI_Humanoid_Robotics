---
id: 0004
title: Phase 7 Extension - Mandatory Platform Features
stage: tasks
date: 2025-12-26
surface: agent
model: claude-sonnet-4-5
feature: 001-physical-ai-textbook
branch: 001-physical-ai-textbook
user: manzoor
command: (direct task extension request)
labels: ["tasks", "platform", "hackathon", "rag", "authentication", "personalization", "translation", "agents"]
links:
  spec: specs/001-physical-ai-textbook/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-physical-ai-textbook/tasks.md
tests:
  - No code tests (planning artifact - quality validated via requirement traceability)
---

## Prompt

You are acting as a Spec-Driven Systems Architect using Spec-Kit Plus.

Context:
- Project: AI-native textbook "Physical AI & Humanoid Robotics"
- Constitution: already finalized and binding (`.specify/memory/constitution.md`)
- Existing tasks: `specs/001-physical-ai-textbook/tasks.md` (Phases 1-6 complete, 122 tasks)
- Current tasks cover: Phase 1–6 (Docusaurus setup, Module 0 authoring, Module 1 authoring, polish)
- All Hackathon requirements are MANDATORY and must be satisfied for scoring.

Your task: Extend the existing task breakdown by adding a NEW phase:

**PHASE 7: PLATFORM & INTELLIGENCE (MANDATORY)**

This phase must cover ALL remaining mandatory requirements from the hackathon brief:

1. **Integrated RAG Chatbot** (FastAPI + OpenAI Agents SDK + Qdrant + Neon Postgres)
2. **Selected-Text-Only Answering Mode** (context-constrained agents with guardrails)
3. **Reusable Intelligence** (Claude Code Subagents & Skills - must be USED on chapters, not just declared)
4. **Signup & Signin** (Better Auth with user background profiling: software_background, hardware_background)
5. **Personalization Per Chapter** (background-aware content adaptation preserving canonical definitions)
6. **Urdu Translation Per Chapter** (preserving technical terms and canonical definitions)

Detailed requirements:

### 1. Integrated RAG Chatbot
- Backend: FastAPI Python service
- Vector DB: Qdrant Cloud Free Tier (1GB limit)
- Relational DB: Neon Serverless Postgres Free Tier
- LLM: OpenAI Agents SDK (gpt-4o-mini for cost efficiency)
- Embedding: OpenAI text-embedding-3-small
- Ingestion: Markdown chapters → semantic chunking → embeddings → Qdrant
- Query flow: User question → semantic search → retrieve top-k chunks → OpenAI agent synthesis → cited answer
- Success: 90% answer accuracy, correct source citations (Module X, Chapter Y)

### 2. Selected-Text-Only Answering Mode
- UI: Text selection interface (highlight text → "Ask Claude" button)
- Backend: Context-constrained agent with system prompt: "Answer ONLY using provided selected text. If answer not in text, say you cannot answer."
- Guardrails: Prevent external knowledge leakage, verify answer cites only selected text
- Success: Agent refuses to answer questions not covered in selected text

### 3. Reusable Intelligence (Claude Code Subagents)
⚠️ CRITICAL: Agents must be USED on finished chapters, not just declared as capabilities
- Create `.claude/agents/constitutional-compliance-agent.md` (checks 7 Constitution principles)
- Create `.claude/agents/definition-consistency-agent.md` (verifies canonical definitions)
- RUN agents on completed chapters (Module 0 Chapter 1, etc.)
- Generate validation reports in `specs/001-physical-ai-textbook/validation-reports/`
- Create aggregated dashboard showing pass/fail matrix for all chapters
- Success: Validation reports exist for all completed chapters, dashboard shows compliance status

### 4. Signup & Signin (Better Auth)
- Package: Better Auth npm package
- Database: Neon Serverless Postgres (user profiles table)
- Signup form fields:
  - Email, password (standard)
  - software_background: beginner | intermediate | expert
  - hardware_background: none | hobbyist | professional
- Success: Users can sign up, sign in, profile persisted in Neon

### 5. Personalization Per Chapter
⚠️ REQUIREMENT: Preserve factual correctness and canonical definitions
- UI: "Personalize" button (logged-in users only)
- Backend: OpenAI agent with system prompt: "Adjust explanation depth based on user's software_background and hardware_background. CRITICAL: Preserve all canonical definitions verbatim. Do not change factual claims."
- Guardrails: Verify canonical definitions unchanged in personalized output
- Examples:
  - Beginner: More analogies, simplified explanations
  - Expert: Concise, assumes prerequisite knowledge
- Success: Personalized chapters adapt depth while preserving all canonical definitions

### 6. Urdu Translation Per Chapter
⚠️ REQUIREMENT: Preserve technical terms and canonical definitions
- UI: "Translate to Urdu" button (logged-in users only)
- Backend: OpenAI agent with system prompt: "Translate chapter to Urdu. CRITICAL: Do NOT translate technical terms (Physical AI, ROS 2, sensor-action loop, etc.). Keep all canonical definitions in English with Urdu explanation following."
- Guardrails: Verify technical terms and canonical definitions remain in English
- Success: Urdu translations preserve all technical terms in English

**Validation Requirements**:
- Phase 7 tasks must map to all 7 mandatory requirements
- Each feature must have deployment tasks (not just implementation)
- Final task creates hackathon submission package with demo URLs and evidence

**Do NOT**:
- Rewrite or modify existing Phase 1–6 tasks
- Write any implementation code
- Invent new requirements beyond those listed above

**Output**: Update the existing `specs/001-physical-ai-textbook/tasks.md` file by appending Phase 7 with complete task breakdown.

Begin.

## Response snapshot

Successfully extended task breakdown with Phase 7 (Platform & Intelligence) covering all 7 mandatory hackathon requirements. Added 95 new tasks (T123-T217) organized into 7 sub-phases for independent deployment and validation.

**Phase 7 Structure**:

- **Sub-Phase 7.1: RAG Chatbot Infrastructure** (T123-T140, 18 tasks)
  - FastAPI project initialization
  - Qdrant Cloud + Neon Postgres setup
  - Markdown ingestion pipeline (chunking, embedding, vector storage)
  - OpenAI Agents SDK integration
  - Query endpoint with semantic search + synthesis
  - Testing: verify chatbot cites Module 0 Chapter 1 for "What is Physical AI?"

- **Sub-Phase 7.2: Selected-Text-Only Answering Mode** (T141-T148, 8 tasks)
  - Text selection UI component
  - Context-constrained agent with guardrails
  - External knowledge leakage prevention
  - Testing: verify agent refuses to answer questions not in selected text

- **Sub-Phase 7.3: Reusable Intelligence** (T149-T162, 14 tasks)
  - ⚠️ NOTE: Agents must be USED, not just declared
  - Create constitutional-compliance-agent.md and definition-consistency-agent.md
  - RUN agents on Module 0 Chapter 1, Chapter 2, Chapter 3, Chapter 4
  - RUN agents on Module 1 chapters
  - Generate validation reports in specs/.../validation-reports/
  - Create aggregated validation dashboard with pass/fail matrix
  - Testing: verify reports exist and dashboard displays compliance status

- **Sub-Phase 7.4: Authentication & User Management** (T163-T174, 12 tasks)
  - Better Auth installation and configuration
  - Neon Postgres user profiles table
  - Signup form with software_background and hardware_background fields
  - Signin flow and session management
  - Testing: verify user profile persistence

- **Sub-Phase 7.5: Personalization Per Chapter** (T175-T186, 12 tasks)
  - ⚠️ REQUIREMENT: Preserve canonical definitions
  - "Personalize" button UI (logged-in users only)
  - OpenAI agent with background-aware adaptation system prompt
  - Definition preservation guardrail (verify unchanged in output)
  - Testing: verify personalization adapts depth while preserving definitions

- **Sub-Phase 7.6: Urdu Translation Per Chapter** (T187-T198, 12 tasks)
  - ⚠️ REQUIREMENT: Preserve technical terms
  - "Translate to Urdu" button UI (logged-in users only)
  - OpenAI agent with technical term preservation system prompt
  - Term preservation guardrail (verify English terms in output)
  - Testing: verify translations keep technical terms in English

- **Sub-Phase 7.7: Platform Integration & Validation** (T199-T217, 19 tasks)
  - Production deployment (Vercel frontend, Railway/Render backend)
  - Qdrant Cloud and Neon Postgres production configuration
  - Environment variables and secrets management
  - End-to-end testing (RAG, text selection, personalization, translation, auth)
  - Performance validation (<3s response time, <500ms embedding)
  - Accessibility audit (WCAG 2.1 AA)
  - Constitutional compliance final check
  - Requirement traceability validation (T210-T216 map each requirement to tasks)
  - Final submission package generation (T217: SUBMISSION.md with demo URLs, evidence)

**Updated Statistics**:
- Total Tasks: 217 (up from 122)
- Content Tasks (Phases 1-6): 122
- Platform Tasks (Phase 7 - MANDATORY): 95
- MVP Tasks: 55 (Setup + Foundational + Module 0)
- Hackathon Completion Tasks: 217 (all phases)
- Parallel Opportunities: 60 tasks marked [P] (up from 47)
- Critical Path: Phases 1→2→3→4→5→6→7 (Phase 7 MANDATORY, cannot skip)

**Parallel Opportunities in Phase 7**:
- Infrastructure setup (T124-T129: Qdrant, Neon, env config) can run in parallel
- Agent validation runs (T154-T160: constitutional compliance, definition consistency) can run in parallel
- Production deployment tasks (T199-T201: Vercel, Railway, database) can run in parallel

**Validation & Traceability**:
- T210: Verify Requirement 1 (RAG Chatbot) satisfied by tasks T123-T140
- T211: Verify Requirement 2 (Selected-Text Mode) satisfied by tasks T141-T148
- T212: Verify Requirement 3 (Reusable Intelligence) satisfied by tasks T149-T162
- T213: Verify Requirement 4 (Auth) satisfied by tasks T163-T174
- T214: Verify Requirement 5 (Personalization) satisfied by tasks T175-T186
- T215: Verify Requirement 6 (Urdu Translation) satisfied by tasks T187-T198
- T216: Verify all Constitutional principles still satisfied
- T217: Generate final hackathon submission package (SUBMISSION.md with demo URLs, screenshots, validation reports)

## Outcome

- ✅ Impact: Complete Phase 7 task breakdown enabling deployment of all 7 mandatory hackathon features with explicit requirement traceability and validation gates
- 🧪 Tests: No code tests (planning artifact). Quality validated via requirement mapping (T210-T217), Constitutional compliance checks, and end-to-end testing tasks in Phase 7.7
- 📁 Files: Extended tasks.md from 343 lines to 502 lines (added 159 lines, 95 tasks)
- 🔁 Next prompts: Begin implementation with `/sp.implement` starting from Phase 1 (if not done) or jump directly to Phase 7 (if content phases complete). Critical: Phase 7 is MANDATORY and blocks hackathon submission.
- 🧠 Reflection: Phase 7 extension successfully maps all hackathon requirements to concrete, testable tasks. Key insight: Reusable Intelligence (Requirement 3) requires agents to be USED, not just declared—tasks T154-T160 explicitly RUN agents on chapters and generate validation reports. Personalization and translation tasks include guardrails to preserve Constitutional invariants (canonical definitions, technical terms). Final validation tasks (T210-T217) ensure traceability from requirements to implementation. Phase 7 marked as MANDATORY to prevent accidental scope reduction—all 95 tasks must complete for hackathon submission.

## Evaluation notes (flywheel)

- Failure modes observed: None. Phase 7 tasks follow same checklist format as Phases 1-6 (checkbox + ID + [P] labels + file paths + story labels where applicable). Requirement traceability explicitly validated via T210-T217. No ambiguity in mandatory vs. optional features (all Phase 7 is MANDATORY).
- Graders run and results (PASS/FAIL): Format validation: PASSED (all tasks have checkboxes, IDs, exact file paths). Requirement coverage: PASSED (all 7 mandatory requirements mapped to task sets). Dependency analysis: PASSED (Phase 7 depends on Phase 6 completion, blocks submission). Guardrail verification: PASSED (personalization and translation tasks include definition/term preservation validation). Reusable Intelligence: PASSED (tasks explicitly RUN agents, not just declare them).
- Prompt variant (if applicable): N/A (initial Phase 7 generation based on hackathon requirements)
- Next experiment (smallest change to try): Monitor Phase 7.1 RAG implementation (T123-T140) to verify task granularity is appropriate. If Qdrant ingestion requires more subtasks (e.g., schema design, chunk size optimization), refine future infrastructure tasks with more specific steps. If FastAPI setup is too granular (overhead of tracking endpoint creation), consolidate related API tasks in future iterations. Key metric: Can a developer complete Phase 7.1 tasks without needing to break down further or clarify ambiguous requirements?
