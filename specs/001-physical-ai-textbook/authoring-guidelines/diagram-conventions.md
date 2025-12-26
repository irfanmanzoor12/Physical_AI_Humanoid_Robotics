# Diagram & Figure Conventions

**Purpose**: Enforce consistent, accessible, version-controllable diagrams across all textbook modules
**Scope**: Applies to ALL figures, diagrams, and images in Modules 0-1
**Constitutional Basis**: Principles III (Concept-First), V (Verifiability), VI (AI-Native Design)

---

## Diagram Format Standard

### Primary Format: Mermaid (Text-Based)
**Use for**: All architecture diagrams, flowcharts, sequence diagrams, block diagrams

**Why Mermaid**:
- ✅ Version-controllable (plain text in Markdown)
- ✅ Renders natively in Docusaurus with `@docusaurus/theme-mermaid`
- ✅ Easy to diff in Git
- ✅ Accessible (can be read as code by screen readers)
- ✅ No binary files to manage

**Supported Mermaid Types**:
- **Block diagrams**: `graph TB` (top-to-bottom) or `graph LR` (left-to-right)
- **Sequence diagrams**: `sequenceDiagram` (for ROS 2 communication patterns)
- **Flowcharts**: `flowchart TD` (for control logic, decision trees)
- **State diagrams**: `stateDiagram-v2` (for robot state machines)

### Secondary Format: SVG (for Complex Illustrations)
**Use ONLY for**:
- Biological analogies requiring custom illustrations (e.g., neuron diagrams)
- Complex multi-layer visualizations not possible in Mermaid
- Logos, icons, or branding elements

**Requirements**:
- SVG must be semantic (use `<title>` and `<desc>` tags)
- Must be accessible (text alternatives in SVG or caption)
- File size <500KB (Constitutional performance requirement)
- Store in `static/img/diagrams/`

### Prohibited Formats
❌ **Never use**:
- PNG, JPG, GIF (raster images - not version-controllable, not accessible)
- Binary formats (PPT, Visio, Adobe Illustrator)
- Screenshots of code or terminal output (use code blocks instead)

**Exception**: Photos of real robots/hardware allowed in `static/img/photos/` with proper alt text

---

## Naming Conventions

### Mermaid Diagrams (Inline)
No separate files—embed directly in Markdown:

```markdown
## Sensor-Action Loop Architecture

```mermaid
graph TB
    Sensors[Sensors] --> Perception[Perception Node]
    Perception --> Planning[Planning Node]
    Planning --> Control[Control Node]
    Control --> Actuators[Actuators]
    Actuators -.->|Physical Feedback| Sensors
```

**Figure 1**: Sensor-action loop in a Physical AI system showing closed-loop feedback.
```

### SVG Files
**Naming Pattern**: `{module}-{chapter}-{figure-number}-{descriptive-name}.svg`

Examples:
- `module-0-chapter-1-fig1-physical-vs-digital-ai.svg`
- `module-1-chapter-2-fig3-ros2-node-communication.svg`

**Directory Structure**:
```
static/
  img/
    diagrams/        # SVG diagrams
    photos/          # Real-world images (robots, hardware)
    screenshots/     # UI screenshots (if unavoidable)
```

---

## Figure Caption Rules

### Mandatory Elements
Every diagram MUST have:
1. **Figure number**: Sequential within chapter (Figure 1, Figure 2, ...)
2. **Descriptive caption**: Explains what the figure shows and why it matters
3. **Alt text**: For accessibility (can be in caption or separate)

### Caption Format
```markdown
**Figure {N}**: {Description explaining what is shown and its significance}
```

**Examples**:

✅ **Good**:
```markdown
**Figure 1**: Sensor-action loop in a Physical AI system showing closed-loop feedback from actuators to sensors, constrained by real-time latency requirements.
```

✅ **Good** (with explicit alt text):
```markdown
**Figure 2**: ROS 2 node communication using publish-subscribe topics.

**Alt text**: Block diagram with three ROS 2 nodes (Camera Node, Vision Node, Control Node) connected by arrows labeled with topic names (/image_raw, /object_detections). Dashed box shows DDS layer underneath.
```

❌ **Bad** (not descriptive):
```markdown
**Figure 1**: System architecture.
```

❌ **Bad** (missing figure number):
```markdown
The diagram below shows the sensor-action loop.
```

---

## Diagram Content Guidelines

### Concept-First Principle
Diagrams must **illustrate concepts**, not implementation details:

✅ **Allowed**:
- High-level architecture (Sensors → Perception → Planning → Control)
- Data flow between conceptual components
- Timing relationships (latency budgets, feedback loops)
- Biological analogies (nervous system = ROS 2 graph)

❌ **Prohibited**:
- API signatures or code snippets (use code blocks instead)
- Specific version numbers or tool names (unless conceptually necessary)
- Installation steps or configuration wizards
- File paths or directory structures (unless explaining architecture)

### Accessibility Requirements (WCAG 2.1 AA)

1. **Text in diagrams**:
   - Minimum font size: 14px
   - High contrast: Black text on white/light backgrounds
   - Use sans-serif fonts (Arial, Helvetica)

2. **Color usage**:
   - Do NOT rely on color alone to convey meaning
   - Use patterns, labels, or shapes in addition to color
   - Test diagrams in grayscale mode

3. **Complexity**:
   - Maximum ~7 nodes/components per diagram
   - If more complex, split into multiple diagrams
   - Ensure each element has a clear label

