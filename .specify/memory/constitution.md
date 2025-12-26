# Physical AI & Humanoid Robotics Textbook Constitution

<!--
SYNC IMPACT REPORT
==================
Version Change: N/A → 1.0.0 (Initial Constitution)
Rationale: First constitutional document establishing governance for AI-native textbook project

Modified Principles: None (initial creation)
Added Sections:
  - Authority Hierarchy
  - Scope Management & Extensibility
  - Content Quality Standards
  - AI-Native Design Principles
  - Definition & Terminology Discipline
  - Change Control & Governance

Templates Requiring Updates:
  ✅ .specify/templates/spec-template.md - Reviewed, compatible with textbook module specifications
  ✅ .specify/templates/plan-template.md - Reviewed, compatible with module/chapter planning
  ✅ .specify/templates/tasks-template.md - Reviewed, compatible with content development tasks

Follow-up TODOs: None
==================
-->

## Authority Hierarchy

This Constitution establishes the authoritative hierarchy for all project artifacts and decisions. Lower-level artifacts **MUST NEVER** contradict higher-level ones.

**Hierarchy** (highest to lowest authority):

1. **Constitution** (this document) — Project-wide immutable quality standards
2. **Book Specification** — Overall textbook scope, structure, pedagogy
3. **Module Specification** — Module-level learning goals, chapter organization
4. **Chapter Specification** — Chapter-level objectives, content boundaries
5. **Content Implementation** — Actual markdown, code examples, diagrams

**Enforcement Rules:**

- Any conflict between levels is resolved in favor of the higher authority
- Changes to higher-level artifacts require review of all dependent lower-level artifacts
- Constitutional violations at any level constitute a blocking defect
- Spec revisions require explicit version increments and change justification

**Rationale:** Prevents scope creep, conflicting requirements, and architectural drift across a multi-phase, multi-agent authoring process.

---

## Core Principles

### I. Scope Lock & Phase Discipline

**Hackathon I Scope (IMMUTABLE during Hackathon I):**
- Module 0: Foundations of Physical AI
- Module 1: The Robotic Nervous System (ROS 2)

**Deferred Topics (PROHIBITED from development in Hackathon I):**
- Module 2: Simulation & Digital Twins (Gazebo, Isaac)
- Module 3: Vision-Language-Action Models (VLA)
- Module 4: Advanced topics (multi-agent systems, sim2real, etc.)

**Rules:**
- Deferred modules **MAY** be mentioned conceptually for context
- Deferred modules **MUST NOT** have chapters written, code examples developed, or detailed explanations provided
- Scope expansion during active development is **PROHIBITED**
- Phase transitions require explicit constitutional review

**Rationale:** Hackathon time constraints demand ruthless prioritization. Scope lock prevents "just one more thing" syndrome and ensures deliverable quality over quantity.

---

### II. Module Independence & Extensibility

**Module Design Requirements:**
- Each module **MUST** be independently readable and testable
- No module **MAY** depend on future modules for core comprehension
- Forward references to future modules **MAY** be included as "Preview" sections with explicit deferral notices
- Prerequisite modules **MUST** be explicitly declared

**Extensibility Contract:**
- Hackathon II extensions **MUST** add new module specifications without modifying existing modules
- Bug fixes and clarifications to existing modules **MAY** be made
- Architectural changes to existing modules require constitutional amendment

**Rationale:** Enables parallel development by multiple agents, allows incremental publication, and supports long-term maintainability without breaking reader expectations.

---

### III. Concept-First Pedagogical Model

**Mandatory Explanation Sequence:**
1. **WHY** the system/concept exists (problem it solves, physical/engineering constraints)
2. **WHAT** the system is (conceptual model, architecture, key abstractions)
3. **HOW** it works (mechanisms, algorithms, data flows)
4. **WHEN/WHERE** to use it (use cases, tradeoffs, alternatives)

**Prohibited Content:**
- Step-by-step installation tutorials (link to official docs instead)
- Copy-paste command sequences without conceptual grounding
- "How-to" recipes without explaining underlying principles
- Tool-specific walkthroughs that become obsolete quickly

**Required Content:**
- System-level architectural explanations
- First-principles reasoning for design choices
- Physical/mathematical foundations where applicable
- Comparison of alternatives with explicit tradeoffs

**Rationale:** Tutorials become outdated; concepts endure. This book teaches engineers to reason about robotic systems, not just follow recipes.

---

### IV. Embodied Intelligence Perspective (NON-NEGOTIABLE)

**Core Tenet:** Intelligence in robotics is fundamentally constrained by physical embodiment. Software cannot be understood separately from the bodies that execute it.

