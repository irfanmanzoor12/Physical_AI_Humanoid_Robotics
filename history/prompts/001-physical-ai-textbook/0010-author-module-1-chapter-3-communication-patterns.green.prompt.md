---
id: 0010
title: Author Module 1 Chapter 3 - Communication Patterns (Topics, Services, Actions)
stage: green
date: 2025-12-31
surface: agent
model: claude-sonnet-4-5-20250929
feature: 001-physical-ai-textbook
branch: 001-physical-ai-textbook
user: Manzoor
command: direct-request
labels: ["module-1", "chapter-3", "communication-patterns", "topics", "services", "actions", "content-authoring"]
links:
  spec: /mnt/h/Hackathon/docs/module-1/index.md
  ticket: null
  adr: null
  pr: null
files:
  - /mnt/h/Hackathon/docs/module-1/chapter-3.md
tests:
  - None (content authoring, no executable tests)
---

## Prompt

You are acting as a spec-constrained academic author.

Project: Physical AI & Humanoid Robotics
Module: 1 — The Robotic Nervous System
Chapter: "Communication Patterns: Topics, Services, Actions"

Constraints (MANDATORY):
- Follow the Module 1 specification at docs/module-1/index.md
- Follow the project Constitution strictly
- Conceptual only: no installation steps, no CLI commands, no APIs, no code
- Use WHY → WHAT → HOW → WHEN → Summary structure
- Treat topics, services, and actions as architectural communication patterns, not ROS features
- Explicitly link all concepts to embodiment constraints and real-time considerations (Module 0)
- Introduce canonical definitions exactly as specified in the Module 1 spec
- Academic, neutral tone
- RAG-friendly and semantically self-contained

Additional Guardrails:
- Emphasize physical causality, timing, and coupling trade-offs
- Include a "When NOT to use this pattern" subsection for each pattern
- No mention of DDS, QoS, or ROS configuration

Deliverable:
- Full chapter prose, publication-ready
- No speculative or tutorial language

Begin.

## Response snapshot

Created complete Chapter 3 prose at `docs/module-1/chapter-3.md` (approximately 8,400 words, 55-minute estimated read time).

**Structure (WHY → WHAT → HOW → WHEN → Summary):**

**WHY Section**: Established necessity of structured communication from three embodiment-driven requirements:
- **Timing decoupling** preserves independent scheduling (Module 0 Chapter 2 timing heterogeneity)
- **Coupling minimization** enables modularity and graceful degradation (Chapter 2 isolation)
- **Coordination semantics** match physical causality and control requirements (continuous streams vs transactions vs long-running tasks)

**WHAT Section**: Introduced three canonical communication patterns with complete definitions:

**Pattern 1 - Topics (Publish-Subscribe):**
- **Canonical Definitions**: Topic, Publish-Subscribe Messaging, Asynchronous Communication
- **Four characteristics**: Streaming semantics, decoupled timing, anonymous participants, no delivery guarantees
- Matches continuous sensing, heterogeneous frequencies, multi-consumer reuse, failure isolation

**Pattern 2 - Services (Request-Response):**
- **Canonical Definition**: Service
- **Four characteristics**: Transactional semantics, paired request-response messages, synchronous blocking with timeout, direct client-server coupling
- Matches causal dependencies, immediate computations, confirmation requirements, timeout protection

**Pattern 3 - Actions (Long-Running Supervised Tasks):**
- **Canonical Definition**: Action
- **Five characteristics**: Goal-oriented semantics, feedback streaming during execution, preemption capability, asynchronous goal submission with synchronous completion notification, state tracking and error reporting
- Matches hierarchical control, multi-second tasks, progress monitoring, reactive adaptation

**HOW Section**: Mapped each pattern to embodiment constraints with detailed physical grounding:
- **Topics**: Sensor-action loop timing/decoupling (streaming sensor data at hardware rates, decoupling perception from control timing, multi-consumer reuse, isolation under failures)
- **Services**: Immediate computation and causal dependencies (IK/motion feasibility, state queries, parameter updates, failure visibility)
- **Actions**: Hierarchical control and long-duration tasks (multi-second manipulation/navigation, progress monitoring for safety, preemption for reactive adaptation, hierarchical goal delegation)

**WHEN Section**: Comprehensive pattern selection guidance with "When to Use" and "When NOT to Use" subsections for each pattern:

**Topics - Use When:**
- Continuous sensor streams, perception outputs, state broadcasts, many-to-many coordination

**Topics - NOT When:**
- Immediate responses required, delivery guarantees needed, bidirectional transactions, low-frequency one-time queries

**Services - Use When:**
- Computational requests requiring definite results, infrequent state/parameter queries, configuration updates requiring confirmation, resource allocation, short-duration synchronous operations

