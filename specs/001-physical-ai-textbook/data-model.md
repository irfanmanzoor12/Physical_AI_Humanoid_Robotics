# Data Model: Physical AI & Humanoid Robotics Textbook

**Feature**: Physical AI & Humanoid Robotics Textbook
**Date**: 2025-12-25
**Phase**: 1 (Design & Contracts)

## Content Entities

### Module

**Purpose**: Top-level organizational unit containing related chapters

**Attributes**:
- `id` (string, unique): Kebab-case identifier (e.g., `module-0`, `module-1`)
- `number` (integer): Ordinal number for display (0, 1, 2, ...)
- `title` (string): Full module name (e.g., "Foundations of Physical AI")
- `description` (string): 2-3 sentence overview
- `prerequisites` (array of strings): Required prior knowledge or previous modules
- `learning_objectives` (array of strings): 3-5 measurable outcomes
- `estimated_read_time` (string): Range in hours (e.g., "3-5 hours")
- `chapters` (array of Chapter references): Ordered list of child chapters
- `key_concepts` (array of strings): Terms introduced (links to definitions)
- `status` (enum): `draft`, `in_review`, `published`

**Relationships**:
- Contains: Chapter (one-to-many)
- References: Definition (many-to-many via `key_concepts`)

**Example**:
```yaml
id: module-0
number: 0
title: "Foundations of Physical AI"
description: "Introduces embodied intelligence, explaining how physical constraints shape AI systems differently than purely digital environments."
prerequisites:
  - "Undergraduate machine learning (neural networks, supervised learning)"
  - "Linear algebra and calculus"
learning_objectives:
  - "Distinguish Physical AI from digital AI in terms of embodiment constraints"
  - "Explain how real-time, energy, and mechanical limits shape robotic intelligence"
  - "Analyze sensor-action loops and their role in embodied cognition"
estimated_read_time: "3-5 hours"
chapters:
  - module-0-chapter-1
  - module-0-chapter-2
  - module-0-chapter-3
  - module-0-chapter-4
key_concepts:
  - "Physical AI"
  - "Embodiment Constraints"
  - "Sensor-Action Loop"
  - "Physical Grounding"
status: draft
```

---

### Chapter

**Purpose**: Focused treatment of a specific concept or system

**Attributes**:
- `id` (string, unique): Kebab-case identifier (e.g., `module-0-chapter-1`)
- `module_id` (string): Parent module reference
- `number` (integer): Ordinal within module (1, 2, 3, ...)
- `title` (string): Chapter name (e.g., "What is Physical AI?")
- `summary` (string): 1-2 sentence abstract
- `prerequisites` (array of strings): Required prior chapters or background knowledge
- `learning_objectives` (array of strings): 2-4 measurable outcomes
- `sections` (array of Section): Hierarchical content structure
- `definitions` (array of Definition references): Canonical terms defined in this chapter
- `diagrams` (array of Diagram references): Mermaid visualizations
- `citations` (array of Citation references): Primary sources referenced
- `estimated_read_time` (string): Minutes (e.g., "45-60 min")
- `status` (enum): `draft`, `in_review`, `published`

**Relationships**:
- Belongs to: Module (many-to-one)
- Contains: Section (one-to-many)
- Defines: Definition (one-to-many)
- Uses: Diagram, Citation (many-to-many)

**Constitutional Constraints**:
- MUST follow WHY → WHAT → HOW → WHEN section structure
- MUST be semantically self-contained (no orphaned pronouns)
- MUST have descriptive headings for RAG retrieval

**Example**:
```yaml
id: module-0-chapter-1
module_id: module-0
number: 1
title: "What is Physical AI?"
summary: "Defines Physical AI and contrasts it with purely digital AI systems, establishing embodiment as a fundamental constraint on intelligence."
prerequisites:
  - "Familiarity with neural networks and deep learning"
learning_objectives:
  - "Define Physical AI in contrast to digital AI"
  - "Identify key embodiment constraints (real-time, energy, mechanical)"
  - "Explain why embodiment requires different abstractions than digital systems"
sections:
  - "WHY: The Need for Embodied Intelligence"
  - "WHAT: Physical AI Defined"
  - "HOW: Embodiment Shapes Intelligence"
  - "WHEN: Applicability and Limitations"
definitions:
  - physical-ai
  - embodied-intelligence
  - digital-ai
diagrams:
  - digital-vs-physical-ai-comparison
citations:
  - cite-brooks-intelligence-without-representation
  - cite-pfeifer-how-the-body-shapes-the-way-we-think
estimated_read_time: "45-60 min"
status: draft
```

