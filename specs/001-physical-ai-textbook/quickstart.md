# Quickstart: Module Authoring Workflow

**Textbook**: Physical AI & Humanoid Robotics
**Version**: 1.0.0
**Constitution**: v1.0.0
**Date**: 2025-12-25

This guide provides step-by-step instructions for authoring modules and chapters for the Physical AI textbook, ensuring Constitutional compliance and consistency.

---

## Prerequisites

Before authoring content, ensure you have:

- [ ] Read the [Constitution](./.specify/memory/constitution.md) (all 7 principles)
- [ ] Read the [Book Specification](./spec.md) (user stories, requirements, success criteria)
- [ ] Read this [Implementation Plan](./plan.md) (technical context, project structure)
- [ ] Reviewed [research.md](./research.md) (pedagogy decisions, ROS 2 framework)
- [ ] Reviewed [data-model.md](./data-model.md) (content entities schema)
- [ ] Installed Docusaurus v3 and dependencies (see Setup below)

---

## Setup

### 1. Clone Repository and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd <repository-name>

# Install Node.js dependencies
npm install

# Verify Docusaurus installation
npm run docusaurus -- --version
```

**Expected Output**: Docusaurus v3.x

### 2. Verify Project Structure

```bash
# Check docs directory structure
ls -la docs/

# Expected structure:
# docs/
# ├── intro.md
# ├── module-0/
# ├── module-1/
# └── glossary.md
```

### 3. Preview Site Locally

```bash
# Start development server
npm start

# Open browser to http://localhost:3000
# Hot reload enabled - changes reflect immediately
```

---

## Module Authoring Workflow

### Step 1: Create Module Directory and Index

1. **Copy Module Template**:
   ```bash
   cp specs/001-physical-ai-textbook/contracts/module-template.md docs/module-N/index.md
   ```

2. **Fill Module Metadata**:
   - Replace `[N]` with module number (0, 1, etc.)
   - Replace `[Module Title]` with full name (e.g., "Foundations of Physical AI")
   - List **3-5 learning objectives** (measurable, action verbs: explain, distinguish, analyze)
   - Declare **prerequisites** (background knowledge + previous modules)
   - Estimate **read time** (3-8 hours typical)

3. **Plan Chapter Breakdown**:
   - List 4-6 chapters (see [research.md](./research.md) for Module 0/1 structures)
   - Write one-sentence descriptions for each chapter
   - Ensure progression follows WHY → WHAT → HOW → WHEN at module level

**Example** (Module 0):
```markdown
# Module 0: Foundations of Physical AI

**Prerequisites**: Undergraduate machine learning, linear algebra

**Learning Objectives**:
1. Distinguish Physical AI from digital AI in terms of embodiment constraints
2. Explain how real-time, energy, and mechanical limits shape robotic intelligence
3. Analyze sensor-action loops and their role in embodied cognition

**Estimated Read Time**: 3-5 hours

## Chapters