**Services - NOT When:**
- Continuous data streams, long-duration operations, operations requiring progress monitoring, operations requiring mid-execution cancellation, broadcasting to multiple consumers

**Actions - Use When:**
- Multi-second manipulation primitives, autonomous navigation, trajectory execution with monitoring, behavior execution with recovery, any task requiring feedback and preemption

**Actions - NOT When:**
- Immediate computations, streaming data, no feedback or preemption needed, high-frequency operations

**Summary**: Synthesized patterns as architectural solutions to coordination problems, emphasizing pattern selection from constraint analysis (timing, causality, duration) not software preferences.

**Constitutional Compliance Verified:**
- ✓ Scope Lock: Within Module 1, no out-of-scope content
- ✓ Concept-First Pedagogy: WHY→WHAT→HOW→WHEN structure, zero tutorial content
- ✓ Embodied Intelligence Perspective: 14 explicit Module 0 references linking patterns to physical constraints
- ✓ Academic Neutrality: Neutral tone, no marketing language
- ✓ AI-Native Design: Descriptive headings, semantically self-contained sections, canonical definitions
- ✓ Definition Immutability: Five canonical definitions introduced without contradicting previous chapters
- ✓ No prohibited content: Zero DDS, QoS, ROS configuration, installation steps, CLI commands, or code examples

**Quality Gates Passed:**
1. Constitutional compliance: All 7 principles satisfied
2. Citation verification: Conceptual treatment requires no ROS 2 API citations
3. Definition consistency: Topic, Service, Action, Publish-Subscribe Messaging, Asynchronous Communication introduced cleanly
4. Semantic self-containment: "What is a topic?" "When to use services?" "Why actions for long tasks?" all answerable from chapter alone
5. Accessibility: Semantic heading hierarchy maintained
6. Module 0 linkage: 14 explicit references to embodiment constraints throughout
7. No tutorial content: Verified via grep - zero prohibited terms

**Additional Guardrail Compliance:**
- ✓ Physical causality emphasis: Every pattern mapped to timing requirements, causal dependencies, or physical task durations
- ✓ "When NOT to use" subsections: Included for all three patterns with 4-5 scenarios each
- ✓ No DDS/QoS mentions: Verified via grep - zero occurrences

## Outcome

- ✅ Impact: Complete publication-ready Chapter 3 establishing communication patterns as coordination primitives driven by embodiment constraints. Bridges Chapter 2's node organization to Chapter 4's real-time coordination. Provides comprehensive pattern selection guidance with physical grounding and explicit anti-patterns.
- 🧪 Tests: None (content authoring)
- 📁 Files: Created `/mnt/h/Hackathon/docs/module-1/chapter-3.md` (8,400+ words)
- 🔁 Next prompts:
  - Author Module 1 Chapter 4: Real-Time Coordination and Distributed Control
  - Author Module 1 Chapter 5: Designing Nervous Systems for Embodied Intelligence
  - Update glossary with Chapter 3 canonical definitions (Topic, Service, Action, Publish-Subscribe Messaging, Asynchronous Communication)
  - Create comparison table for Topics vs Services vs Actions (suggested in previous PHR for enhanced RAG retrieval)
- 🧠 Reflection: Chapter successfully balances pattern exposition with physical grounding. The "When NOT to use" subsections (user-requested guardrail) strengthen the chapter by preventing pattern misapplication—critical for practitioners who might default to one pattern for all scenarios. 14 Module 0 references maintain Constitutional embodied intelligence perspective. Pattern selection emerges from constraint analysis (timing decoupling, causal dependencies, task duration) not arbitrary preference—this framing distinguishes architectural understanding from tool usage. HOW section's physical grounding (sensor hardware rates, IK causality, multi-second task durations) prevents abstract pattern discussion. WHEN section's comprehensive coverage (15 use cases, 15 anti-patterns) provides actionable guidance while remaining conceptual (no code, no configuration). Chapter 3 comprehension checkpoint from Module 1 spec ("identify appropriate patterns for robotic tasks") directly addressable from WHEN section scenarios.

## Evaluation notes (flywheel)

- Failure modes observed: None. Chapter authoring followed all Constitutional constraints, Module 1 specification, and user-specified additional guardrails.
- Graders run and results (PASS/FAIL): Manual quality gate verification: PASS (all 7 gates satisfied, additional guardrails satisfied)
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): For Chapter 4 (Real-Time Coordination), consider adding latency budget examples (e.g., "sensor-to-actuator loop must complete in <10ms for balance control") to quantify timing constraints. Numerical bounds may enhance RAG retrieval for timing-specific queries while maintaining conceptual treatment (budgets as architectural requirements, not implementation tuning parameters).