---

### Definition

**Purpose**: Canonical, formal explanation of a key term

**Attributes**:
- `term` (string, unique): Canonical term identifier (e.g., `physical-ai`)
- `display_term` (string): Human-readable form (e.g., "Physical AI")
- `definition` (string): Formal, precise explanation (1-3 sentences)
- `context` (string): Chapter where first defined (e.g., `module-0-chapter-1`)
- `related_terms` (array of strings): Cross-references to related definitions
- `synonyms` (array of strings): Alternative names with canonical reference
- `citations` (array of Citation references): Sources for definition
- `usage_notes` (string, optional): Clarifications or common misconceptions

**Relationships**:
- Defined in: Chapter (many-to-one for first occurrence)
- Related to: Definition (many-to-many)
- Cited by: Citation (many-to-many)

**Constitutional Constraints**:
- MUST be defined exactly once (canonical definition)
- Subsequent uses MUST reference canonical definition
- Changes require spec revision and version increment

**Example**:
```yaml
term: physical-ai
display_term: "Physical AI"
definition: "Artificial intelligence systems whose computational processes are fundamentally constrained and shaped by embodiment in physical bodies that sense and act in the real world, subject to real-time, energy, and mechanical limitations."
context: module-0-chapter-1
related_terms:
  - embodied-intelligence
  - robotic-control
  - sensor-action-loop
synonyms:
  - "Embodied AI (see: Physical AI)"
  - "Robotic Intelligence (see: Physical AI)"
citations:
  - cite-brooks-intelligence-without-representation
  - cite-pfeifer-how-the-body-shapes-the-way-we-think
usage_notes: "Distinguish from 'digital AI' (purely computational systems) and 'AI for robotics' (digital AI applied to robot tasks without embodiment perspective)."
```

---

### Citation

**Purpose**: Reference to primary source (paper, documentation, book)

**Attributes**:
- `id` (string, unique): Kebab-case identifier (e.g., `cite-brooks-intelligence-without-representation`)
- `type` (enum): `paper`, `documentation`, `book`, `rfc`, `website`
- `authors` (array of strings): Author names (Last, First Initial format)
- `title` (string): Full title
- `venue` (string): Publication venue (journal, conference, publisher)
- `year` (integer): Publication year
- `doi` (string, optional): Digital Object Identifier
- `url` (string, optional): Stable link
- `date_accessed` (string, optional): ISO 8601 date for web resources
- `bibtex_key` (string): Key for BibTeX integration
- `ieee_citation` (string): Pre-formatted IEEE citation string

**Relationships**:
- Cited by: Chapter, Definition (many-to-many)

**Constitutional Constraints**:
- All technical claims MUST have verifiable citations
- DOIs preferred for long-term link stability
- Access dates required for web resources

**Example**:
```yaml
id: cite-brooks-intelligence-without-representation
type: paper
authors:
  - "Brooks, R. A."
title: "Intelligence without representation"
venue: "Artificial Intelligence"
year: 1991
doi: "10.1016/0004-3702(91)90053-M"
url: "https://doi.org/10.1016/0004-3702(91)90053-M"
bibtex_key: "brooks1991intelligence"
ieee_citation: 'R. A. Brooks, "Intelligence without representation," Artificial Intelligence, vol. 47, no. 1-3, pp. 139-159, 1991. DOI: 10.1016/0004-3702(91)90053-M'
```

---

### Diagram

**Purpose**: Visual representation of architecture, data flow, or system relationships

**Attributes**:
- `id` (string, unique): Kebab-case identifier (e.g., `digital-vs-physical-ai-comparison`)
- `chapter_id` (string): Parent chapter reference
- `title` (string): Diagram caption
- `type` (enum): `block`, `sequence`, `flowchart`, `graph`
- `mermaid_source` (string): Mermaid syntax source code
- `alt_text` (string): Accessibility description (WCAG 2.1 AA requirement)
- `description` (string): 1-2 sentence explanation of diagram purpose

