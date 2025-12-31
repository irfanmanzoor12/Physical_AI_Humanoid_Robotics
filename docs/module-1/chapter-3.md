---
id: module-1-chapter-3
title: "Communication Patterns: Topics, Services, Actions"
sidebar_label: "Communication Patterns"
description: "Analyzes three fundamental communication patterns in robotic nervous systems—asynchronous streaming, request-response transactions, and long-running task coordination—as architectural solutions to sensor-action loop coupling, timing heterogeneity, and hierarchical control requirements"
keywords: [topics, services, actions, asynchronous-communication, coordination-patterns, message-passing, temporal-decoupling]
learning_objectives:
  - "Understand topics as asynchronous streaming channels enabling decoupled sensor-action loops"
  - "Explain services as synchronous request-response patterns for immediate coordination requirements"
  - "Analyze actions as long-running task abstractions supporting hierarchical control with feedback and preemption"
  - "Map communication pattern selection to embodiment constraints (timing, coupling, failure isolation)"
  - "Determine appropriate patterns based on physical causality, latency budgets, and coordination semantics"
chapter_type: conceptual
estimated_read_time: 50
module: module-1
chapter_number: 3
prerequisites:
  - "Module 0: Foundations of Physical AI (all chapters)"
  - "Module 1, Chapter 1: Why Robots Need a Nervous System"
  - "Module 1, Chapter 2: Nodes as Computational Units"
canonical_definitions:
  - "Topic"
  - "Service"
  - "Action"
  - "Asynchronous Communication"
  - "Temporal Decoupling"
tags: [communication-patterns, topics, services, actions, coordination, messaging]
---

# Communication Patterns: Topics, Services, Actions

## WHY: The Necessity of Structured Communication Between Nodes

Chapter 2 established that robotic nervous systems decompose intelligence into independent computational units—nodes—that execute concurrently with process isolation. Isolation provides fault containment and independent scheduling, satisfying embodiment constraints for failure resilience and timing heterogeneity. But isolation creates a coordination problem: nodes cannot share memory or global state. How do isolated processes exchange sensor data, coordinate plans, and synchronize actuator commands?

The answer cannot be arbitrary message-passing—unstructured communication introduces tight coupling, violates timing requirements, and creates failure dependencies that undermine isolation benefits. The communication mechanism must satisfy three requirements derived from embodiment constraints established in Module 0:

**Timing decoupling preserves independent scheduling**: Module 0, Chapter 2 established that different control loops operate at vastly different frequencies: vision processing at 30Hz, balance control at 500Hz, path planning at 1Hz. Chapter 2 explained how nodes enable independent scheduling by separating functionality across processes. But if communication requires synchronization—if a fast node must wait for a slow node to receive and process every message—timing independence is lost. Communication must be **asynchronous**: senders do not block waiting for receivers, and receivers do not block senders. Asynchrony enables nodes operating at different frequencies to coordinate without forcing timing alignment.

**Coupling minimization enables modularity and graceful degradation**: Chapter 2 emphasized that nodes should fail independently, with localized failure domains. If communication creates tight coupling—where one node's operation directly depends on another node's availability and correct behavior—failures propagate, defeating isolation. Communication must enable **decoupling**: information producers provide data without knowing which consumers exist or whether they are operational, and consumers access information without depending on specific producer availability. Decoupling allows nodes to fail, restart, or be replaced without cascading disruptions.

**Coordination semantics match physical causality and control requirements**: Different coordination scenarios impose different timing, reliability, and feedback requirements determined by physical causality. Consider three scenarios: (1) Streaming sensor data from cameras to perception algorithms—data flows continuously, consumers may miss individual frames without catastrophic consequences, and producers do not need to know whether consumers successfully processed each frame. (2) Querying an inverse kinematics solver for joint angles—the requester needs an immediate, definite answer before proceeding with motion execution. (3) Commanding a robotic arm to grasp an object—the operation takes seconds, the requester needs periodic progress updates, and must be able to cancel mid-execution if force limits are exceeded. Each scenario demands different **coordination semantics**: continuous data streams, immediate request-response transactions, or long-running supervised tasks.

These requirements—timing decoupling, coupling minimization, and coordination semantics matching physical causality—demand **structured communication patterns** tailored to different interaction types. Three fundamental patterns provide this structure: **topics** for asynchronous data streaming, **services** for synchronous request-response transactions, and **actions** for long-running supervised tasks.