**Mandatory Treatment:**
- Explain software abstractions in terms of physical constraints (latency, sensor noise, actuation limits)
- Treat AI-physics coupling as first-class concern (not an afterthought)
- Discuss how body morphology shapes control strategies and learning
- Connect computational concepts to energy budgets, mechanical constraints, real-time requirements

**Examples:**
- ROS 2 message passing → explained in terms of real-time sensor-to-actuator latency requirements
- Inverse kinematics → explained in terms of joint limits, singularities, workspace reachability
- Simulation fidelity → explained in terms of sim2real transfer gaps and physical validation

**Rationale:** Physical AI is not "AI applied to robots"—it is intelligence emerging from the coupling of computation and embodiment. This perspective distinguishes our textbook from pure CS or pure robotics treatments.

---

### V. Academic Neutrality & Verifiability

**Writing Standards:**
- Neutral, objective tone (avoid marketing language, hype, superlatives)
- Claims **MUST** be verifiable (cite papers, official docs, open-source implementations)
- No hallucinated APIs, commands, version numbers, or technical details
- Uncertain information **MUST** be flagged with `[NEEDS VERIFICATION: reason]`

**Prohibited Practices:**
- Inventing function signatures or API contracts not documented in official sources
- Claiming capabilities without citation (e.g., "ROS 2 is 10x faster than ROS 1" without benchmarks)
- Using promotional language ("revolutionary," "game-changing," "best-in-class")
- Presenting opinions as facts without explicit attribution

**Required Practices:**
- Cite primary sources (papers, official documentation, RFCs)
- Use "some implementations," "typically," "common approaches" when generalization is uncertain
- Provide version numbers and date context for evolving tools
- Include "Limitations" or "Tradeoffs" subsections for major concepts

**Rationale:** Academic credibility requires rigor. AI-generated content is prone to hallucination; strict verification discipline is essential for trustworthy technical education.

---

### VI. AI-Native Design for RAG & Chatbot Integration

**Content Structure Requirements:**
- Chapters **MUST** be semantically self-contained (no orphaned pronouns, unclear "this," "that" references)
- Definitions **MUST** be precise, formal, and reusable by AI retrieval systems
- Section headings **MUST** be descriptive (not clever/ambiguous)
- Code examples **MUST** include inline comments explaining purpose

**RAG-Friendly Practices:**
- Key terms **MUST** be defined on first use with formal definitions in structured format
- Use consistent terminology (no synonyms for same concept across chapters)
- Include explicit "Prerequisites" and "Related Concepts" sections for knowledge graph construction
- Use semantic HTML/Markdown (headings, lists, code blocks) consistently

**Chatbot-Answerable Criteria:**
- Factual questions should be answerable by retrieving 1-3 sections
- "How does X work?" questions should be answerable without cross-chapter assembly
- Definitions should be extractable verbatim for Q&A responses

**Rationale:** This textbook is designed for AI augmentation from the start. RAG chatbots and sub-agents require content structured for machine retrieval, not just human reading.

---

### VII. Definition & Rule Immutability

**Definition Discipline:**
- Once a term is formally defined in a chapter, that definition is **canonical** for the entire book
- Subsequent uses **MUST NOT** redefine or contradict the canonical definition
- Synonyms or alternative framings **MAY** be provided but **MUST** explicitly reference the canonical definition
- Changes to definitions require:
  1. Explicit spec revision proposing the change
  2. Review of all dependent chapters for consistency
  3. Version increment of affected module specification

**Rule Uniqueness:**
- Quality rules, standards, or best practices **MUST NOT** be duplicated with different wording
- If a rule appears in multiple contexts, use cross-references rather than restating
- Contradictory rules are a constitutional violation

**Rationale:** Consistency is essential for RAG retrieval and reader trust. Definitional drift creates confusion and undermines the textbook's authority.

---

## AI-Native Extensibility Standards

This Constitution **ALLOWS** (but does not require in Hackathon I) the following AI-native features:

### Reusable Intelligence (Claude Sub-Agents)
- Module-specific expert sub-agents may be defined in future phases
- Sub-agents **MUST** adhere to the same quality standards as primary authoring agents
- Sub-agent specifications **MUST** be versioned and immutable once deployed

### RAG Chatbot Integration (Hackathon II Bonus)
- Content **MUST** remain chatbot-compatible (see Principle VI)
- Chatbot responses **MUST** cite source sections (chapter + heading)
- Chatbot training **MUST NOT** introduce definitions contradicting book content

### Personalization & Translation (Future Extensions)
- Personalized learning paths **MAY** reorder content but **MUST NOT** alter technical facts
- Translations **MUST** preserve technical precision (no localization of domain terms like "ROS 2 node")
- Accessibility enhancements (alt text, audio descriptions) are encouraged

