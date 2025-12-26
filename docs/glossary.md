# Glossary: Physical AI & Humanoid Robotics

This glossary contains canonical definitions for all key terms in the textbook. Each term is defined exactly once; subsequent uses in chapters reference these canonical definitions.

**Purpose**: Provide authoritative, reusable definitions for AI-native applications (RAG chatbots, semantic search)

**Format**: Each definition includes YAML front matter with structured metadata for machine processing

---

## How to Use This Glossary

- **Alphabetical Organization**: Terms listed A-Z for quick reference
- **Canonical Definitions**: Each term defined formally with 1-3 sentences
- **Context Links**: Points to where term was first introduced in textbook
- **Related Concepts**: Cross-references to build knowledge graph
- **Citations**: Primary sources for verifiability

---

## A

### Actuator Limits

---
term: actuator-limits
display_term: "Actuator Limits"
definition: "Physical constraints on robotic actuators including maximum force/torque, speed, acceleration, range of motion, and power consumption that bound the space of achievable actions."
context: module-0-chapter-2
related_terms:
  - embodiment-constraints
  - real-time-constraint
  - sensor-action-loop
citations:
  - pfeifer2006body
usage_notes: "Unlike software systems that can execute arbitrary commands instantly, physical actuators require time to move, consume energy, and have mechanical limits on force output."
---

**Definition**: Physical constraints on robotic actuators including maximum force/torque, speed, acceleration, range of motion, and power consumption that bound the space of achievable actions.

**Context**: First defined in [Module 0, Chapter 2: Embodiment Constraints](./module-0/chapter-2.md)