## WHAT: Three Coordination Patterns for Robotic Nervous Systems

### Pattern 1: Topics — Asynchronous Streaming

#### Canonical Definition: Topic

A **topic** is a named communication channel enabling asynchronous many-to-many messaging, where producer nodes send data to the channel without knowing which consumer nodes (if any) receive it, and consumer nodes receive data without knowing which producers send it.

Topics implement the architectural pattern where information producers send messages to named channels without addressing specific recipients, and information consumers register interest in specific channels to receive messages. This decouples producers from consumers, enabling selective, asynchronous information distribution. Producers and consumers are anonymous to each other—they interact only through the topic name.

#### Canonical Definition: Asynchronous Communication

**Asynchronous communication** is a message-passing model where senders transmit messages without blocking to wait for receivers to process them, and receivers consume messages at their own pace without blocking senders, enabling independent timing across communicating processes.

Asynchrony is the architectural mechanism satisfying timing decoupling requirements: nodes with different update rates exchange information without forcing rate synchronization.

#### Canonical Definition: Temporal Decoupling

**Temporal decoupling** is the architectural property where communicating processes operate at independent frequencies and timing phases without requiring synchronization, enabling heterogeneous control loops to coordinate despite vastly different update rates imposed by physical dynamics.

Temporal decoupling prevents fast loops from blocking on slow loops and slow loops from being forced to execute at fast rates. A 500Hz balance controller and a 1Hz path planner coordinate via temporally decoupled communication: the planner sends goals when available; the controller uses the most recent goal each cycle without waiting for new updates.

#### Conceptual Characteristics of Topics

**Streaming semantics**: Topics are designed for continuous data flows—sensor measurements arriving at hardware rates, perception outputs updating as detections occur, state estimates refining as filters integrate observations. Producers send messages whenever data is available; consumers receive the most recent message when they execute. If multiple messages arrive between consumer executions, intermediate messages may be skipped. This lossy streaming matches **continuous sensing** (Module 0, Chapter 2): sensors produce ongoing measurement streams, not discrete transactions.

**Decoupled timing**: Producers and consumers operate at independent frequencies without synchronization. A 1000Hz IMU driver sends at its sensor rate; a 500Hz balance controller receives every other sample; a 10Hz logging node receives at its slower rate. None of these frequencies constrain each other. If the balance controller crashes and restarts, the IMU driver continues uninterrupted. Decoupled timing satisfies **timing heterogeneity** constraints (Module 0, Chapter 2).

**Anonymous participants**: Producers do not know which consumers (if any) receive their messages. A camera driver sends images regardless of whether zero, one, or ten consumers are listening. Consumers do not know which producers send messages. An object detector receives images without knowing whether one camera, stereo cameras, or multiple distributed cameras produce them. Anonymity enables **modularity**: new consumers can be added without modifying producers; producers can be replaced without notifying consumers; failures are isolated.

**No delivery guarantees**: Producers send messages and continue execution without confirmation that consumers received or processed them. If no consumers exist, messages are discarded. If network partitions occur, messages may be lost. This lack of guarantees is essential for **decoupling**: requiring delivery confirmation would create bidirectional dependencies and introduce blocking, violating timing independence. For continuously refreshed sensor streams, individual message loss is tolerable—the next sample arrives milliseconds later.

### Pattern 2: Services — Synchronous Request-Response

#### Canonical Definition: Service

A **service** is a synchronous request-response communication pattern where a client node sends a request message to a server node and blocks until receiving a response message, implementing immediate transactional interactions for computations requiring definite results before proceeding.

Services implement one-to-one communication at each invocation: one client sends a request, one server processes it and replies. Multiple clients may call the same service, but each call is an isolated transaction.

#### Conceptual Characteristics of Services

**Transactional semantics**: Services model request-reply interactions where the requester needs a definite answer before proceeding. A motion planner requests inverse kinematics for a target pose; it cannot continue planning until it knows whether valid joint angles exist. Services provide **blocking calls**: the client sends a request and suspends execution until the server returns a response (or timeout occurs). This blocking ensures clients receive results before taking dependent actions, matching **causal dependencies** in physical systems.

**Paired request-response messages**: Every service call consists of two messages: a request containing input parameters and a response containing output results or error status. Requests and responses are **type-matched**: the service definition specifies what data the request contains and what the response provides. This pairing enables verification and prevents protocol mismatches.

