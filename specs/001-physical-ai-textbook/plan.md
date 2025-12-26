# Implementation Plan: Physical AI & Humanoid Robotics Textbook

**Branch**: `001-physical-ai-textbook` | **Date**: 2025-12-25 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-physical-ai-textbook/spec.md`

## Summary

Create an AI-native academic textbook introducing Physical AI and humanoid robotics for graduate-level students and engineers transitioning from digital AI. The textbook comprises two modules: Module 0 (Foundations of Physical AI) explaining embodied intelligence constraints and opportunities, and Module 1 (The Robotic Nervous System) covering ROS 2 architecture conceptually. Content follows a concept-first pedagogical model (WHY→WHAT→HOW→WHEN), maintains academic neutrality with verifiable citations, and is designed for RAG chatbot integration with semantic self-containment and extractable definitions.

**Technical Approach**: Markdown-based content authored in Docusaurus, version-controlled in Git, with Mermaid diagrams and LaTeX mathematical notation. Constitution v1.0.0 enforces scope lock (Modules 0-1 only), module independence, and AI-native design principles throughout authoring process.

## Technical Context

**Language/Version**: Markdown (CommonMark spec), Docusaurus v3.x
**Primary Dependencies**: Docusaurus (static site generator), Mermaid plugin (diagrams), KaTeX/MathJax plugin (math notation)
**Storage**: Git repository for version control, Markdown files for content, static HTML/CSS/JS output for deployment
**Testing**: Manual editorial review, automated Constitution compliance checks, RAG semantic self-containment validation (future), accessibility audit (WCAG 2.1 AA)
**Target Platform**: Web browsers (Chrome, Firefox, Safari, Edge), responsive design for desktop and mobile
**Project Type**: Static documentation site (Docusaurus-based textbook)
**Performance Goals**: <3s page load on 3G, <500KB images, <200KB JS bundle per page (per Constitution)
**Constraints**: WCAG 2.1 Level AA accessibility mandatory, 100% citation verification, 0 hallucinated technical details, concept-first pedagogy (no tutorials), scope lock to Modules 0-1
**Scale/Scope**: 2 modules, estimated 8-12 chapters total (4-6 per module), 3-5 hour read time for Module 0, 5-8 hours for Module 1

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Core Principles Compliance

**I. Scope Lock & Phase Discipline** ✅
- Hackathon I limited to Modules 0 (Foundations of Physical AI) and 1 (The Robotic Nervous System - ROS 2)
- Modules 2-4 (Gazebo, Isaac, VLA, multi-agent) explicitly deferred
- No scope expansion permitted during development

**II. Module Independence & Extensibility** ✅
- Each module independently readable
- No forward dependencies on future modules
- Module 1 may reference Module 0 (prerequisite), but not Modules 2+
- Hackathon II extends via new modules only (no rewrites)

**III. Concept-First Pedagogical Model** ✅
- Mandatory WHY → WHAT → HOW → WHEN explanation sequence (FR-004)
- No installation tutorials or step-by-step guides (FR-007)
- System-level architectural explanations required
- Links to external hands-on resources permitted

**IV. Embodied Intelligence Perspective** ✅
- AI-physics coupling as first-class concern (FR-005)
- Software abstractions explained via physical constraints (latency, sensor noise, actuation limits)
- ROS 2 framed as nervous system for embodied intelligence (User Story 2)

**V. Academic Neutrality & Verifiability** ✅
- All claims verifiable via citations (FR-006, SC-005)
- No hallucinated APIs, commands, or version numbers permitted
- Uncertain information flagged with [NEEDS VERIFICATION]
- Neutral tone, no marketing language (FR-008)

**VI. AI-Native Design for RAG & Chatbot Integration** ✅
- Semantic self-containment (FR-011, SC-008)
- Descriptive section headings for RAG retrieval (FR-012)
- Canonical definitions on first use (FR-013, SC-007)
- Factual questions answerable from 1-3 sections (FR-014, SC-009)

**VII. Definition & Rule Immutability** ✅
- Canonical definitions enforced across all modules (FR-009, SC-007)
- No contradictory redefinitions permitted
- Changes require explicit spec revision

### Quality Gates

Before content approval, MUST pass:
- ✅ Constitutional compliance (all 7 principles)
- ✅ Citation verification (all technical claims traceable)
- ✅ Definition consistency check (no contradictions)
- ✅ Semantic self-containment validation (RAG-readiness)
- ✅ Accessibility audit (WCAG 2.1 AA)

**Initial Assessment**: No constitutional violations. Textbook project structure aligns with all governance principles.

## Project Structure

### Documentation (this feature)

```text
specs/001-physical-ai-textbook/
├── plan.md              # This file (/sp.plan output)
├── spec.md              # Book specification
├── research.md          # Phase 0: Content structure and pedagogy research
├── data-model.md        # Phase 1: Content entities and metadata schema
├── quickstart.md        # Phase 1: Module authoring quickstart
├── contracts/           # Phase 1: Module/chapter templates and standards
│   ├── module-template.md
│   ├── chapter-template.md
│   └── definition-schema.md
├── checklists/
│   └── requirements.md  # Spec validation checklist (already created)
└── tasks.md             # Phase 2: /sp.tasks output (not created by /sp.plan)
```

### Source Code (repository root)

```text
docs/                    # Docusaurus content directory
├── intro.md             # Textbook introduction (landing page)
├── module-0/            # Module 0: Foundations of Physical AI
│   ├── index.md         # Module overview and learning objectives
│   ├── chapter-1.md     # Chapter 1: What is Physical AI?
│   ├── chapter-2.md     # Chapter 2: Embodiment Constraints
│   ├── chapter-3.md     # Chapter 3: Sensor-Action Loops
│   ├── chapter-4.md     # Chapter 4: Physical Grounding of Intelligence
│   └── diagrams/        # Mermaid diagrams for Module 0
├── module-1/            # Module 1: The Robotic Nervous System (ROS 2)
│   ├── index.md         # Module overview and learning objectives
│   ├── chapter-1.md     # Chapter 1: ROS 2 as Nervous System
│   ├── chapter-2.md     # Chapter 2: Nodes and Computational Units
│   ├── chapter-3.md     # Chapter 3: Topics and Information Flow
│   ├── chapter-4.md     # Chapter 4: Services and Synchronous Communication
│   ├── chapter-5.md     # Chapter 5: Actions and Feedback Loops
│   ├── chapter-6.md     # Chapter 6: DDS and Real-Time Constraints
│   └── diagrams/        # Mermaid diagrams for Module 1
└── glossary.md          # Canonical definitions (cross-referenced)