**Relationships**:
- Belongs to: Chapter (many-to-one)

**Constitutional Constraints**:
- MUST use Mermaid (text-based, version-controllable)
- MUST have descriptive alt text for accessibility
- Images <500KB if raster fallback needed

**Example**:
```yaml
id: digital-vs-physical-ai-comparison
chapter_id: module-0-chapter-1
title: "Digital AI vs. Physical AI System Architecture"
type: block
mermaid_source: |
  graph LR
      subgraph Digital AI
          Input1[Input Data] --> Model1[Neural Network]
          Model1 --> Output1[Prediction]
      end
      subgraph Physical AI
          Sensors[Sensors] --> Perception[Perception]
          Perception --> Planning[Planning]
          Planning --> Control[Control]
          Control --> Actuators[Actuators]
          Actuators -.->|Physical Feedback| Sensors
      end
alt_text: "Comparison diagram showing digital AI as a linear input-model-output flow, versus Physical AI as a closed-loop system with sensors, perception, planning, control, and actuators, with physical feedback from actuators back to sensors."
description: "Illustrates the fundamental architectural difference: digital AI processes static inputs to predictions, while Physical AI operates in a continuous sensor-action loop constrained by physical embodiment."
```

---

## Metadata Entities

### Section

**Purpose**: Hierarchical content structure within chapters

**Attributes**:
- `heading` (string): Section title (descriptive for RAG)
- `level` (integer): Heading depth (1-4, following semantic hierarchy)
- `content` (string): Markdown content
- `subsections` (array of Section, optional): Nested structure

**Constitutional Constraints**:
- MUST use semantic heading hierarchy (no skipped levels)
- MUST have descriptive headings (not "Introduction", "Challenges")

---

## Relationships Diagram

```mermaid
erDiagram
    MODULE ||--o{ CHAPTER : contains
    MODULE }o--o{ DEFINITION : "introduces (key_concepts)"
    CHAPTER ||--o{ SECTION : contains
    CHAPTER ||--o{ DEFINITION : "defines (first occurrence)"
    CHAPTER }o--o{ DIAGRAM : uses
    CHAPTER }o--o{ CITATION : references
    DEFINITION }o--o{ DEFINITION : "related_to"
    DEFINITION }o--o{ CITATION : "cited_by"
    DIAGRAM }o--|| CHAPTER : "belongs_to"
```

---

## Validation Rules

### Module Validation

- `id` matches pattern: `module-[0-9]+`
- `chapters` list non-empty
- `learning_objectives` has 3-5 items
- All `prerequisites` either reference previous modules or describe background knowledge

### Chapter Validation

- `id` matches pattern: `module-[0-9]+-chapter-[0-9]+`
- `sections` includes WHY, WHAT, HOW, WHEN (concept-first pedagogy)
- All `definitions` have canonical entries in glossary
- All `citations` have valid BibTeX entries
- Semantic self-containment check: No unresolved pronouns

### Definition Validation

- `term` unique across entire textbook (canonical definition enforcement)
- `definition` is 1-3 complete sentences
- `context` references valid chapter
- No contradictory redefinitions (Constitutional requirement)

### Citation Validation

- All `doi` fields are valid DOIs (checksum validation)
- All `url` fields return HTTP 200 (link rot check)
- `date_accessed` required for `type: website` or `type: documentation`
- All `ieee_citation` strings follow IEEE format

---

## Implementation Notes

### Storage Format

- **Modules/Chapters**: Markdown files with YAML front matter
- **Definitions**: Centralized `glossary.md` with YAML front matter per entry
- **Citations**: BibTeX file (`bibliography.bib`) + YAML metadata
- **Diagrams**: Inline Mermaid code blocks in chapters, colocated source in `diagrams/` subdirectory

### Tooling Integration

- **Docusaurus**: Parses YAML front matter for metadata
- **Mermaid Plugin**: Renders diagrams from code blocks
- **BibTeX Plugin**: Generates bibliography from `.bib` file
- **Validation Scripts** (future): Automated checks for Constitutional compliance, definition consistency, citation verification

---

*Constitution v1.0.0 Compliance: Data model enforces canonical definitions ✅, semantic structure ✅, verifiable citations ✅*