**Synchronous blocking with timeout**: Clients block waiting for responses, but not indefinitely—service calls include **timeout parameters** specifying maximum wait durations. If the server does not respond within the timeout, the client receives a timeout error and regains control. Timeouts are essential for **robustness**: without them, clients would block indefinitely on failed servers, violating real-time constraints. Timeout durations reflect **temporal constraints** (Module 0, Chapter 2): real-time systems require bounded response times determined by physical dynamics.

**Direct client-server coupling**: Unlike topics where producers and consumers are anonymous, service clients explicitly address servers, and clients depend on server availability. If the server crashes, client requests fail immediately. This **tight coupling** is intentional: services model interactions where the client fundamentally depends on obtaining a result. Services make dependencies explicit, enabling failure handling: clients detect server unavailability immediately and execute fallback logic.

### Pattern 3: Actions — Long-Running Supervised Tasks

#### Canonical Definition: Action

An **action** is a communication pattern for long-running tasks requiring goal submission, periodic progress feedback, and preemption capability, enabling hierarchical control where high-level nodes assign goals to lower-level nodes and monitor execution over seconds or minutes with the ability to cancel or modify goals mid-execution.

Actions extend service semantics with **temporal duration** and **continuous monitoring**: clients send goal requests but receive periodic feedback messages reporting progress and can send cancellation requests at any time.

#### Conceptual Characteristics of Actions

**Goal-oriented semantics**: Actions model tasks defined by goals rather than immediate computations. A manipulation action receives a goal ("grasp the object at this pose"), not a function call. Goal orientation supports **abstraction**: high-level planners specify what to achieve without dictating how. This matches **hierarchical control** (Module 0, Chapter 4): slow deliberative planners set goals; fast reactive controllers determine execution methods.

**Feedback streaming during execution**: Unlike services that return a single response upon completion, actions send **periodic feedback messages** while the task executes. A grasping action reports current gripper position and contact force every 100ms. Feedback enables **monitoring**: clients track progress, detect anomalies, and make informed decisions about continuing or canceling tasks. Feedback frequency is chosen to match monitoring needs.

**Preemption capability**: Clients can send **cancel requests** to abort ongoing actions before completion. If a grasping action detects excessive force, the manipulation controller cancels immediately. Preemption enables **reactive control**: high-level goals can be abandoned when conditions change. Preemption is essential for **safety** (Module 0, Chapter 4): physical robots must halt dangerous operations quickly.

**Asynchronous goal submission with synchronous completion notification**: Clients submit goals without blocking—they send goal messages and continue executing. When the action completes, the server sends a **result message** containing final outcomes. This hybrid model balances **responsiveness** and **reliability**: clients do not block for seconds waiting for task completion, but they receive definite completion status enabling sequencing of dependent tasks.

**State tracking and error reporting**: Actions maintain state machines tracking task lifecycle: goal accepted, executing, succeeded, aborted, or canceled. If tasks fail, the result message contains **error codes and diagnostic information** explaining failure causes. State tracking enables **fault diagnosis** and **recovery**: clients distinguish between successful completion, cancellation, and failure conditions.

## HOW: Mapping Communication Patterns to Embodiment Constraints

Understanding how each pattern satisfies specific embodiment constraints clarifies when each is architecturally appropriate. Communication pattern selection reflects physical causality, timing requirements, and control semantics.

### Continuous vs Discrete Interaction

Physical systems exhibit both continuous and discrete dynamics. Sensor measurements flow continuously; motion planning queries occur discretely. Communication patterns must match interaction nature.

**Topics for continuous interaction**: Physical sensors produce measurements continuously at hardware-determined rates. Cameras capture frames at 30-60Hz. IMUs sample at 100-1000Hz. Topics enable sensor drivers to send measurements at native rates without waiting for downstream processing. If perception algorithms cannot keep up, topics deliver the most recent data when consumers execute, discarding intermediates. This lossy delivery matches **physical reality**: newer measurements supersede older ones. Topics transform hardware-rate sensing into software-available streams without forcing rate alignment.

**Services for discrete interaction**: Some coordination scenarios are fundamentally transactional: request inverse kinematics for a specific pose, query collision status for a specific trajectory, retrieve configuration at a specific moment. These interactions are discrete events requiring definite responses, not continuous streams. Services model discrete transactions: send query, receive answer, proceed. The discrete nature reflects **computational dependencies**: certain operations cannot proceed without specific results.