docusaurus.config.js     # Docusaurus configuration
sidebars.js              # Navigation sidebar structure
package.json             # Node.js dependencies (Docusaurus, plugins)
static/                  # Static assets (images, custom CSS)
└── img/                 # Image assets (<500KB per Constitution)

.specify/                # Spec-Kit Plus infrastructure
└── memory/
    └── constitution.md  # Constitution v1.0.0

history/                 # Prompt History Records
└── prompts/
    ├── constitution/
    └── 001-physical-ai-textbook/
```

**Structure Decision**: Docusaurus static documentation site with module-based organization. Content in `docs/` follows Constitutional module independence (Module 0, Module 1 as separate directories). Glossary provides canonical definition repository. Diagrams colocated with modules for maintainability. Follows standard Docusaurus project layout for compatibility with ecosystem plugins.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No constitutional violations detected. Complexity justification not required.

## Phase 0: Research & Content Architecture

### Research Questions

1. **Pedagogical Structure for Embodied Intelligence**: How to structure Module 0 to effectively convey embodiment constraints without hands-on labs?
2. **ROS 2 Conceptual Framework**: How to explain ROS 2 architecturally using biological nervous system analogies without implementation details?
3. **RAG-Friendly Content Design**: Best practices for semantic self-containment and chatbot-answerable chapter structure?
4. **Citation Standards for Robotics**: IEEE vs ACM vs APA for Physical AI domain? How to cite ROS 2 official docs vs research papers?
5. **Mermaid Diagram Patterns**: Effective diagram types for AI-physics coupling, ROS 2 communication patterns, control hierarchies?

### Research Outputs

Research findings documented in `research.md` will resolve:

- Module 0 chapter breakdown (4-6 chapters covering embodiment philosophy, constraints, sensor-action loops, physical grounding)
- Module 1 chapter breakdown (4-6 chapters covering ROS 2 as nervous system, nodes, topics, services, actions, DDS, real-time)
- Definition extraction format (structured YAML front matter or inline format for glossary generation)
- Mermaid diagram conventions (sequence diagrams for communication patterns, block diagrams for architecture, flowcharts for control logic)
- Citation format and tooling (Markdown footnotes vs BibTeX integration)

## Phase 1: Content Schema & Module Templates

### Data Model

Content entities documented in `data-model.md`:

**Module**
- ID (e.g., module-0, module-1)
- Title
- Learning objectives (3-5 per module)
- Prerequisites (explicit)
- Estimated read time
- Chapters (ordered list)

**Chapter**
- ID (e.g., module-0-chapter-1)
- Title
- Module parent reference
- Learning objectives (2-4 per chapter)
- Key terms (with canonical definitions)
- Sections (hierarchical)
- Diagrams (Mermaid source)
- Citations (references to bibliography)

**Definition**
- Term (unique canonical identifier)
- Formal definition (structured, extractable)
- Context (where first defined: module-X-chapter-Y)
- Related terms (cross-references)
- Synonyms (if any, with canonical term reference)

**Citation**
- ID (e.g., cite-ros2-design-paper)
- Type (paper, documentation, RFC, book)
- Authors
- Title
- Publication venue/URL
- DOI or stable link
- Date accessed (for web resources)

### Contracts & Templates

Generated in `contracts/`:

**Module Template** (`module-template.md`):
```markdown
# Module [N]: [Title]

