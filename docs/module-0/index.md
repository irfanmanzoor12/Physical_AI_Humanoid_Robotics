# Module 0: Foundations of Physical AI

**Prerequisites**: Undergraduate machine learning (neural networks, supervised learning), linear algebra, basic programming experience

**Learning Objectives**:
1. Distinguish Physical AI from digital AI in terms of embodiment constraints (real-time, energy, mechanical limits)
2. Explain how real-time latency, sensor noise, and actuator limits fundamentally shape robotic intelligence design
3. Analyze sensor-action loops and their role in embodied cognition
4. Evaluate design tradeoffs between reactive and deliberative control strategies in physical systems

**Estimated Read Time**: 3-5 hours

**Status**: Draft

---

## Overview

Digital AI systems like GPT, AlphaGo, and recommendation engines operate in purely computational environments where inputs are clean, actions execute instantly, and there are no physical consequences to delayed responses. **Physical AI** confronts an entirely different reality: intelligence must emerge within bodies that sense imperfectly, move slowly, consume finite energy, and interact with unpredictable physical environments under strict real-time constraints.

This module introduces **embodied intelligence** as a fundamental perspective shift. Physical embodiment is not merely an implementation detail of digital AI models—it is a **design constraint** that determines what kinds of intelligence are possible, what algorithms are viable, and how success is measured. When an AI must close a sensor-action loop at 100Hz to maintain balance, or when battery life limits computation budgets to milliwatts, traditional AI assumptions break down.

We explore four foundational topics: (1) defining Physical AI and contrasting it with digital AI, (2) analyzing the embodiment constraints that bound robotic intelligence, (3) understanding sensor-action loops as the core abstraction of Physical AI, and (4) examining how physical grounding shapes what can be learned and how intelligence manifests. These concepts prepare readers for Module 1, where we study ROS 2 as infrastructure designed specifically for embodied intelligence systems.

## Chapters

1. **[What is Physical AI?](./chapter-1.md)** — Defines Physical AI and contrasts with digital AI using embodiment as the distinguishing criterion
2. **[Embodiment Constraints](./chapter-2.md)** — Analyzes real-time latency, energy budgets, sensor noise, and mechanical limits as fundamental design parameters
3. **[Sensor-Action Loops](./chapter-3.md)** — Examines perception-action coupling and reactive vs. deliberative control strategies
4. **[Physical Grounding of Intelligence](./chapter-4.md)** — Synthesizes how physical embodiment shapes learning, generalization, and intelligence through case studies

## Key Concepts Introduced

- **Physical AI**: AI systems fundamentally shaped by physical embodiment constraints (real-time, energy, mechanics)
- **Digital AI**: AI systems operating in purely computational environments without physical embodiment
- **Embodied Intelligence**: The perspective that intelligence emerges from body-environment-computation interaction
- **Embodiment Constraints**: Real-time latency, energy budgets, sensor noise, actuator limits as design parameters
- **Sensor-Action Loop**: Continuous sense-process-act-sense feedback cycle in physical systems
- **Reactive Control**: Direct sensor-to-action mappings for time-critical responses
- **Deliberative Control**: Model-based planning and reasoning trading latency for optimality
- **Real-Time Constraint**: Strict time bounds (milliseconds) determined by physical dynamics, not computational convenience
- **Sensor Noise**: Inherent measurement errors requiring probabilistic estimation
- **Actuator Limits**: Physical bounds on force, speed, acceleration, and range of motion

[NOTE: Full canonical definitions appear in individual chapters and [Glossary](../glossary.md)]

## Module-Level Prerequisites

**Required Background Knowledge**:
- Undergraduate machine learning: neural networks, supervised learning, reinforcement learning basics
- Linear algebra: vectors, matrices, transformations
- Basic programming: loops, conditionals, functions (any language)
- Physics intuition: forces, motion, energy (high school level sufficient)

**Prerequisite Modules**: None (this is the foundational module)

## Learning Path

**Recommended Sequence**: Read chapters in order (1 → 4)

**Rationale**: Each chapter builds on previous concepts:
- Chapter 1 establishes terminology and core definitions
- Chapter 2 analyzes specific constraint categories
- Chapter 3 applies constraints to control architectures
- Chapter 4 synthesizes insights through case studies

**Independent Reading**: Not recommended—concepts are cumulative

## Preview of Future Modules

This module prepares readers for:

- **Module 1: The Robotic Nervous System (ROS 2)** — How ROS 2 provides infrastructure for embodied intelligence using biological nervous system analogies. Builds directly on sensor-action loops and real-time constraints from this module.

Advanced topics deferred to future editions:

- **Module 2: Simulation & Digital Twins** — Gazebo, Isaac Sim, and sim2real transfer for Physical AI development without hardware. **(Deferred to Hackathon II)**
- **Module 3: Vision-Language-Action Models** — Integrating foundation models with embodied control. **(Deferred to Hackathon II)**
- **Module 4: Advanced Topics** — Multi-agent systems, swarm robotics, human-robot interaction. **(Deferred to Hackathon II)**

---

## Constitutional Compliance Checklist

Before publishing, verify:

- [x] **Module Independence** (Principle II): Module is readable without requiring future modules. Forward references include explicit deferral notices.
- [x] **Scope Lock** (Principle I): Module is within approved Hackathon I scope (Module 0). No out-of-scope content developed.
- [x] **Concept-First Pedagogy** (Principle III): Overview follows WHY → WHAT → HOW structure. No installation guides or tutorials.
- [x] **Embodied Intelligence Perspective** (Principle IV): Module centers on physical constraints as design parameters.
- [x] **Academic Neutrality** (Principle V): All claims are conceptual framework (no specific unverified technical claims in overview).
- [x] **AI-Native Design** (Principle VI): Section headings are descriptive. Key concepts listed with clear previews.
- [x] **Definition Immutability** (Principle VII): All key concepts will reference canonical definitions in glossary.

---

*Module Version: 1.0.0 | Constitution Compliance: ✅ | Last Updated: December 2025*
