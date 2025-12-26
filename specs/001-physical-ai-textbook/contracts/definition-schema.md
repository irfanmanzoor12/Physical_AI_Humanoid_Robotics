# Canonical Definition Schema

**Purpose**: Standard format for defining terms in the Physical AI & Humanoid Robotics textbook

**Version**: 1.0.0
**Constitution**: Enforces Principle VII (Definition & Rule Immutability)

---

## YAML Front Matter Format

Each canonical definition in `glossary.md` MUST use this YAML schema:

```yaml
---
term: "[unique-term-identifier]"
display_term: "[Human-Readable Term]"
definition: "[Formal, precise definition in 1-3 sentences]"
context: "[module-X-chapter-Y where first defined]"
related_terms:
  - "[related-term-1]"
  - "[related-term-2]"
synonyms:
  - "[Synonym 1] (see: [canonical-term])"
  - "[Synonym 2] (see: [canonical-term])"
citations:
  - "[cite-id-1]"
  - "[cite-id-2]"
usage_notes: "[Optional: Clarifications, common misconceptions, or disambiguation]"
---
```

---

## Field Specifications

### `term` (required)

- **Type**: String (unique identifier)
- **Format**: Lowercase, kebab-case (e.g., `physical-ai`, `sensor-action-loop`)
- **Constraints**:
  - Must be unique across entire textbook
  - No spaces or special characters (use hyphens)
  - Prefer canonical form over abbreviations (e.g., `robot-operating-system-2` not `ros2`)

### `display_term` (required)

- **Type**: String (human-readable)
- **Format**: Proper capitalization (e.g., "Physical AI", "Sensor-Action Loop")
- **Usage**: Shown in glossary, chapter headings, cross-references

### `definition` (required)