**Actions for extended discrete interaction**: Some discrete interactions span extended durations: execute a grasping sequence, navigate to a goal location. These are discrete in that they have definite start and end states, but continuous in that they require ongoing monitoring during execution. Actions bridge discrete and continuous: discrete goal submission and result notification, continuous feedback streaming during execution.

### Latency Tolerance vs Deadline Sensitivity

Different coordination scenarios exhibit different latency tolerances determined by physical dynamics and control requirements.

**Topics tolerate variable latency**: Sensor streams and perception outputs can tolerate variable latency because consumers use the most recent available data. If a camera frame is delayed by network congestion, perception processes the next frame that arrives on time. The system degrades gracefully: occasional delays cause missed frames, but processing continues. This latency tolerance reflects **temporal persistence** in physical systems: object poses remain valid for tens of milliseconds; missing one measurement does not invalidate control.

**Services demand bounded latency**: Request-response transactions require bounded latency because clients block waiting for responses. An inverse kinematics query with unbounded latency would freeze the motion planner indefinitely. Services enforce latency bounds via **timeouts**: if the server does not respond within the specified timeout, the client receives an error and can execute fallback logic. Timeout durations are chosen based on **deadline sensitivity**: IK solvers timeout after 100ms because trajectory planning cannot wait longer without missing control deadlines.

**Actions manage long-duration latency**: Long-running tasks inherently involve latencies spanning seconds or minutes. Navigation to a distant goal takes 30-300 seconds. Actions manage this through **asynchronous goal submission**: clients do not block during execution. Instead, feedback messages provide periodic updates, and result messages notify completion. This asynchronous model prevents deadline violations: high-level planners can monitor multiple concurrent long-duration tasks without blocking on any single task.

### Feedback vs Command Semantics

Physical control systems require both feedforward commands (open-loop control) and feedback monitoring (closed-loop control). Communication patterns support both semantics.

**Topics for feedforward command streams**: Control commands flowing from planners to actuators often use feedforward semantics: the planner computes desired trajectories and sends waypoints; actuators execute waypoints without sending acknowledgments. Topics support this pattern: planners send waypoints as continuous streams; actuators receive and execute them; no feedback confirms execution. This feedforward model matches **hierarchical control** (Module 0, Chapter 4): high-level planners issue commands; low-level controllers execute autonomously.

**Services for synchronous feedback**: Some operations require immediate feedback to proceed. Querying a collision checker for trajectory safety requires a definite yes/no answer before executing the trajectory. Requesting a map from a map server requires receiving the map data before proceeding with localization. Services provide **synchronous feedback**: the response message contains the requested information, and the client blocks until receiving it. This enforces **causal ordering**: you cannot execute a trajectory until you verify it is collision-free.

**Actions for continuous feedback during execution**: Long-running tasks require continuous monitoring to detect failures, track progress, and enable reactive adaptation. A grasping action provides continuous force feedback allowing the manipulation controller to detect slip or excessive pressure and cancel the grasp. Navigation actions provide continuous progress feedback allowing supervisory systems to detect stalled progress and trigger replanning. Actions formalize **feedback streaming** as a first-class coordination primitive, matching physical systems where continuous observation enables reactive control.

### Topics: Satisfying Sensor-Action Loop Timing

Module 0, Chapter 3 established sensor-action loops as the fundamental structure of Physical AI. Topics architecturally satisfy the timing and decoupling requirements of sensor-action loops operating at heterogeneous frequencies.

**Streaming sensor data at hardware rates**: Cameras capture at 30-60Hz, IMUs sample at 1000Hz, lidars scan at 10-40Hz. Topics enable sensor drivers to send measurements at native rates. Perception algorithms that cannot match sensor rates receive the most recent data when they execute. Control loops that execute faster than sensors receive repeated measurements. This temporal flexibility enables each loop to operate at its **physically-required frequency** without forcing global rate alignment.

**Decoupling perception from control timing**: Perception algorithms (object detection, pose estimation) run at 5-30Hz. Control loops (balance, manipulation) require 100-1000Hz. Topics decouple them: perception sends object poses at 10Hz; manipulation control receives poses, reads the most recent estimate each control cycle (100Hz), and executes using that estimate for 10 cycles until a newer estimate arrives. Control uses **temporal persistence**: the object's pose is assumed stable over 100ms timescales.

**Multi-consumer data reuse**: A camera image stream is consumed by multiple algorithms simultaneously: object detection, visual servoing, semantic segmentation, logging. Topics enable **broadcast**: the camera driver sends once; the communication infrastructure delivers copies to all consumers. This broadcast model reflects **efficient information distribution**: generating data once and distributing to many consumers minimizes redundant computation.

