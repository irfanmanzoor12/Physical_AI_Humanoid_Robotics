# Chapter Authoring Checklist

**Purpose**: Enforce Constitutional compliance for EVERY chapter before marking as complete
**Scope**: Mandatory for ALL chapters in Modules 0-1
**Usage**: Complete this checklist before submitting chapter for review

---

## Pre-Writing Setup

- [ ] **Copy chapter template** from `specs/001-physical-ai-textbook/contracts/chapter-template.md`
- [ ] **Add YAML front matter** following `authoring-guidelines/metadata-schema.md`
- [ ] **Verify chapter ID** matches filename and is unique
- [ ] **Identify canonical definitions** you will introduce (check glossary first)

---

## Content Structure (Constitutional Principle III: Concept-First Pedagogy)

### WHY Section
- [ ] **Problem context** clearly stated (1-2 paragraphs)
- [ ] **Motivation** explains why this concept matters for Physical AI
- [ ] **Physical embodiment** connection explicit (not just abstract AI)
- [ ] **No implementation details** (no installation steps, no version numbers)

### WHAT Section
- [ ] **Conceptual model** introduced before mechanisms
- [ ] **System-level explanation** (architecture, not implementation)
- [ ] **Canonical definitions** use `(canonical)` label for first occurrences
- [ ] **Definitions added to glossary** with YAML schema

### HOW Section
- [ ] **Mechanisms explained conceptually** (algorithms described, not coded)
- [ ] **Physical constraints** shape the design (latency, energy, mechanics)
- [ ] **No code snippets** unless illustrating concept (not tutorial)
- [ ] **No command-line instructions** (no `apt-get install`, `rosrun`, etc.)

### WHEN/WHERE Section
- [ ] **Use cases** contrast alternatives (when to use X vs Y)
- [ ] **Tradeoffs** analyzed (optimality vs latency, etc.)
- [ ] **Design choices** traced to embodiment constraints
- [ ] **No step-by-step tutorials** (link to external hands-on resources instead)

---

## Definitions & Glossary (Constitutional Principle VII: Definition Immutability)

- [ ] **No redefinitions** - search glossary before defining any term
- [ ] **Canonical label** used for first definition: `**Term** (canonical): definition`
- [ ] **Cross-references** for subsequent uses: `**Term** (see Module X, Chapter Y)`
- [ ] **Glossary updated** with YAML front matter for each new canonical term
- [ ] **Inline citations** included in canonical definitions `[1, 2]`
- [ ] **No contradictions** with existing definitions

---

## Citations & References (Constitutional Principle V: Academic Neutrality & Verifiability)

- [ ] **All technical claims cited** (latency requirements, system architectures, performance data)
- [ ] **IEEE format** used for all citations
- [ ] **bibliography.bib** contains all cited works
- [ ] **In-text citations** use bracketed numbers `[1]`
- [ ] **References section** at end of chapter lists all cited works
- [ ] **DOIs verified** (or URLs with access dates for web resources)
- [ ] **No hallucinated citations** (no "et al." without full BibTeX entry)
- [ ] **Neutral tone** (no marketing language, hype, or superlatives)

---

## Diagrams & Figures (Constitutional Principle VI: AI-Native Design)

- [ ] **Mermaid diagrams** used for all architecture/flow diagrams (not PNG/JPG)
- [ ] **Figure numbers** sequential within chapter (Figure 1, Figure 2, ...)
- [ ] **Descriptive captions** explain significance (not just "The system")
- [ ] **Alt text provided** (in caption or separately) for accessibility
- [ ] **Text readable** (≥14px font, high contrast)
- [ ] **Color NOT sole indicator** (use labels/patterns too)
- [ ] **Cross-referenced in text** ("see Figure 1", "as shown in Figure 2")

---

## Metadata & Navigation (Constitutional Principle VI: AI-Native Design)

- [ ] **YAML front matter** complete with all required fields
- [ ] **Keywords** use canonical term IDs (kebab-case from glossary)
- [ ] **Learning objectives** use action verbs (distinguish, explain, analyze)
- [ ] **Description** is 1-sentence summary (80-120 characters)
- [ ] **Chapter type** correctly set (conceptual/architectural/case-study/synthesis)
- [ ] **Estimated read time** calculated (200-250 words/min + diagram time)

---

## Semantic Self-Containment (Constitutional Principle VI: AI-Native Design)

- [ ] **Section headings descriptive** (not "Introduction", "Challenges", "Benefits")
- [ ] **No orphaned pronouns** ("this", "it" without clear antecedent in same paragraph)
- [ ] **Factual questions answerable** from 1-3 sections (no cross-chapter assembly needed)
- [ ] **Each section self-contained** (can be read independently in RAG context)
- [ ] **Terms defined** before use (or cross-referenced to earlier definition)

---

## Scope & Constitutional Compliance

### Scope Lock (Constitutional Principle I)
- [ ] **Within Modules 0-1 only** (no Gazebo, Isaac, VLA content)
- [ ] **Forward references flagged** with "Deferred to Module X" if mentioning future topics
- [ ] **No scope creep** to advanced topics (multi-agent, sim2real, etc.)