4. **Alt text**:
   - Describe structure: "Block diagram with 4 nodes connected by arrows"
   - Describe content: "Shows data flowing from Sensors to Actuators through 3 processing stages"
   - Describe significance: "Illustrates closed-loop feedback characteristic of Physical AI"

---

## Mermaid Diagram Templates

### Template 1: Block Diagram (System Architecture)

```markdown
```mermaid
graph TB
    A[Component A] --> B[Component B]
    B --> C[Component C]
    C --> D[Component D]
    D -.->|Feedback| A

    style A fill:#e1f5ff
    style D fill:#ffe1e1
```

**Figure X**: {Caption explaining system flow and significance}
```

**Usage**: System architectures, data flow, component relationships

### Template 2: Sequence Diagram (ROS 2 Communication)

```markdown
```mermaid
sequenceDiagram
    participant Sender as Sender Node
    participant Topic as Topic (/data)
    participant Receiver as Receiver Node

    Sender->>Topic: Publish message
    Topic->>Receiver: Deliver message
    Receiver-->>Sender: (no ack in pub/sub)
```

**Figure X**: {Caption explaining communication pattern}
```

**Usage**: ROS 2 topics, services, actions; temporal interactions

### Template 3: Flowchart (Control Logic)

```markdown
```mermaid
flowchart TD
    Start([Sense Environment]) --> Check{Obstacle Detected?}
    Check -->|Yes| React[Reactive Avoidance]
    Check -->|No| Plan[Deliberative Planning]
    React --> Act[Execute Action]
    Plan --> Act
    Act --> Start
```

**Figure X**: {Caption explaining control flow and decision points}
```

**Usage**: Algorithms, decision trees, state transitions

### Template 4: State Diagram (Robot States)

```markdown
```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Moving: Start command
    Moving --> Idle: Stop command
    Moving --> Emergency: Obstacle detected
    Emergency --> Idle: Reset
    Emergency --> [*]: Shutdown
```

**Figure X**: {Caption explaining state transitions and triggers}
```

**Usage**: Robot state machines, mode switching, error handling

---

## Placement & Referencing

### In-Chapter Placement
- **Near first reference**: Place figure close to where it's first mentioned
- **After paragraph**: Don't break paragraphs with figures
- **Logical grouping**: Related figures can be grouped together

### Cross-Referencing in Text

**First mention** (introduce the figure):
```markdown
The sensor-action loop (Figure 1) demonstrates...
```

**Later references**:
```markdown
As shown in Figure 1, feedback from actuators...
```

**Multiple figures**:
```markdown
The architecture (Figures 1-3) consists of...
```

### Numbering Scheme
- **Per chapter**: Figure 1, Figure 2, ... (reset each chapter)
- **NOT per module**: Avoid "Module 0 Figure 1.3" (too complex)
- **Sequential**: No skipping numbers

---

## File Storage

### Mermaid (Inline)
Store directly in chapter Markdown files—no separate files needed

### SVG Diagrams
```
static/img/diagrams/
  module-0/
    chapter-1-fig1-physical-vs-digital-ai.svg
    chapter-2-fig1-latency-budget.svg
  module-1/
    chapter-2-fig1-ros-node-graph.svg
```

### Photos/Screenshots
```
static/img/photos/
  humanoid-robot-example.jpg  (with descriptive name)
```

---

## Verification Checklist (Per Diagram)

Before marking chapter complete:

- [ ] Diagram uses Mermaid OR SVG (no PNG/JPG)
- [ ] Figure has sequential number within chapter
- [ ] Caption is descriptive and explains significance
- [ ] Alt text provided (in caption or separately)
- [ ] Text in diagram is readable (≥14px, high contrast)
- [ ] Color is NOT the only way to distinguish elements
- [ ] Diagram illustrates concepts, not implementation details
- [ ] Cross-referenced in chapter text
- [ ] SVG files (if any) stored in `static/img/diagrams/` with proper naming

---

## Common Mistakes to Avoid

### ❌ Wrong: Vague Caption
```markdown
```mermaid
graph TB
    A --> B --> C
```

**Figure 1**: The system.
```

### ✅ Correct: Descriptive Caption
```markdown
```mermaid
graph TB
    Sensors[Sensors] --> Perception[Perception]
    Perception --> Control[Control]
    Control --> Actuators[Actuators]
```

**Figure 1**: Simplified sensor-action loop showing unidirectional data flow from sensing to actuation in a feed-forward Physical AI system (no feedback loop).
```

---

### ❌ Wrong: Missing Figure Number
```markdown
Below is the ROS 2 architecture:

```mermaid
graph LR
    ...
```
```

### ✅ Correct: Numbered with Caption
```markdown
Figure 2 illustrates the ROS 2 node graph architecture:

```mermaid
graph LR
    ...
```

**Figure 2**: ROS 2 computation graph showing three nodes communicating via two topics, demonstrating publish-subscribe decoupling.
```

---

## Enforcement

**During Authoring**:
- Use templates from this document
- Follow naming conventions for SVG files
- Test Mermaid syntax at https://mermaid.live/ before committing

**During Review** (Constitutional Compliance Check):
- Verify all diagrams have captions and alt text
- Check accessibility (contrast, text size, color independence)
- Ensure concept-first (no implementation details leaked)

---

**Version**: 1.0.0
**Last Updated**: 2025-12-26
**Status**: Foundational (Phase 2 - BLOCKING)
