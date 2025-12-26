# Chapter Metadata Schema

**Purpose**: Define mandatory front-matter metadata for ALL chapters to support RAG, navigation, personalization, and translation
**Scope**: Applies to ALL chapters in Modules 0-1
**Constitutional Basis**: Principle VI (AI-Native Design for RAG & Chatbot Integration)

---

## Mandatory Front Matter (YAML)

Every chapter file **MUST** begin with YAML front matter between `---` delimiters:

```yaml
---
id: module-0-chapter-1
title: "What is Physical AI?"
sidebar_label: "What is Physical AI?"
description: "Defines Physical AI and contrasts with digital AI using embodiment constraints as the distinguishing criterion"
keywords: [physical-ai, embodiment, digital-ai, sensor-action-loop]
learning_objectives:
  - "Distinguish Physical AI from digital AI in terms of embodiment constraints"
  - "Explain how real-time, energy, and mechanical limits shape robotic intelligence"
chapter_type: conceptual
estimated_read_time: 45
module: module-0
chapter_number: 1
prerequisites:
  - "Undergraduate machine learning"
  - "Basic programming"
canonical_definitions:
  - physical-ai
  - digital-ai
  - embodied-intelligence
tags: [foundations, theory, embodiment]
---
```

---

## Field Specifications

### Required Fields

#### `id` (string, unique)
- **Format**: `module-{N}-chapter-{M}` (e.g., `module-0-chapter-1`)
- **Purpose**: Unique identifier for cross-references and RAG chunking
- **Rules**:
  - Lowercase, kebab-case
  - Must match filename (chapter-1.md → id: module-0-chapter-1)
  - Must be globally unique across entire textbook

#### `title` (string)
- **Format**: Plain text, proper capitalization
- **Example**: `"What is Physical AI?"`
- **Purpose**: Display title in navigation, page header, search results
- **Rules**:
  - Use question format for WHY chapters ("What is...", "Why do we need...")
  - Use noun phrases for WHAT chapters ("Embodiment Constraints")
  - 3-10 words ideal
  - Match heading structure (no markdown formatting)

#### `sidebar_label` (string)
- **Format**: Shortened version of title for sidebar navigation
- **Example**: `"What is Physical AI?"` (can be same as title if short)
- **Purpose**: Sidebar navigation display (limited space)
- **Rules**:
  - Maximum 30 characters
  - If title >30 chars, abbreviate intelligently

#### `description` (string)
- **Format**: One sentence summary
- **Example**: `"Defines Physical AI and contrasts with digital AI using embodiment constraints as the distinguishing criterion"`
- **Purpose**:
  - SEO metadata
  - RAG semantic search
  - Selected-text-only answering mode (helps agent understand chapter scope)
- **Rules**:
  - 80-120 characters ideal
  - Complete sentence with period
  - Describes WHAT chapter covers, not WHY it matters

#### `keywords` (array of strings)
- **Format**: `[keyword1, keyword2, ...]`
- **Example**: `[physical-ai, embodiment, digital-ai, sensor-action-loop]`
- **Purpose**:
  - RAG semantic search and retrieval
  - Selected-text-only answering (helps find relevant sections)
  - Future search/filter features
- **Rules**:
  - 3-8 keywords per chapter
  - Use canonical term IDs from glossary (kebab-case)
  - Include synonyms if commonly searched

#### `learning_objectives` (array of strings)
- **Format**: `["Objective 1", "Objective 2", ...]`
- **Example**: `["Distinguish Physical AI from digital AI", "Explain embodiment constraints"]`
- **Purpose**:
  - Personalization (adapt depth based on user background)
  - Assessment question generation
  - Module-level learning path
- **Rules**:
  - 2-5 objectives per chapter
  - Use action verbs (distinguish, explain, analyze, design)
  - Measurable outcomes
  - Align with module-level objectives

#### `chapter_type` (enum)
- **Values**: `conceptual | architectural | case-study | synthesis`
- **Example**: `conceptual`
- **Purpose**: Personalization and content adaptation strategy
- **Definitions**:
  - `conceptual`: Introduces new concepts, definitions, theory
  - `architectural`: Explains system structure, components, relationships
  - `case-study`: Applies concepts to real-world examples
  - `synthesis`: Integrates multiple concepts, big-picture view

#### `estimated_read_time` (integer, minutes)
- **Format**: Integer minutes
- **Example**: `45` (for 45 minutes)
- **Purpose**: User planning, module navigation
- **Rules**:
  - Assume 200-250 words/minute reading speed
  - Round to nearest 5 minutes
  - Include time to study diagrams

#### `module` (string)
- **Format**: `module-{N}` (e.g., `module-0`)
- **Purpose**: Module grouping for navigation and RAG chunking
- **Rules**: Must match parent module directory

#### `chapter_number` (integer)
- **Format**: Integer starting at 1
- **Example**: `1` (for Chapter 1)
- **Purpose**: Sequential ordering within module
- **Rules**: Sequential numbering (1, 2, 3, ...), no gaps

---

### Optional Fields (Recommended)

#### `prerequisites` (array of strings)
- **Format**: `["Prerequisite 1", "Prerequisite 2"]`
- **Example**: `["Module 0: Foundations", "Linear algebra"]`
- **Purpose**: Personalization (warn beginners, skip for experts)
- **When to use**: If chapter requires specific prior knowledge beyond module prerequisites

#### `canonical_definitions` (array of strings)
- **Format**: `[term-id-1, term-id-2]` (kebab-case IDs from glossary)
- **Example**: `[physical-ai, digital-ai, embodied-intelligence]`
- **Purpose**:
  - RAG retrieval (find canonical definitions quickly)
  - Validation (ensure definitions in chapter match glossary)