**Prerequisites**: [List prerequisite modules or background knowledge]
**Learning Objectives**:
1. [Objective 1]
2. [Objective 2]
...

**Estimated Read Time**: [X-Y hours]

## Chapters

1. [Chapter 1 Title](./chapter-1.md)
2. [Chapter 2 Title](./chapter-2.md)
...

## Key Concepts Introduced

- **[Term 1]**: [One-sentence preview]
- **[Term 2]**: [One-sentence preview]
...

## Preview of Future Modules

[Optional: Brief forward references with explicit deferral notices]

---
*Constitution Compliance: Module independence ✅ | Scope lock ✅*
```

**Chapter Template** (`chapter-template.md`):
```markdown
# [Chapter Title]

**Module**: [Module N]
**Learning Objectives**:
1. [Objective 1]
2. [Objective 2]

## Prerequisites

[Explicit list of required prior knowledge or previous chapters]

## WHY: Motivation and Problem Context

[Explain why this concept/system exists, what problem it solves]

## WHAT: Conceptual Model

[Define the system/concept, key abstractions, architecture]

### Key Definitions

**[Term 1]** (canonical): [Formal, structured definition]

**[Term 2]** (canonical): [Formal, structured definition]

## HOW: Mechanisms and Design

[Explain how it works: algorithms, data flows, interactions]

### Diagrams

```mermaid
[Mermaid diagram illustrating architecture or flow]
```

## WHEN/WHERE: Use Cases and Tradeoffs

[When to use, alternatives, limitations, design choices]

## Summary

[Key takeaways, 3-5 bullet points]

## Further Reading

[Citations to primary sources, external resources]

---
*Constitution Compliance: Concept-first ✅ | Embodied intelligence perspective ✅ | Verifiable ✅*
```

**Definition Schema** (`definition-schema.md`):
```yaml
# Canonical Definition Format

term: "[Unique term identifier]"
definition: "[Formal, precise definition]"
context: "[module-X-chapter-Y where first defined]"
related_terms:
  - "[Related term 1]"
  - "[Related term 2]"
synonyms:
  - "[Synonym 1] (see: [canonical term])"
citations:
  - "[cite-id-1]"
  - "[cite-id-2]"

# Example:
term: "Physical AI"
definition: "Artificial intelligence systems whose computational processes are fundamentally constrained and shaped by embodiment in physical bodies that sense and act in the real world, subject to real-time, energy, and mechanical limitations."
context: "module-0-chapter-1"
related_terms:
  - "Embodied Intelligence"
  - "Robotic Control"
  - "Sensor-Action Loop"
synonyms:
  - "Embodied AI (see: Physical AI)"
citations:
  - "cite-brooks-intelligence-without-representation"
  - "cite-pfeifer-how-the-body-shapes-the-way-we-think"
```

### Quickstart Guide

`quickstart.md` provides module authoring workflow:

1. **Setup**: Clone repo, install Docusaurus dependencies (`npm install`)
2. **Create Module**: Use `module-template.md`, fill learning objectives and chapter list
3. **Author Chapters**: Use `chapter-template.md`, follow WHY→WHAT→HOW→WHEN structure
4. **Define Terms**: Extract canonical definitions using `definition-schema.md` format, add to `glossary.md`
5. **Add Diagrams**: Use Mermaid syntax, colocate in `module-X/diagrams/`
6. **Cite Sources**: Add citations with DOIs/stable URLs, verify all claims
7. **Review Compliance**: Check against Constitution (concept-first, semantic self-containment, no tutorials, verifiable)
8. **Preview**: Run `npm start` to preview locally
9. **Validate**: Run accessibility audit, definition consistency check

## Phase 2: Planning Complete

Implementation plan defines:
- ✅ Technical context (Docusaurus, Markdown, Mermaid, Git)
- ✅ Constitutional compliance (all 7 principles satisfied)
- ✅ Project structure (docs/ for content, contracts/ for templates)
- ✅ Research questions for Phase 0 (pedagogy, ROS 2 framework, RAG design, citations, diagrams)
- ✅ Data model for content entities (Module, Chapter, Definition, Citation)
- ✅ Contracts (module/chapter templates, definition schema)
- ✅ Quickstart guide for module authoring

**Next Steps**: Execute Phase 0 research, then generate `research.md`, `data-model.md`, `contracts/`, and `quickstart.md` artifacts. After Phase 1 completion, proceed to `/sp.tasks` for chapter development task breakdown.

---

*Constitution v1.0.0 Compliance Verified ✅*