**Non-Negotiable Constraint:** Bonus features **MUST NOT** weaken core content quality, verifiability, or definitional consistency.

---

## Change Control & Governance

### Constitutional Amendment Process

**Trigger Conditions:**
- Backward-incompatible governance changes (e.g., removing a core principle)
- Addition of new mandatory principles affecting all modules
- Scope expansion to new content domains (e.g., adding hardware design modules)

**Amendment Procedure:**
1. Propose change with explicit rationale and impact analysis
2. Review all dependent templates (spec, plan, tasks, commands)
3. Version increment (MAJOR for breaking changes, MINOR for additions)
4. Update Sync Impact Report (top of this document)
5. Propagate changes to affected templates and existing specs

**Prohibited Amendments During Active Development:**
- Scope expansion during hackathon execution
- Retroactive changes to completed module specifications
- Principle removals that invalidate existing content

### Versioning Policy

**Semantic Versioning (MAJOR.MINOR.PATCH):**
- **MAJOR:** Backward-incompatible principle changes, scope redefinitions
- **MINOR:** New principles added, section expansions, new mandatory requirements
- **PATCH:** Clarifications, typo fixes, wording improvements without semantic changes

**Version Authority:** Constitutional version supersedes all other artifact versions. Specs, plans, and tasks **MUST** reference the constitutional version they comply with.

### Compliance Review

**Mandatory Checkpoints:**
- Before module specification approval
- Before chapter specification approval
- Before content merges to main branch
- Before hackathon phase transitions

**Review Criteria:**
- Authority hierarchy respected (no lower-level contradictions)
- Scope lock enforced (no out-of-phase content)
- Quality principles satisfied (concept-first, verifiability, AI-native structure)
- Definition discipline maintained (no redefinitions, no contradictory rules)

**Violation Handling:**
- Blocking violations **MUST** be fixed before approval
- Non-blocking suggestions **MAY** be deferred to refinement phases
- Pattern violations (repeated issues) trigger constitutional review

---

## Project-Specific Constraints

### Technology Stack

**Required:**
- Docusaurus for content rendering
- Markdown for primary content authoring
- Git for version control and collaboration

**Allowed (with justification):**
- React components for interactive visualizations (if pedagogically essential)
- Mermaid diagrams for architecture illustrations
- LaTeX for mathematical notation (rendered via KaTeX/MathJax)

**Prohibited (without constitutional amendment):**
- Proprietary content formats
- External dependencies requiring paid licenses
- Content requiring specific OS/hardware to render

### Performance & Accessibility

**Performance Budget:**
- Page load time: <3 seconds on 3G connection
- Image sizes: <500KB per image (unless essential high-res diagram)
- JavaScript bundle: <200KB per page

**Accessibility Standards:**
- WCAG 2.1 Level AA compliance
- All images **MUST** have descriptive alt text
- Code examples **MUST** have syntax highlighting and copy functionality
- Headings **MUST** follow semantic hierarchy (no skipped levels)

**Rationale:** Global audience may have limited bandwidth. Accessibility is non-negotiable for inclusive education.

---

## Governance

### Enforcement & Compliance

**All work in this repository MUST:**
1. Respect the Authority Hierarchy (Constitution > Book Spec > Module Spec > Chapter Spec > Content)
2. Adhere to Scope Lock during Hackathon I (Modules 0-1 only)
3. Follow Concept-First pedagogical model (WHY before HOW)
4. Maintain Embodied Intelligence perspective (AI-physics coupling)
5. Ensure Academic Neutrality & Verifiability (no hallucinations, cite sources)
6. Support AI-Native Design (RAG-friendly, chatbot-answerable)
7. Preserve Definition Immutability (canonical definitions, no contradictions)

**Complexity Justification:**
Any deviation from simplicity principles (e.g., introducing new tools, frameworks, or architectural patterns) **MUST** be justified in the `plan.md` Complexity Tracking section with:
- Why the complexity is necessary
- What simpler alternative was considered
- Why the simpler alternative is insufficient

**Runtime Development Guidance:**
Agents and developers **MUST** consult `CLAUDE.md` for execution workflows, PHR creation requirements, and ADR suggestion triggers.

### Artifact Synchronization

**Template Dependencies:**
- `.specify/templates/spec-template.md` → Defines module/chapter specification format
- `.specify/templates/plan-template.md` → Defines architectural planning format
- `.specify/templates/tasks-template.md` → Defines content development task format

**Synchronization Requirement:** Constitutional changes **MUST** trigger review and update of dependent templates to maintain consistency.

### Version & Dates

**Version**: 1.0.0
**Ratified**: 2025-12-25
**Last Amended**: 2025-12-25