### Services: Satisfying Causal Dependencies

Some coordination scenarios involve **causal dependencies**: action A cannot proceed until result B is computed. Services satisfy these dependencies through synchronous, transactional semantics.

**Inverse kinematics and motion feasibility**: Before executing a reaching motion, a manipulation planner must verify the target pose is reachable. The planner calls an inverse kinematics service: request contains target pose, response contains joint angles or error. The planner blocks until response because attempting motion with unknown joint angles is meaningless. Blocking reflects **physical causality**: you cannot move to a configuration until you know what that configuration is.

**State queries and configuration retrieval**: Nodes occasionally need to query current system state. A motion planner queries current joint state before planning. A path planner queries the map server for environment geometry. These queries are **infrequent** and **require definite answers**. Services provide transaction semantics: send query, receive state, proceed with planning. Unlike topics (which stream state continuously), services enable **on-demand access**: query state only when needed.

**Parameter updates and reconfiguration**: Parameter updates require **confirmation**: did the update succeed? Services provide request-response confirmation: client sends update request, server validates parameters, applies changes, and returns success or error status. Without confirmation, clients cannot distinguish "server hasn't received update" from "server rejected invalid parameters" from "server crashed."

### Actions: Satisfying Hierarchical Control

Module 0, Chapter 4 discussed hierarchical control: high-level planning at slow frequencies (1Hz), mid-level coordination at moderate frequencies (10-100Hz), low-level control at fast frequencies (100-1000Hz). Actions satisfy hierarchical coordination requirements.

**Multi-second manipulation and navigation**: Robotic grasping takes 2-10 seconds; autonomous navigation takes 10-300 seconds. These durations vastly exceed real-time control cycles. Using services would force clients to block for seconds, violating real-time constraints. Actions enable **asynchronous goal submission**: the planner sends a grasping goal and continues monitoring the environment. The manipulation controller executes autonomously, sending periodic feedback. This asynchronous model matches **parallel task execution**: walking, looking, and manipulating occur concurrently.

**Progress monitoring for safety**: Physical tasks can fail gradually: grasping force increases as the gripper crushes an object; navigation stalls as the robot encounters unmapped obstacles. Without feedback, clients only learn of failures upon completion, wasting time and risking damage. Action feedback enables **early detection**: monitoring nodes observe force trends, detect stalled progress, and preempt tasks before harm occurs.

**Hierarchical goal delegation**: High-level task planners issue goals ("navigate to kitchen"), not detailed commands. Action servers implement operational details autonomously. This **separation of concerns** matches **timescale separation** (Module 0, Chapter 2): slow planning at 1Hz sets goals; fast execution at 10-100Hz achieves them.

## WHEN: Selecting Communication Patterns by Constraint Analysis

Choosing the appropriate communication pattern requires analyzing timing requirements, coupling semantics, failure handling needs, and coordination duration. No pattern is universally superior—each is optimal for specific constraint profiles.

### Use Topics When

**Continuous sensor streams**: Camera images, lidar scans, IMU measurements, force sensors, joint encoders. Data sources produce continuous outputs at hardware-determined rates; consumers need current values, not historical archives; timing between producers and consumers is heterogeneous; individual message loss is tolerable because data refreshes continuously.

**Perception outputs**: Object detections, pose estimates, semantic labels, occupancy maps. Perception results update periodically (1-30Hz) and are consumed by multiple downstream systems. Topics enable perception nodes to broadcast results without knowing consumers.

**State broadcasts**: Robot pose, joint states, battery levels, fault flags. State variables that multiple systems need to observe. Broadcasting via topics enables monitoring nodes, logging systems, and visualization tools to access state without modifying state providers.

**Many-to-many coordination**: When multiple producers and consumers exchange the same information type, topics enable efficient fan-in and fan-out without requiring producers to address individual consumers.

#### When NOT to Use Topics

**Immediate responses required**: If the producer must confirm that the consumer received and processed the message before proceeding—use services. Publishing queries to topics introduces race conditions and ambiguity about which results correspond to which queries.

**Delivery guarantees needed**: If every message must be reliably delivered and processed—topics are inappropriate. Message loss is inherent. Safety-critical commands should not use topics.

**Bidirectional transactions**: If the interaction is fundamentally request-reply—services directly model this. Topics require awkward correlation logic to match responses to requests.