- **Type**: String (formal definition)
- **Length**: 1-3 complete sentences
- **Constraints**:
  - Must be precise and unambiguous
  - Use domain-appropriate terminology
  - Include essential characteristics only (no examples or use cases—those go in chapters)
  - Avoid circular definitions (don't use the term to define itself)

**Example (Good)**:
> "Artificial intelligence systems whose computational processes are fundamentally constrained and shaped by embodiment in physical bodies that sense and act in the real world, subject to real-time, energy, and mechanical limitations."

**Example (Bad - circular)**:
> "Physical AI is AI that is physical." ❌

### `context` (required)

- **Type**: String (chapter reference)
- **Format**: `module-X-chapter-Y` (e.g., `module-0-chapter-1`)
- **Purpose**: Tracks where term was first canonically defined
- **Constraint**: Must reference a valid chapter in the textbook

### `related_terms` (optional)

- **Type**: Array of strings
- **Content**: Other term identifiers (kebab-case)
- **Purpose**: Enables knowledge graph construction for RAG chatbot
- **Example**:
  ```yaml
  related_terms:
    - embodied-intelligence
    - robotic-control
    - sensor-action-loop
  ```

### `synonyms` (optional)

- **Type**: Array of strings
- **Format**: `"[Synonym] (see: [canonical-term])"`
- **Purpose**: Redirect alternative names to canonical definition
- **Constraint**: All synonyms MUST reference exactly one canonical term
- **Example**:
  ```yaml
  synonyms:
    - "Embodied AI (see: physical-ai)"
    - "Robotic Intelligence (see: physical-ai)"
  ```

### `citations` (required)

- **Type**: Array of strings
- **Content**: Citation IDs from `bibliography.bib`
- **Format**: Kebab-case BibTeX keys (e.g., `cite-brooks-intelligence-without-representation`)
- **Constraint**: All citations must exist in bibliography with valid DOI or URL
- **Purpose**: Verifiability per Constitution Principle V

### `usage_notes` (optional)

- **Type**: String (clarification text)
- **Content**: Common misconceptions, disambiguation, scope boundaries
- **When to Use**:
  - Term is frequently confused with similar concepts
  - Scope needs explicit boundaries (e.g., "Not to be confused with...")
  - Historical context aids understanding
- **Example**:
  ```yaml
  usage_notes: "Distinguish from 'digital AI' (purely computational systems) and 'AI for robotics' (digital AI applied to robot tasks without embodiment perspective)."
  ```

---

## Inline Definition Format (in Chapters)

When introducing a term for the **first time in a chapter**, use this inline format:

```markdown
**Physical AI** (canonical): Artificial intelligence systems whose computational processes are fundamentally constrained and shaped by embodiment in physical bodies that sense and act in the real world, subject to real-time, energy, and mechanical limitations. [1, 2]
```

**Components**:
- **Bold term**: Marks the canonical definition
- **(canonical)** label: Indicates this is the authoritative definition for entire textbook
- Definition text: Matches YAML `definition` field exactly
- Citations: Inline IEEE-style references matching YAML `citations` field

---

## Cross-Reference Format (Subsequent Uses)

When referencing a term **already defined** in an earlier chapter:

```markdown
**Physical AI** (see [Module 0, Chapter 1: Canonical Definitions](#module-0-chapter-1-canonical-definitions))
```

Or for inline text:

```markdown
... when discussing Physical AI (defined in Module 0, Chapter 1), we must consider ...
```

---

## Example: Complete Definition Entry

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
  - digital-ai
synonyms:
  - "Embodied AI (see: physical-ai)"
  - "Robotic Intelligence (see: physical-ai)"
citations:
  - cite-brooks-intelligence-without-representation
  - cite-pfeifer-how-the-body-shapes-the-way-we-think
usage_notes: "Distinguish from 'digital AI' (purely computational systems like GPT, AlphaGo) and 'AI for robotics' (applying digital AI to robot tasks without embodiment perspective). Physical AI treats embodiment as fundamental constraint, not an afterthought."
---
```

---

## Validation Rules

### Constitutional Compliance

- ✅ **Uniqueness**: Each `term` appears exactly once in glossary (Principle VII)
- ✅ **Canonical Authority**: First definition in textbook is canonical; subsequent uses reference it (Principle VII)
- ✅ **No Contradictions**: If updating a definition, increment textbook version and note change (Principle VII)
- ✅ **Verifiability**: All definitions have `citations` to primary sources (Principle V)

### Technical Validation

Automated checks (future tooling):

1. **Unique `term` IDs**: No duplicates in glossary
2. **Valid `context` references**: All chapter IDs exist in textbook
3. **Citation integrity**: All `citations` exist in `bibliography.bib`
4. **Synonym format**: All synonyms follow `"[Name] (see: [canonical-term])"` pattern
5. **Related terms**: All `related_terms` reference valid term IDs

---

## Glossary File Structure

`docs/glossary.md` format:

```markdown
# Glossary: Physical AI & Humanoid Robotics

This glossary contains canonical definitions for all key terms in the textbook. Each term is defined exactly once; subsequent uses in chapters reference these canonical definitions.

---

## A

### Physical AI

---
term: physical-ai
display_term: "Physical AI"
definition: "Artificial intelligence systems..."
context: module-0-chapter-1
...
---

[Full definition with usage notes and examples]

---

## B

[Continue alphabetically...]
```

---

## Usage Workflow

### For Authors

1. **First Use in Chapter**: Define term inline with **(canonical)** label
2. **Add to Glossary**: Create YAML entry in `docs/glossary.md`
3. **Subsequent Uses**: Cross-reference canonical definition (no redefinition)
4. **Validation**: Run definition consistency check before chapter approval

### For Readers

1. **Encounter Term**: See inline definition or cross-reference
2. **Deep Dive**: Click link to glossary for full context, related terms, citations
3. **Explore**: Follow `related_terms` to build knowledge graph

### For RAG Chatbot (Future)

1. **Query**: User asks "What is Physical AI?"
2. **Retrieval**: Semantic search finds glossary entry for `physical-ai`
3. **Response**: Chatbot returns canonical `definition` + `usage_notes`
4. **Citation**: Chatbot cites `context` (Module 0, Chapter 1) as source

---

*Schema Version: 1.0.0 | Constitution Compliance: Principle VII ✅*