### Module Independence (Constitutional Principle II)
- [ ] **Prerequisite modules** explicitly listed if chapter depends on earlier modules
- [ ] **No forward dependencies** (no "we will see in Chapter X+1...")
- [ ] **Self-contained** within module context

### Embodied Intelligence Perspective (Constitutional Principle IV)
- [ ] **Physical constraints** drive architectural choices
- [ ] **AI-physics coupling** treated as first-class concern
- [ ] **Not just digital AI applied to robots** (embodiment is fundamental, not afterthought)
- [ ] **Software abstractions** explained via physical limitations

---

## Accessibility (Constitutional Requirements)

- [ ] **Headings hierarchical** (h2 → h3 → h4, no skipped levels)
- [ ] **All diagrams** have alt text
- [ ] **Color contrast sufficient** (text readable in grayscale)
- [ ] **Code blocks** have syntax highlighting and language labels
- [ ] **Links descriptive** (not "click here")

---

## Quality Gates (Before Marking Chapter Complete)

### Content Quality
- [ ] **Concept-first** (WHY → WHAT → HOW → WHEN) structure followed
- [ ] **No tutorial drift** (no installation guides, no commands)
- [ ] **Embodiment central** (not generic AI content)
- [ ] **Neutral, academic tone** throughout

### Technical Accuracy
- [ ] **All claims verifiable** via citations
- [ ] **No hallucinated APIs** or version numbers
- [ ] **No uncertain information** (or flagged with [NEEDS VERIFICATION])
- [ ] **Definitions consistent** with glossary

### AI-Native Design
- [ ] **RAG-friendly** (semantic self-containment, descriptive headings)
- [ ] **Canonical definitions** in YAML schema
- [ ] **Metadata complete** for personalization/translation support

### Files Updated
- [ ] **Chapter file** written and reviewed
- [ ] **Glossary** updated with new canonical definitions
- [ ] **bibliography.bib** updated with new citations
- [ ] **Sidebar** (sidebars.ts) includes new chapter in correct order

---

## Common Failure Modes (Avoid These)

### ❌ Tutorial Drift
```markdown
## Installing ROS 2

Run the following commands:
```bash
sudo apt-get update
sudo apt-get install ros-humble-desktop
```
```

**Problem**: Installation guide violates concept-first pedagogy

### ✅ Correct
```markdown
## ROS 2 as Infrastructure

ROS 2 provides a distributed middleware layer enabling nodes to communicate via topics, services, and actions. The publish-subscribe architecture [1] decouples sensor processing from control logic...

**Hands-on**: For installation and tutorials, see [Official ROS 2 Documentation](https://docs.ros.org/en/humble/).
```

---

### ❌ Redefinition
```markdown
**Physical AI** means AI in robots with physical bodies.
```

**Problem**: Term already defined in Chapter 1 with different wording

### ✅ Correct
```markdown
**Physical AI** (see [Module 0, Chapter 1](./chapter-1.md#canonical-definitions)) systems must contend with...
```

---

### ❌ Vague Heading
```markdown
## Challenges

There are several issues with real-time systems...
```

**Problem**: Heading not descriptive, "issues" is vague

### ✅ Correct
```markdown
## Real-Time Latency Constraints in Physical AI

Real-time systems require responses within strict millisecond-scale deadlines determined by physical process dynamics [3]...
```

---

### ❌ Orphaned Pronoun
```markdown
The sensor-action loop is fundamental to Physical AI. This shapes how we design robotic systems.
```

**Problem**: "This" unclear (loop itself? fundamentalness? both?)

### ✅ Correct
```markdown
The sensor-action loop is fundamental to Physical AI. **This continuous feedback cycle** shapes how we design robotic systems.
```

---

## Enforcement

**Self-Review**: Author completes checklist before marking chapter complete

**Peer Review** (if team): Second author verifies Constitutional compliance

**Automated Checks** (Phase 7): Scripts validate metadata, citations, definitions

---

## Quick Reference Card (Printable Summary)

```
CHAPTER AUTHORING QUICK CHECKLIST
─────────────────────────────────────────────
✓ WHY → WHAT → HOW → WHEN structure
✓ No installation guides or commands
✓ Canonical definitions use (canonical) label
✓ Glossary updated with YAML for new terms
✓ All claims cited (IEEE format)
✓ Mermaid diagrams with descriptive captions
✓ YAML front matter complete
✓ No orphaned pronouns
✓ Descriptive section headings
✓ Embodiment perspective central
✓ Scope limited to Modules 0-1
✓ No redefinitions
─────────────────────────────────────────────
BEFORE COMMIT:
✓ Chapter file written
✓ Glossary updated
✓ bibliography.bib updated
✓ Constitutional checklist complete
─────────────────────────────────────────────
```

---

**Version**: 1.0.0
**Last Updated**: 2025-12-26
**Status**: Foundational (Phase 2 - BLOCKING)
**Apply to**: ALL chapters before marking complete