**Related Concepts**: [Embodiment Constraints](#embodiment-constraints), [Real-Time Constraint](#real-time-constraint), [Sensor-Action Loop](#sensor-action-loop)

**Usage Notes**: Unlike software systems that can execute arbitrary commands instantly, physical actuators require time to move, consume energy, and have mechanical limits on force output.

**References**: Pfeifer & Bongard (2006)

---

## D

### Deliberative Control

---
term: deliberative-control
display_term: "Deliberative Control"
definition: "A control strategy that uses explicit reasoning, planning, and world models to select actions, trading computational time for optimality at the cost of increased latency."
context: module-0-chapter-3
related_terms:
  - reactive-control
  - sensor-action-loop
  - real-time-constraint
synonyms:
  - "Model-Based Control (see: deliberative-control)"
  - "Planning-Based Control (see: deliberative-control)"
citations:
  - brooks1991intelligence
usage_notes: "Deliberative control is appropriate when action latency can be tolerated and the environment is predictable. Contrast with reactive control for time-critical scenarios."
---

**Definition**: A control strategy that uses explicit reasoning, planning, and world models to select actions, trading computational time for optimality at the cost of increased latency.

**Context**: First defined in [Module 0, Chapter 3: Sensor-Action Loops](./module-0/chapter-3.md)

**Related Concepts**: [Reactive Control](#reactive-control), [Sensor-Action Loop](#sensor-action-loop), [Real-Time Constraint](#real-time-constraint)

**Synonyms**: Model-Based Control, Planning-Based Control

**Usage Notes**: Deliberative control is appropriate when action latency can be tolerated and the environment is predictable. Contrast with reactive control for time-critical scenarios.

**References**: Brooks (1991)

---

### Digital AI

---
term: digital-ai
display_term: "Digital AI"
definition: "Artificial intelligence systems that operate in purely computational environments without physical embodiment constraints, such as language models, game-playing agents, and data analysis systems."
context: module-0-chapter-1
related_terms:
  - physical-ai
  - embodied-intelligence
synonyms:
  - "Computational AI (see: digital-ai)"
  - "Disembodied AI (see: digital-ai)"
citations:
  - brooks1991intelligence
usage_notes: "Digital AI systems like GPT, AlphaGo, and recommendation engines process inputs and produce outputs without real-time constraints, energy budgets, or sensor noise. This is the default assumption in most AI/ML research."
---

**Definition**: Artificial intelligence systems that operate in purely computational environments without physical embodiment constraints, such as language models, game-playing agents, and data analysis systems.

**Context**: First defined in [Module 0, Chapter 1: What is Physical AI?](./module-0/chapter-1.md)

**Related Concepts**: [Physical AI](#physical-ai), [Embodied Intelligence](#embodied-intelligence)

**Synonyms**: Computational AI, Disembodied AI

**Usage Notes**: Digital AI systems like GPT, AlphaGo, and recommendation engines process inputs and produce outputs without real-time constraints, energy budgets, or sensor noise. This is the default assumption in most AI/ML research.

**References**: Brooks (1991)

---

## E

### Embodied Intelligence

---
term: embodied-intelligence
display_term: "Embodied Intelligence"
definition: "The perspective that intelligence emerges from the interaction between computational processes, physical bodies, and environmental dynamics, rather than from abstract symbolic reasoning alone."
context: module-0-chapter-1
related_terms:
  - physical-ai
  - sensor-action-loop
  - embodiment-constraints
citations:
  - brooks1991intelligence
  - pfeifer2006body
usage_notes: "Embodied intelligence emphasizes that the body is not just a vehicle for the brain/computer, but actively shapes what can be learned and how intelligence manifests."
---

**Definition**: The perspective that intelligence emerges from the interaction between computational processes, physical bodies, and environmental dynamics, rather than from abstract symbolic reasoning alone.

**Context**: First defined in [Module 0, Chapter 1: What is Physical AI?](./module-0/chapter-1.md)

**Related Concepts**: [Physical AI](#physical-ai), [Sensor-Action Loop](#sensor-action-loop), [Embodiment Constraints](#embodiment-constraints)

**Usage Notes**: Embodied intelligence emphasizes that the body is not just a vehicle for the brain/computer, but actively shapes what can be learned and how intelligence manifests.

**References**: Brooks (1991), Pfeifer & Bongard (2006)

---

### Embodiment Constraints

---
term: embodiment-constraints
display_term: "Embodiment Constraints"
definition: "The set of physical limitations imposed on robotic systems including real-time latency requirements, energy budgets, computational resource bounds, sensor noise, and mechanical actuator limits that fundamentally shape AI system design."
context: module-0-chapter-2
related_terms:
  - physical-ai
  - real-time-constraint
  - sensor-noise
  - actuator-limits
citations:
  - pfeifer2006body
usage_notes: "Embodiment constraints are not bugs to be fixed, but fundamental design parameters that drive architectural choices in Physical AI systems."
---

**Definition**: The set of physical limitations imposed on robotic systems including real-time latency requirements, energy budgets, computational resource bounds, sensor noise, and mechanical actuator limits that fundamentally shape AI system design.

**Context**: First defined in [Module 0, Chapter 2: Embodiment Constraints](./module-0/chapter-2.md)

**Related Concepts**: [Physical AI](#physical-ai), [Real-Time Constraint](#real-time-constraint), [Sensor Noise](#sensor-noise), [Actuator Limits](#actuator-limits)

**Usage Notes**: Embodiment constraints are not bugs to be fixed, but fundamental design parameters that drive architectural choices in Physical AI systems.

**References**: Pfeifer & Bongard (2006)

---

## P

### Physical AI

---
term: physical-ai
display_term: "Physical AI"
definition: "Artificial intelligence systems whose computational processes are fundamentally constrained and shaped by embodiment in physical bodies that sense and act in the real world, subject to real-time, energy, and mechanical limitations."
context: module-0-chapter-1
related_terms:
  - embodied-intelligence
  - digital-ai
  - sensor-action-loop
  - embodiment-constraints
synonyms:
  - "Embodied AI (see: physical-ai)"
  - "Robotic Intelligence (see: physical-ai)"
citations:
  - brooks1991intelligence
  - pfeifer2006body
usage_notes: "Distinguish from 'digital AI' (purely computational systems like GPT, AlphaGo) and 'AI for robotics' (applying digital AI to robot tasks without embodiment perspective). Physical AI treats embodiment as fundamental constraint, not an afterthought."
---

**Definition**: Artificial intelligence systems whose computational processes are fundamentally constrained and shaped by embodiment in physical bodies that sense and act in the real world, subject to real-time, energy, and mechanical limitations.

**Context**: First defined in [Module 0, Chapter 1: What is Physical AI?](./module-0/chapter-1.md)

**Related Concepts**: [Embodied Intelligence](#embodied-intelligence), [Digital AI](#digital-ai), [Sensor-Action Loop](#sensor-action-loop), [Embodiment Constraints](#embodiment-constraints)

**Synonyms**: Embodied AI, Robotic Intelligence

**Usage Notes**: Distinguish from "digital AI" (purely computational systems like GPT, AlphaGo) and "AI for robotics" (applying digital AI to robot tasks without embodiment perspective). Physical AI treats embodiment as fundamental constraint, not an afterthought.

**References**: Brooks (1991), Pfeifer & Bongard (2006)

---

## R

### Reactive Control

---
term: reactive-control
display_term: "Reactive Control"
definition: "A control strategy that directly maps sensory inputs to motor outputs without explicit reasoning or planning, enabling fast responses at the cost of limited optimality."
context: module-0-chapter-3
related_terms:
  - deliberative-control
  - sensor-action-loop
  - real-time-constraint
synonyms:
  - "Behavior-Based Control (see: reactive-control)"
  - "Reflex-Based Control (see: reactive-control)"
citations:
  - brooks1991intelligence
usage_notes: "Reactive control is essential for time-critical tasks like obstacle avoidance where planning latency is unacceptable. Often combined with deliberative control in hybrid architectures."
---

**Definition**: A control strategy that directly maps sensory inputs to motor outputs without explicit reasoning or planning, enabling fast responses at the cost of limited optimality.

**Context**: First defined in [Module 0, Chapter 3: Sensor-Action Loops](./module-0/chapter-3.md)

**Related Concepts**: [Deliberative Control](#deliberative-control), [Sensor-Action Loop](#sensor-action-loop), [Real-Time Constraint](#real-time-constraint)

**Synonyms**: Behavior-Based Control, Reflex-Based Control

**Usage Notes**: Reactive control is essential for time-critical tasks like obstacle avoidance where planning latency is unacceptable. Often combined with deliberative control in hybrid architectures.

**References**: Brooks (1991)

---

### Real-Time Constraint

---
term: real-time-constraint
display_term: "Real-Time Constraint"
definition: "The requirement that a robotic system must produce outputs (actions) within strict time bounds measured in milliseconds to tens of milliseconds, determined by physical process dynamics rather than computational convenience."
context: module-0-chapter-2
related_terms:
  - embodiment-constraints
  - sensor-action-loop
  - physical-ai
citations:
  - pfeifer2006body
usage_notes: "Real-time constraints differ from 'fast computation' - a delayed correct answer is often worse than an approximate timely answer in physical systems."
---

**Definition**: The requirement that a robotic system must produce outputs (actions) within strict time bounds measured in milliseconds to tens of milliseconds, determined by physical process dynamics rather than computational convenience.

**Context**: First defined in [Module 0, Chapter 2: Embodiment Constraints](./module-0/chapter-2.md)

**Related Concepts**: [Embodiment Constraints](#embodiment-constraints), [Sensor-Action Loop](#sensor-action-loop), [Physical AI](#physical-ai)

**Usage Notes**: Real-time constraints differ from "fast computation" - a delayed correct answer is often worse than an approximate timely answer in physical systems.

**References**: Pfeifer & Bongard (2006)

---

## S

### Sensor-Action Loop

---
term: sensor-action-loop
display_term: "Sensor-Action Loop"
definition: "The continuous cycle of sensing the environment, processing sensory data, selecting actions, executing those actions via actuators, and sensing the resulting environmental changes, forming a closed feedback loop fundamental to embodied intelligence."
context: module-0-chapter-3
related_terms:
  - physical-ai
  - embodied-intelligence
  - reactive-control
  - deliberative-control
  - real-time-constraint
synonyms:
  - "Perception-Action Loop (see: sensor-action-loop)"
  - "Sense-Think-Act Cycle (see: sensor-action-loop)"
citations:
  - brooks1991intelligence
  - pfeifer2006body
usage_notes: "The sensor-action loop is what distinguishes Physical AI from digital AI - the physical world provides continuous feedback that shapes and constrains behavior."
---

**Definition**: The continuous cycle of sensing the environment, processing sensory data, selecting actions, executing those actions via actuators, and sensing the resulting environmental changes, forming a closed feedback loop fundamental to embodied intelligence.

**Context**: First defined in [Module 0, Chapter 3: Sensor-Action Loops](./module-0/chapter-3.md)

**Related Concepts**: [Physical AI](#physical-ai), [Embodied Intelligence](#embodied-intelligence), [Reactive Control](#reactive-control), [Deliberative Control](#deliberative-control), [Real-Time Constraint](#real-time-constraint)

**Synonyms**: Perception-Action Loop, Sense-Think-Act Cycle

**Usage Notes**: The sensor-action loop is what distinguishes Physical AI from digital AI - the physical world provides continuous feedback that shapes and constrains behavior.

**References**: Brooks (1991), Pfeifer & Bongard (2006)

---

### Sensor Noise

---
term: sensor-noise
display_term: "Sensor Noise"
definition: "Random or systematic errors in sensor measurements caused by environmental factors, hardware limitations, and physical measurement processes, requiring robust estimation and filtering techniques."
context: module-0-chapter-2
related_terms:
  - embodiment-constraints
  - sensor-action-loop
  - physical-ai
citations:
  - pfeifer2006body
usage_notes: "Unlike digital AI systems with clean inputs, Physical AI must handle inherently noisy sensory data. This drives the need for probabilistic reasoning and state estimation."
---

**Definition**: Random or systematic errors in sensor measurements caused by environmental factors, hardware limitations, and physical measurement processes, requiring robust estimation and filtering techniques.

**Context**: First defined in [Module 0, Chapter 2: Embodiment Constraints](./module-0/chapter-2.md)

**Related Concepts**: [Embodiment Constraints](#embodiment-constraints), [Sensor-Action Loop](#sensor-action-loop), [Physical AI](#physical-ai)

**Usage Notes**: Unlike digital AI systems with clean inputs, Physical AI must handle inherently noisy sensory data. This drives the need for probabilistic reasoning and state estimation.

**References**: Pfeifer & Bongard (2006)

---

*Additional terms will be added as chapters are authored. All definitions follow the canonical schema in `specs/001-physical-ai-textbook/contracts/definition-schema.md`.*

---

**Glossary Version**: 1.0.0 | **Last Updated**: December 2025
