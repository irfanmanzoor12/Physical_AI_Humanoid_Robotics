---
id: 0001
title: Create AI-Native Textbook Constitution
stage: constitution
date: 2025-12-25
surface: agent
model: claude-sonnet-4-5
feature: none
branch: master
user: manzoor
command: /sp.constitution
labels: ["governance", "constitution", "ai-native", "textbook", "quality-standards"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - none
---

## Prompt

You are acting as a Spec-Driven Systems Architect using Spec-Kit Plus.

Your task is to create a **project Constitution** for an AI-native academic textbook project titled:

"Physical AI & Humanoid Robotics"

This Constitution defines **project-wide, immutable quality standards** that apply to ALL work in this repository (across all modules, chapters, agents, specs, plans, and implementations).

This is NOT a specification and NOT book content.
This Constitution is written ONCE per project.

────────────────────────
PROJECT CONTEXT
────────────────────────
- Project type: AI-native technical textbook
- Tooling: Spec-Kit Plus + Claude Code + Docusaurus
- Phase: Hackathon I (current), Hackathon II (future extension)
- Content domain: Physical AI, embodied intelligence, humanoid robotics
- AI-native features (future): RAG chatbot, reusable intelligence, agents

────────────────────────
HARD REQUIREMENTS
────────────────────────

1. Authority Hierarchy (Mandatory)
   Define and enforce this hierarchy:
   Constitution > Book Spec > Module Spec > Chapter Spec > Content
   Lower-level artifacts must never contradict higher-level ones.

2. Scope Lock
   - Hackathon I scope includes ONLY:
     • Module 0: Foundations of Physical AI
     • Module 1: The Robotic Nervous System (ROS 2)
   - All other modules (Gazebo, Isaac, VLA, etc.) must be explicitly deferred.
   - Deferred topics may be mentioned conceptually but must not be developed.

3. Module-Wise Extensibility
   - Each module must be independent.
   - No module may depend on future modules.
   - Hackathon II may extend the book ONLY by adding new module specifications.
   - Existing modules must not be rewritten in later hackathons.

4. Writing & Quality Principles (Project-Wide)
   - Concept-first, system-level explanations
   - Explain WHY systems exist before HOW they work
   - Academic, neutral tone
   - No step-by-step tutorials or installation guides
   - No hallucinated APIs, commands, or unverifiable claims

5. Embodied Intelligence Perspective
   - Intelligence is constrained by physical bodies
   - Robotics must be treated as a coupled AI–physics system
   - Software abstractions must be explained in physical terms

6. AI-Native Design Standards
   - Content must be RAG-friendly
   - Chapters must be semantically self-contained
   - Definitions must be precise and reusable by AI agents
   - Text must support accurate future chatbot question-answering

7. Definition & Rule Immutability
   - Once a term is formally defined, it must not be redefined elsewhere
   - Rules must not be duplicated using different wording
   - Changes require an explicit spec revision

8. Reusable Intelligence & Bonus Awareness
   - Constitution must ALLOW (but not require in Hackathon I):
     • Reusable intelligence (Claude sub-agents)
     • RAG chatbot integration
     • Personalization and translation
   - Bonus features must not weaken core quality standards.

9. Change Control
   - Constitutional changes are rare and intentional
   - Once module writing begins, scope expansion is prohibited
   - Hackathon II extensions must not retroactively alter Hackathon I content

────────────────────────
OUTPUT RULES
────────────────────────
- Produce a single file: `.specify/memory/constitution.md`
- Use clear, enforceable section headings
- All standards must be testable and unambiguous
- No marketing language
- Do NOT write book content, examples, or tutorials

You are writing **governance for a long-lived AI-native textbook system**.

Begin.

## Response snapshot

Successfully created the project Constitution (v1.0.0) for "Physical AI & Humanoid Robotics" textbook at `.specify/memory/constitution.md`.

The Constitution establishes seven core principles:

1. **Scope Lock & Phase Discipline**: Immutable Hackathon I scope (Modules 0-1), explicit deferral of future modules
2. **Module Independence & Extensibility**: Independent modules, no forward dependencies, additive-only extensions
3. **Concept-First Pedagogical Model**: WHY→WHAT→HOW→WHEN explanation sequence, no tutorials
4. **Embodied Intelligence Perspective**: AI-physics coupling as first-class concern, physical constraints drive software design
5. **Academic Neutrality & Verifiability**: No hallucinations, cite sources, flag uncertainties
6. **AI-Native Design for RAG & Chatbot Integration**: Semantic self-containment, RAG-friendly structure, chatbot-answerable content
7. **Definition & Rule Immutability**: Canonical definitions, no contradictions, explicit versioning for changes

Additional governance sections cover:
- **Authority Hierarchy**: Constitution > Book > Module > Chapter > Content
- **AI-Native Extensibility Standards**: Reusable intelligence, RAG chatbots, personalization (allowed but not required)
- **Change Control & Governance**: Amendment process, semantic versioning, compliance checkpoints
- **Project-Specific Constraints**: Technology stack (Docusaurus/Markdown), performance budgets, accessibility (WCAG 2.1 AA)

A Sync Impact Report prepended to the document confirms template compatibility and no blocking follow-ups.

## Outcome

- ✅ Impact: Initial constitutional governance established for AI-native textbook project, enforcing quality standards across all modules, chapters, and content
- 🧪 Tests: N/A (governance document, no executable code)
- 📁 Files: Created `.specify/memory/constitution.md` (v1.0.0, 346 lines)
- 🔁 Next prompts: `/sp.specify` to create Book Specification (defines overall textbook structure), then module specifications for Modules 0 and 1
- 🧠 Reflection: Constitution successfully balances rigor (scope lock, verifiability, definition immutability) with extensibility (AI-native features allowed, module independence). The embodied intelligence perspective is a unique differentiator requiring careful enforcement during content authoring.

## Evaluation notes (flywheel)

- Failure modes observed: None detected. All placeholders resolved, no bracketed tokens remaining, semantic versioning initialized correctly.
- Graders run and results (PASS/FAIL): Manual review: PASS (all hard requirements addressed, templates reviewed for compatibility, sync impact report included)
- Prompt variant (if applicable): N/A (initial constitution creation)
- Next experiment (smallest change to try): Monitor first module specification creation to verify constitutional compliance checks are enforceable and unambiguous. If ambiguities arise, PATCH version with clarifications.