1. **What is Physical AI?** — Defines Physical AI and contrasts with digital AI
2. **Embodiment Constraints** — Real-time, energy, mechanical limitations
3. **Sensor-Action Loops** — Perception-action coupling in physical systems
4. **Physical Grounding of Intelligence** — Case studies and synthesis
```

---

### Step 2: Author Chapters

For each chapter in the module:

#### 2.1 Copy Chapter Template

```bash
cp specs/001-physical-ai-textbook/contracts/chapter-template.md docs/module-N/chapter-M.md
```

Replace `N` with module number, `M` with chapter number.

#### 2.2 Fill Chapter Structure

Follow the **WHY → WHAT → HOW → WHEN** template structure:

**WHY: Motivation and Problem Context**
- What problem does this solve?
- Why is it important for Physical AI?
- How does physical embodiment create the need for this?

**WHAT: Conceptual Model**
- Define the system/concept
- Key abstractions and architecture
- **Key Definitions** (canonical, formal)

**HOW: Mechanisms and Design**
- How does the system work internally?
- Algorithms, data flows, interaction patterns
- Physical constraints and tradeoffs

**WHEN/WHERE: Use Cases and Tradeoffs**
- When to use this vs. alternatives?
- Limitations and failure modes
- Design choices reflecting embodiment

#### 2.3 Define Key Terms Canonically

When introducing a **new term** for the first time:

```markdown
**Physical AI** (canonical): Artificial intelligence systems whose computational processes are fundamentally constrained and shaped by embodiment in physical bodies that sense and act in the real world, subject to real-time, energy, and mechanical limitations. [1, 2]
```

**Rules**:
- Use **(canonical)** label for first definition
- Match YAML `definition` field in glossary exactly
- Include inline citations [1, 2] matching BibTeX

When **referencing** a term defined earlier:

```markdown
**Physical AI** (see [Module 0, Chapter 1](#module-0-chapter-1))
```

**Never redefine** a term—always reference the canonical definition.

#### 2.4 Add Diagrams (Mermaid)

Use Mermaid for all diagrams (text-based, version-controllable):

```markdown
```mermaid
graph TB
    Sensors[Sensors] --> Perception[Perception Node]
    Perception --> Planning[Planning Node]
    Planning --> Control[Control Node]
    Control --> Actuators[Actuators]
    Actuators -.->|Physical Feedback| Sensors
```

**Figure 1**: Sensor-action loop in a Physical AI system, showing closed-loop feedback from actuators to sensors constrained by physical embodiment.
```

**Diagram Types**:
- **Block diagrams** (`graph TB`): Architecture, system decomposition
- **Sequence diagrams** (`sequenceDiagram`): ROS 2 communication patterns
- **Flowcharts** (`flowchart TD`): Control logic, decision trees

**Accessibility Requirement**: Always include:
1. Descriptive figure caption
2. Alt text explanation (in caption or separate `**Alt text:**` line)

#### 2.5 Cite Primary Sources

Add citations in **IEEE format** using BibTeX:

1. **Add entry to `bibliography.bib`**:
   ```bibtex
   @article{brooks1991intelligence,
     author = {Brooks, Rodney A.},
     title = {Intelligence without representation},
     journal = {Artificial Intelligence},
     volume = {47},
     number = {1-3},
     pages = {139--159},
     year = {1991},
     doi = {10.1016/0004-3702(91)90053-M}
   }
   ```

2. **Reference in chapter**:
   ```markdown
   [1] R. A. Brooks, "Intelligence without representation," *Artificial Intelligence*, vol. 47, no. 1-3, pp. 139-159, 1991. DOI: 10.1016/0004-3702(91)90053-M
   ```

3. **Inline citations**:
   ```markdown
   Brooks argued that intelligence emerges from embodied interaction [1].
   ```

**Citation Rules**:
- All technical claims MUST be verifiable (Constitution Principle V)
- Prefer DOIs for long-term link stability
- Include access dates for web resources

---

### Step 3: Update Glossary

For every **canonical definition** introduced in a chapter:

1. **Open `docs/glossary.md`**

2. **Add YAML entry** using [definition-schema.md](./contracts/definition-schema.md):

```yaml
---
term: physical-ai
display_term: "Physical AI"
definition: "Artificial intelligence systems whose computational processes are fundamentally constrained and shaped by embodiment in physical bodies that sense and act in the real world, subject to real-time, energy, and mechanical limitations."
context: module-0-chapter-1
related_terms:
  - embodied-intelligence
  - robotic-control
  - sensor-action-loop
synonyms:
  - "Embodied AI (see: physical-ai)"
citations:
  - cite-brooks-intelligence-without-representation
  - cite-pfeifer-how-the-body-shapes-the-way-we-think
usage_notes: "Distinguish from 'digital AI' (purely computational systems) and 'AI for robotics' (digital AI applied to robot tasks without embodiment perspective)."
---
```

3. **Add glossary entry text**:

```markdown
### Physical AI

**Definition**: Artificial intelligence systems whose computational processes are fundamentally constrained and shaped by embodiment in physical bodies that sense and act in the real world, subject to real-time, energy, and mechanical limitations.

**Context**: First defined in [Module 0, Chapter 1](./module-0/chapter-1.md#canonical-definitions)

**Related Concepts**: [Embodied Intelligence](#embodied-intelligence), [Robotic Control](#robotic-control), [Sensor-Action Loop](#sensor-action-loop)

**Usage Notes**: Distinguish from "digital AI" (purely computational systems like GPT, AlphaGo) and "AI for robotics" (applying digital AI to robot tasks without embodiment perspective). Physical AI treats embodiment as fundamental constraint, not an afterthought.

**References**: [1, 2]
```

---

## Constitutional Compliance Checklist

Before submitting a module or chapter for review, verify:

### Principle I: Scope Lock & Phase Discipline

- [ ] Content is within Hackathon I scope (Modules 0-1 only)
- [ ] No detailed development of deferred modules (Gazebo, Isaac, VLA)
- [ ] Forward references include explicit "Deferred to Module X" notices

### Principle II: Module Independence & Extensibility

- [ ] Module is independently readable without requiring future modules
- [ ] Prerequisites explicitly declared (previous modules or background knowledge)
- [ ] No backward-incompatible changes to previous modules

### Principle III: Concept-First Pedagogical Model

- [ ] Chapter follows WHY → WHAT → HOW → WHEN structure
- [ ] No step-by-step installation guides or tutorials
- [ ] External hands-on resources linked (not embedded)
- [ ] System-level explanations before implementation details

### Principle IV: Embodied Intelligence Perspective

- [ ] Software abstractions explained via physical constraints (latency, energy, mechanics)
- [ ] ROS 2 concepts framed in terms of embodied systems (not just middleware)
- [ ] AI-physics coupling addressed where relevant

### Principle V: Academic Neutrality & Verifiability

- [ ] All technical claims have verifiable citations (no hallucinated APIs/commands)
- [ ] Citations include DOIs or stable URLs with access dates
- [ ] Neutral tone (no marketing language, hype, or superlatives)
- [ ] Uncertain information flagged with [NEEDS VERIFICATION]

### Principle VI: AI-Native Design for RAG & Chatbot Integration

- [ ] Section headings are descriptive (not "Introduction", "Challenges")
- [ ] No orphaned pronouns ("this", "it" without clear antecedent in same paragraph)
- [ ] Canonical definitions have YAML front matter in glossary
- [ ] Factual questions answerable from 1-3 sections (no cross-chapter assembly)

### Principle VII: Definition & Rule Immutability

- [ ] All key terms defined exactly once (canonical definition)
- [ ] Subsequent uses reference canonical definition (no redefinitions)
- [ ] Glossary updated with YAML schema for all new terms
- [ ] No contradictory definitions

### Performance & Accessibility (Constitution)

- [ ] All diagrams have descriptive alt text (WCAG 2.1 AA)
- [ ] Headings follow semantic hierarchy (no skipped levels: h1 → h2 → h3, not h1 → h3)
- [ ] Images <500KB (optimize if needed)
- [ ] Code blocks have syntax highlighting and are copy-friendly

---

## Preview and Validation

### Preview Locally

```bash
# Start dev server
npm start

# Open http://localhost:3000
# Navigate to your module/chapter
# Verify:
# - Headings render correctly
# - Mermaid diagrams display
# - Links work
# - Math notation renders (if using LaTeX)
```

### Run Validation Checks (Future Tooling)

```bash
# Definition consistency check
npm run validate:definitions

# Citation verification (check DOI validity, link rot)
npm run validate:citations

# Constitutional compliance audit
npm run validate:constitution

# Accessibility audit (WCAG 2.1 AA)
npm run validate:accessibility
```

*(Note: Validation scripts to be implemented in future iterations)*

---

## Build and Deploy

### Build Static Site

```bash
# Production build
npm run build

# Output: build/ directory with static HTML/CSS/JS
# Verify build completes without errors
```

### Deploy (Future)

```bash
# Deploy to GitHub Pages, Netlify, or Vercel
npm run deploy
```

---

## Troubleshooting

### Mermaid Diagram Not Rendering

- **Check syntax**: Validate Mermaid syntax at https://mermaid.live/
- **Plugin installed**: Verify `@docusaurus/theme-mermaid` in `package.json`
- **Config enabled**: Check `docusaurus.config.js` has `mermaid` theme

### Math Notation Not Rendering

- **LaTeX syntax**: Use `$...$` for inline, `$$...$$` for block equations
- **Plugin installed**: Verify KaTeX or MathJax plugin in `package.json`

### Link Broken

- **Relative paths**: Use `./module-0/chapter-1.md` from docs root
- **Anchors**: Use kebab-case (e.g., `#canonical-definitions` not `#Canonical Definitions`)

### Definition Not in Glossary

- **YAML format**: Verify YAML front matter in `glossary.md` matches schema
- **Term ID**: Ensure `term` field uses kebab-case (e.g., `physical-ai`)

---

## Quick Reference

### File Paths

- **Module index**: `docs/module-N/index.md`
- **Chapter**: `docs/module-N/chapter-M.md`
- **Glossary**: `docs/glossary.md`
- **Bibliography**: `bibliography.bib`
- **Templates**: `specs/001-physical-ai-textbook/contracts/`

### Commands

- **Start dev server**: `npm start`
- **Build production**: `npm run build`
- **Preview build**: `npm run serve`

### Resources

- **Constitution**: `.specify/memory/constitution.md`
- **Spec**: `specs/001-physical-ai-textbook/spec.md`
- **Research findings**: `specs/001-physical-ai-textbook/research.md`
- **Data model**: `specs/001-physical-ai-textbook/data-model.md`
- **Mermaid docs**: https://mermaid.js.org/
- **Docusaurus docs**: https://docusaurus.io/

---

## Next Steps

After completing a module:

1. **Self-review** using Constitutional Compliance Checklist
2. **Peer review** (if working in a team)
3. **Validation** (run automated checks when available)
4. **Commit** changes to feature branch (`001-physical-ai-textbook`)
5. **Update `plan.md`** if design decisions changed during implementation
6. **Proceed to `/sp.tasks`** to generate chapter development tasks

---

*Quickstart Version: 1.0.0 | Constitution Compliance: ✅*
