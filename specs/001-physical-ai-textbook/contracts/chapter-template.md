# [Chapter Title]

**Module**: [Module N]
**Chapter Number**: [N]
**Estimated Read Time**: [XX-YY minutes]
**Status**: Draft

**Learning Objectives**:
1. [Measurable objective 1]
2. [Measurable objective 2]
3. [Optional: Objective 3-4]

---

## Prerequisites

**Required Prior Knowledge**:
- [Specific concept or skill needed]
- [Another prerequisite]

**Previous Chapters** (if applicable):
- Chapter [N-X]: [Title] — [Why this is required]

---

## WHY: Motivation and Problem Context

[2-3 paragraphs explaining:
- What problem does this concept/system solve?
- Why is it important for Physical AI / robotics?
- What would happen without this concept/system?
- How does physical embodiment create the need for this?]

**Key Insight**: [One sentence capturing the core motivation]

---

## WHAT: Conceptual Model

[3-5 paragraphs defining the system/concept:
- High-level architecture or framework
- Key abstractions and their relationships
- Comparison to analogous systems (biological, digital AI, etc.)
- Scope and boundaries (what this IS and what it ISN'T)]

### Key Definitions

**[Term 1]** (canonical): [Formal, precise definition in 1-3 sentences. This becomes the canonical definition for the entire textbook.]

**[Term 2]** (canonical): [Another formal definition]

**[Term 3]** (canonical): [...]

[NOTE: If a term was defined in an earlier chapter, reference it instead of redefining:
**[Previously Defined Term]**: See definition in [Module X, Chapter Y](#link-to-canonical-definition)]

### Conceptual Architecture

[Describe the system architecture at a high level. Use biological or familiar analogies where appropriate.]

[OPTIONAL: Include Mermaid block diagram here]

```mermaid
graph TB
    A[Component A] --> B[Component B]
    B --> C[Component C]
    style A fill:#e1f5ff
    style B fill:#fff4e1
    style C fill:#ffe1f5
```

**Figure [N]**: [Descriptive caption explaining what the diagram shows and why it matters]

---

## HOW: Mechanisms and Design

[4-6 paragraphs explaining:
- How does the system work internally?
- What are the key algorithms, data flows, or interaction patterns?
- How do components communicate or coordinate?
- What are the implementation patterns (without step-by-step code)?]

### [Subsection 1]: [Specific Mechanism]

[Detailed explanation of a specific mechanism, algorithm, or pattern]

[OPTIONAL: Include Mermaid sequence diagram for communication patterns]

```mermaid
sequenceDiagram
    participant A as Component A
    participant B as Component B
    A->>B: Request
    B->>B: Process
    B->>A: Response
```

**Figure [N]**: [Descriptive caption]

### [Subsection 2]: [Another Mechanism]

[Continue with additional mechanisms as needed]

### Physical Constraints and Tradeoffs

[Explain how physical embodiment constrains or shapes this design:
- Real-time latency requirements
- Energy/computational budgets
- Sensor noise and uncertainty
- Mechanical limitations
- Safety considerations]

---

## WHEN/WHERE: Use Cases and Tradeoffs

[3-4 paragraphs explaining:
- When should you use this approach vs. alternatives?
- What are the tradeoffs (performance, complexity, flexibility)?
- What are the limitations or failure modes?
- How do design choices reflect embodiment constraints?]

### Use Case 1: [Scenario Name]

**Context**: [Describe the situation]

**Why This Approach**: [Explain why this concept/system is appropriate here]

**Alternatives Considered**: [Brief mention of other approaches and why they're less suitable]

### Use Case 2: [Another Scenario]

[Repeat pattern]

### Limitations and Caveats

- **Limitation 1**: [Describe constraint or failure mode]
- **Limitation 2**: [Another limitation]
- **When NOT to Use**: [Scenarios where alternatives are better]

---

## Summary

**Key Takeaways**:

1. [Core concept 1 in one sentence]
2. [Core concept 2 in one sentence]
3. [Core concept 3 in one sentence]
4. [Optional: Takeaway 4-5]

**Connection to Physical AI**: [One paragraph synthesizing how this chapter's concepts relate to embodied intelligence and physical constraints]

---

## Further Reading

### Primary Sources

[1] [Author(s)], "[Title]," *[Venue]*, [Year]. DOI: [doi] or [URL]. [Accessed: Date if web resource]

[2] [Another citation]

### Suggested Resources

- [Link to official documentation (e.g., ROS 2 docs)]
- [Link to relevant research papers]
- [Link to external tutorials or hands-on resources (clearly marked as external)]

**Note**: This textbook focuses on conceptual understanding. For hands-on practice, consult the external tutorials listed above.

---

## Constitutional Compliance Checklist

Before publishing, verify:

- [ ] **Concept-First Structure** (Principle III): Chapter follows WHY → WHAT → HOW → WHEN sequence. No step-by-step tutorials or installation guides.
- [ ] **Embodied Intelligence Perspective** (Principle IV): Concepts explained in terms of physical constraints (latency, energy, mechanics, safety).
- [ ] **Academic Neutrality** (Principle V): All technical claims have verifiable citations. No hallucinated APIs, commands, or version numbers.
- [ ] **Semantic Self-Containment** (Principle VI): No orphaned pronouns ("this", "it", "that" without clear antecedent in same paragraph). Section headings are descriptive.
- [ ] **Canonical Definitions** (Principle VII): All key terms defined exactly once (or reference earlier canonical definition). No contradictory redefinitions.
- [ ] **RAG-Friendly** (Principle VI): Factual questions answerable from 1-3 sections without cross-chapter assembly.
- [ ] **Accessibility** (Constitution Performance): All diagrams have descriptive alt text. Headings follow semantic hierarchy (no skipped levels).
- [ ] **Verifiability** (Principle V): All citations include DOIs or stable URLs. Web resources have access dates.

---

*Template Version: 1.0.0 | Constitution Compliance: ✅*