### Use Services When

**Computational requests requiring definite results**: Inverse kinematics, collision checking, path planning queries. The requester cannot proceed without a result. Services model this causality explicitly.

**Infrequent state or parameter queries**: Requesting configuration parameters, calibration data, or hardware status occasionally is efficiently handled by services. No persistent streaming subscription needed.

**Configuration updates requiring confirmation**: Changing controller gains, updating sensor calibration. Services provide confirmation: send update request, receive success/failure response, proceed or retry.

**Short-duration synchronous operations**: Computations completing in milliseconds to hundreds of milliseconds can use blocking service calls without violating real-time constraints.

#### When NOT to Use Services

**Continuous data streams**: Streaming sensor data via services is inefficient—each call incurs request-response overhead. Topics efficiently handle continuous streams.

**Long-duration operations**: Tasks taking seconds or minutes should not use services because clients block waiting for completion, violating real-time constraints. Use actions for long tasks.

**Operations requiring progress monitoring**: If clients need periodic updates during task execution—services provide only a single response upon completion. Use actions for tasks requiring feedback.

**Broadcasting to multiple consumers**: Services are one-to-one per call. Topics efficiently broadcast to many consumers.

### Use Actions When

**Multi-second manipulation primitives**: Grasping, placing, pushing. Operations execute over 2-10+ seconds with complex multi-phase execution. Actions enable goal submission, progress feedback, and preemption.

**Autonomous navigation**: Driving to goal locations takes 10-300 seconds with dynamic replanning and obstacle avoidance. Actions enable goal submission, progress feedback, and preemption when goals become invalid.

**Trajectory execution with monitoring**: Executing pre-computed trajectories over seconds with real-time monitoring for deviation. Actions provide feedback on tracking errors and enable preemption if errors exceed safety thresholds.

**Any task requiring feedback and preemption**: If a task takes more than ~500ms, requires client monitoring during execution, and may need mid-execution cancellation—actions are appropriate.

#### When NOT to Use Actions

**Immediate computations**: If a computation completes in milliseconds—action overhead is unnecessary. Use services for immediate responses.

**Streaming data**: Actions are designed for goal-oriented tasks with completion states, not infinite data streams. Use topics.

**No feedback or preemption needed**: If a task runs to completion without monitoring or cancellation capability—actions add unnecessary complexity.

**High-frequency operations**: Calling actions at high frequency (>10Hz) introduces excessive overhead. Use topics for streaming or redesign to batch operations.

## Summary

Communication patterns—topics, services, and actions—are architectural structures enabling isolated nodes to coordinate while preserving timing independence, minimizing coupling, and matching coordination semantics to physical causality. These patterns are solutions to fundamental coordination problems in distributed embodied intelligence.

**Topics** implement asynchronous many-to-many messaging for continuous data streams. Topics satisfy timing decoupling (producers and consumers operate at independent frequencies), coupling minimization (anonymous participants fail independently), and streaming semantics (lossy delivery where newer data supersedes older data). Topics architecturally support sensor-action loops operating at heterogeneous rates and graceful degradation under component failures.

**Services** implement synchronous request-response transactions for immediate computations requiring definite results. Services satisfy causal dependencies (operations cannot proceed without results), transactional semantics (paired requests and responses with type safety), and failure visibility (explicit dependency declaration and timeout protection). Services provide blocking confirmation when physical causality demands sequential operations.

**Actions** implement long-running supervised tasks with goal submission, progress feedback, and preemption. Actions satisfy hierarchical control (high-level goal delegation with low-level autonomous execution), temporal duration (tasks spanning seconds without blocking clients), reactive adaptation (mid-execution cancellation when conditions change), and monitoring transparency (continuous progress feedback for safety).

**Pattern selection** emerges from constraint analysis: continuous streams with heterogeneous timing use topics; immediate computations with causal dependencies use services; long-running tasks with progress monitoring use actions. Selecting inappropriate patterns introduces inefficiency, fragility, or ambiguity. Appropriate pattern selection reflects physical necessities—timing, causality, duration—not software preferences.

Communication patterns provide the coordination substrate for robotic nervous systems. They enable nodes to exchange sensor data, synchronize computations, and supervise long-running tasks while maintaining the isolation, modularity, and timing independence required by embodied intelligence. The next chapter examines how real-time coordination and distributed control satisfy strict timing deadlines and spatial distribution requirements imposed by physical dynamics and morphological constraints.