- **Rules**: List ALL terms defined with `(canonical)` label in chapter

#### `tags` (array of strings)
- **Format**: `[tag1, tag2, ...]`
- **Example**: `[foundations, theory, embodiment, real-time]`
- **Purpose**: Search filtering, related content discovery
- **Rules**:
  - 3-6 tags per chapter
  - Use consistent vocabulary across chapters

---

### Future Fields (Phase 7 - Platform Features)

These fields will be added in Phase 7 but are documented here for awareness:

#### `translation_preserve_terms` (array of strings)
- **Purpose**: Urdu translation - terms to keep in English
- **Example**: `["Physical AI", "ROS 2", "sensor-action loop"]`

#### `personalization_depth_range` (object)
- **Purpose**: Define depth adaptation bounds for personalization
- **Example**: `{beginner: 1200, expert: 800}` (word counts)

---

## Complete Example

```yaml
---
id: module-0-chapter-2
title: "Embodiment Constraints"
sidebar_label: "Embodiment Constraints"
description: "Analyzes real-time latency, energy budgets, sensor noise, and mechanical limits as fundamental design parameters for Physical AI systems"
keywords: [embodiment-constraints, real-time, sensor-noise, actuator-limits, energy-budget]
learning_objectives:
  - "Identify four categories of embodiment constraints affecting Physical AI"
  - "Explain how real-time latency requirements differ from computational speed"
  - "Analyze tradeoffs between deliberation time and control loop frequency"
chapter_type: conceptual
estimated_read_time: 50
module: module-0
chapter_number: 2
prerequisites:
  - "Module 0, Chapter 1: What is Physical AI?"
canonical_definitions:
  - embodiment-constraints
  - real-time-constraint
  - sensor-noise
  - actuator-limits
tags: [constraints, real-time, performance, embodiment]
---
```

---

## Validation Rules

### Pre-Commit Checklist
- [ ] YAML front matter present between `---` delimiters
- [ ] All required fields populated
- [ ] `id` matches filename and is unique
- [ ] `module` matches parent directory
- [ ] `chapter_number` is sequential
- [ ] `keywords` use canonical term IDs from glossary
- [ ] `canonical_definitions` list matches chapter content
- [ ] `learning_objectives` use action verbs and are measurable

### Automated Validation (Future)
Script to check:
- YAML syntax validity
- Required fields presence
- ID uniqueness
- Canonical definition consistency with glossary

---

## Usage Workflow

### When Creating New Chapter

1. **Copy template** from above
2. **Fill required fields** before writing content
3. **Update as you write**:
   - Add canonical_definitions as you define terms
   - Update keywords as topics emerge
   - Refine learning_objectives to match actual content
4. **Verify before commit**:
   - Run validation checklist
   - Ensure metadata accurately reflects chapter content

---

## Cross-Module Navigation Rules

### Sidebar Structure (Already Configured)

Current `sidebars.ts` structure:
```typescript
{
  type: 'category',
  label: 'Module 0: Foundations of Physical AI',
  link: { type: 'doc', id: 'module-0/index' },
  items: [
    'module-0/chapter-1',
    'module-0/chapter-2',
    'module-0/chapter-3',
    'module-0/chapter-4',
  ],
}
```

**Rules**:
- Add new chapters to `items` array in sequential order
- Use `id` field from chapter front matter (without `.md` extension)
- Module index (`index.md`) serves as category landing page

### Cross-Referencing Chapters

**Within same module**:
```markdown
See [Chapter 2: Embodiment Constraints](./chapter-2.md) for details.
```

**Across modules**:
```markdown
Building on [Module 0, Chapter 1](../module-0/chapter-1.md), we now explore...
```

**To glossary**:
```markdown
See [Glossary: Physical AI](../glossary.md#physical-ai) for canonical definition.
```

---

## RAG & AI-Native Design Implications

### How Metadata Supports RAG

1. **Semantic Chunking**:
   - `description` provides chapter-level summary for semantic search
   - `keywords` enable keyword-based retrieval
   - `canonical_definitions` identify authoritative sources

2. **Selected-Text-Only Answering**:
   - `description` helps agent determine if selected text contains answer
   - `chapter_type` informs response strategy (conceptual vs. case-study)

3. **Personalization**:
   - `learning_objectives` align content with user goals
   - `prerequisites` enable difficulty assessment
   - `chapter_type` guides depth adaptation

4. **Translation**:
   - `canonical_definitions` identify terms requiring special handling
   - `keywords` help maintain technical vocabulary consistency

---

## Common Mistakes to Avoid

### ❌ Wrong: Missing Required Fields
```yaml
---
title: "What is Physical AI?"
---
```
**Problem**: Missing `id`, `description`, `keywords`, etc.

### ✅ Correct: All Required Fields
```yaml
---
id: module-0-chapter-1
title: "What is Physical AI?"
sidebar_label: "What is Physical AI?"
description: "Defines Physical AI and contrasts with digital AI..."
keywords: [physical-ai, digital-ai, embodiment]
learning_objectives: ["Distinguish Physical AI from digital AI"]
chapter_type: conceptual
estimated_read_time: 45
module: module-0
chapter_number: 1
---
```

---

### ❌ Wrong: Keywords with Spaces
```yaml
keywords: [Physical AI, Embodied Intelligence, Sensor Action Loop]
```
**Problem**: Not using canonical term IDs (kebab-case)

### ✅ Correct: Canonical Term IDs
```yaml
keywords: [physical-ai, embodied-intelligence, sensor-action-loop]
```

---

**Version**: 1.0.0
**Last Updated**: 2025-12-26
**Status**: Foundational (Phase 2 - BLOCKING)
