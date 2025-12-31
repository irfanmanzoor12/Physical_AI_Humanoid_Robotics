---
id: module-1-chapter-2
title: "Nodes as Computational Units"
sidebar_label: "Nodes as Computational Units"
description: "Examines ROS 2 nodes as the fundamental organizational unit for distributed robotic intelligence, implementing isolated computational processes that enable fault containment and coordinated sensing-action loops"
keywords: [nodes, computational-units, process-isolation, distributed-computing, fault-containment, modularity]
learning_objectives:
  - "Understand nodes as independent computational units implementing specific robotic functions"
  - "Explain how process isolation enables fault containment in physically embodied systems"
  - "Map node decomposition strategies to embodiment constraints from Module 0"
  - "Apply biological nervous system analogies to understand node organization principles"
  - "Determine appropriate node granularity based on timing, coupling, and failure domain requirements"
chapter_type: conceptual
estimated_read_time: 50
module: module-1
chapter_number: 2
prerequisites:
  - "Module 0: Foundations of Physical AI (all chapters)"
  - "Module 1, Chapter 1: Why Robots Need a Nervous System"
canonical_definitions:
  - "Node"
  - "Process Isolation"
  - "Computational Unit"
  - "Failure Domain"
tags: [architecture, nodes, modularity, isolation, distributed-systems]
---

# Nodes as Computational Units

## WHY: The Necessity of Independent Computational Units

Chapter 1 established that complex physical robots require distributed nervous-system architectures because embodiment constraints—heterogeneous timing, spatial distribution of computation, failure isolation requirements, and concurrent sensor-action loops—make monolithic control architecturally impossible. Distributed architectures decompose robot intelligence into multiple concurrent processes. But what are these processes? How should functionality be divided? What determines the boundaries between computational components?

The answer lies in recognizing that robotic nervous systems, like biological ones, are not merely distributed—they are organized into **discrete computational units** that operate independently while coordinating through communication. This organization is not an implementation convenience but a physical necessity driven by three requirements established in Module 0:

**Failure containment prevents cascade failures**: Physical robots operating in unstructured environments encounter continuous faults—sensor glitches, algorithm edge cases, communication errors, and computational anomalies. In monolithic programs, any fault crashes the entire system. A vision algorithm encountering a corrupted image frame terminates the process, halting motor control and causing a bipedal robot to fall. A path planner exceeding memory limits starves balance control of resources, producing uncontrolled motion. The physical grounding requirement (Module 0, Chapter 4) demands that systems maintain safe operation despite internal faults. This necessitates **isolating failures**: containing faults within specific computational components so they do not propagate to unaffected subsystems. Isolation requires independent computational units with separate memory spaces, separate execution contexts, and explicit communication boundaries. When one unit fails, others continue operating—possibly in degraded modes, but without catastrophic system-wide collapse.

**Functional modularity matches timescale separation**: Module 0, Chapter 2 established that different control loops operate at frequencies determined by physical process dynamics. Balance control updates at 500Hz because bipedal falling occurs on 2-5 millisecond timescales. Vision processing runs at 30Hz constrained by camera frame rates. Path planning executes at 1Hz matching environment change rates during navigation. These loops cannot share computational resources without careful scheduling because their timing requirements differ by orders of magnitude. Attempting to implement all loops in one execution context forces intricate manual scheduling that becomes unmaintainable as complexity grows. **Functional modularity**—organizing computation into independent units responsible for specific functions (sensing, perception, planning, control)—enables each function to execute at its natural frequency without interference from others. Units operate concurrently, each managing its own timing requirements. This modularity is not a software engineering preference; it is the architectural response to timing heterogeneity imposed by physical dynamics.

**Spatial locality enables distributed deployment**: Module 0, Chapter 2 identified morphological constraints: sensors and actuators are physically distributed across robot bodies, not centralized at one location. A humanoid's hand-mounted cameras must be processed near the hands to minimize latency for reactive grasping. Motor controllers reside adjacent to actuators to reduce wiring complexity. High-bandwidth sensors connect to dedicated processors with sufficient computational power. This spatial distribution of hardware—driven by mechanical, electrical, and thermal constraints—necessitates distributing software across multiple processors. But arbitrary code cannot be partitioned across machines; only **self-contained computational units** with well-defined interfaces can execute on separate processors while maintaining system coherence. Units encapsulate functionality, communicate through explicit messages, and operate independently of their physical location. Spatial locality (processing data near its source) becomes possible only when computation is organized into deployable units, not monolithic programs requiring all components to co-locate.

These requirements—failure isolation, functional modularity with timescale separation, and spatial locality—converge on a single architectural primitive: the **independent computational unit**. In ROS 2, this primitive is called a **node**.

## WHAT: Nodes as Computational Abstractions

### Canonical Definition: Node

A **node** is an independent computational unit (operating system process) implementing a specific robotic function—sensing, perception, state estimation, planning, control, or actuation—that executes concurrently with other nodes and communicates through explicit message-passing interfaces.

Nodes are **not** programming language objects, framework classes, or software modules loaded into a shared program. They are **processes**: separate memory spaces with independent execution contexts managed by the operating system. This process-level isolation is fundamental to their role in robotic nervous systems.

### Conceptual Characteristics

Nodes possess five essential characteristics that distinguish them from arbitrary software components:

**Independence**: Each node executes as an autonomous process with its own memory, its own execution thread(s), and its own lifecycle. A node starts, runs, and terminates independently of other nodes. One node's execution state—whether it is running, paused, crashed, or idle—does not directly constrain another node's execution. This independence enables concurrent operation: multiple nodes run simultaneously, each advancing its own computational tasks without synchronization beyond necessary communication. Independence is the prerequisite for parallelism and the foundation for fault isolation.

**Specialization**: Each node implements a focused function aligned with a specific responsibility in the robotic nervous system. A camera driver node acquires image frames from hardware sensors and publishes them as messages. A perception node subscribes to camera messages, processes images to detect objects, and publishes object pose estimates. A motion planner node subscribes to object poses, computes collision-free trajectories, and publishes path commands. Specialization enables functional decomposition: complex robot intelligence is partitioned into manageable, testable, replaceable components. Specialization also matches the biological nervous system pattern: distinct neural regions (visual cortex, motor cortex, cerebellum) specialize in specific functions while coordinating to produce integrated behavior.

**Isolation**: Nodes execute in separate operating system processes, providing memory isolation and fault containment. One node cannot directly access another node's internal state, variables, or data structures. All inter-node interaction occurs through explicit communication (messages sent via middleware, discussed in Chapter 3). This isolation has critical safety implications: a fault in one node—segmentation fault, infinite loop, unhandled exception—is contained within that process. The operating system terminates the faulty process without affecting others. Unaffected nodes continue executing, enabling graceful degradation. Isolation transforms catastrophic system failures into localized component failures, satisfying the physical grounding requirement for robust operation despite internal faults (Module 0, Chapter 4).

**Communication through message-passing**: Nodes do not share memory or global variables. Information flows between nodes exclusively through message-passing: one node sends a message containing data (sensor measurements, perception outputs, control commands), and other nodes receive copies of that message. This explicit communication model makes data dependencies visible—one can observe which nodes communicate and what information flows between them—and enables distribution across networked processors. Messages cross process boundaries transparently, whether processes run on the same CPU or on separate machines connected via Ethernet. Message-passing decouples sender timing from receiver timing (asynchronous communication, defined formally in Chapter 3), enabling nodes with different update rates to coordinate without blocking each other.

**Location transparency**: Where a node executes physically—which processor, which machine, which network segment—is decoupled from what it does logically. A perception node can run on the same computer as the camera driver it subscribes to, or on a remote GPU-accelerated workstation connected via network, without changing its functional behavior. The middleware (ROS 2's communication infrastructure) handles message routing across physical locations transparently. Location transparency enables optimizing computational deployment to match morphological and energetic constraints (Module 0, Chapter 2): placing vision processing near cameras to minimize latency, distributing computational load across heterogeneous processors to respect thermal limits, and adapting deployment as hardware configurations change—all without rewriting node logic.

### Canonical Definition: Process Isolation

**Process isolation** is an operating system mechanism that provides each running process (node) with a separate memory address space, preventing direct access to other processes' memory and ensuring that faults (crashes, memory corruption, infinite loops) within one process do not propagate to others.

Process isolation is the technical foundation enabling failure containment in robotic nervous systems. Without isolation, node independence would be merely a conceptual abstraction; isolation makes independence physically enforceable.

### Canonical Definition: Computational Unit

A **computational unit** is a self-contained component of a distributed system that implements a specific function, operates independently (concurrently with other units), and interacts with other units exclusively through well-defined communication interfaces.

The term "computational unit" is the abstract concept; "node" is ROS 2's concrete realization of this concept. Other robotic middleware systems implement equivalent constructs with different names (components, agents, modules), but the underlying architectural pattern—independent units communicating via messages—is universal across nervous-system architectures.

### Biological Nervous System Analogy

Biological nervous systems organize into discrete functional units that mirror the node abstraction. Sensory neurons act as specialized sensor nodes: photoreceptors in the retina convert light into neural signals and transmit them toward the visual cortex, just as a camera driver node acquires images and publishes them to perception nodes. Motor neurons function as actuator control nodes: cortical motor commands propagate to spinal motor neurons, which directly innervate muscles, analogous to high-level planning nodes sending commands to low-level motor controller nodes. Interneurons perform processing analogous to perception and planning nodes: they receive inputs from multiple sources, perform transformations (pattern recognition, prediction, decision-making), and relay outputs to other neural populations.

Each neural population operates semi-independently: neurons fire based on their inputs and internal dynamics without requiring centralized synchronization. Failures are isolated: damage to visual cortex impairs vision but does not disable motor function; cerebellar lesions affect coordination but preserve sensory processing. Communication occurs through discrete signals (action potentials) transmitted across synaptic gaps, not through shared memory or global state. Neural populations are spatially distributed across the brain's morphology, with processing localized to regions near relevant inputs or outputs (visual processing in occipital lobes near optic nerves, motor control in frontal lobes near motor output pathways).

This convergence is not metaphorical mimicry—it is **convergent evolution**. Biological and robotic nervous systems face analogous constraints (distributed sensing/actuation, heterogeneous timescales, failure risks, spatial extent) and converge on analogous solutions (independent computational units with isolation, specialization, and message-passing communication). Nodes are the software realization of principles that biology discovered through evolutionary optimization.

## HOW: Node Organization Patterns in Robotic Nervous Systems

Understanding nodes conceptually requires examining how they organize to implement distributed robot intelligence. Node organization patterns emerge from applying embodiment constraints to functional decomposition.

### Functional Decomposition by Constraint Category

Module 0, Chapter 2 categorized embodiment constraints into five types: morphological, energetic, temporal, sensory, and actuation. Each constraint category suggests natural node boundaries.

**Sensory constraints yield sensor driver nodes**: Sensors (cameras, lidars, IMUs, force sensors) produce raw measurement streams that must be acquired from hardware, timestamped, calibrated, and published. Sensor drivers are natural nodes because: (1) sensors are physically distributed across the robot morphology, suggesting localized processing near each sensor; (2) sensor failure or malfunction should not halt other subsystems; (3) sensors operate at fixed hardware rates (camera frame rates, IMU sample rates) independent of downstream processing speeds; (4) replacing or upgrading sensors should not require rewriting perception or control logic. Each sensor—or each sensor type if multiple instances exist—corresponds to a dedicated driver node.

**Perceptual processing yields perception nodes**: Raw sensor data requires transformation into meaningful representations (object detections, depth maps, semantic labels, pose estimates). Perception algorithms are computationally intensive (vision models, point cloud processing) and benefit from GPU acceleration. Perception nodes: (1) decouple perception timing from sensing timing (cameras publish at 30Hz, object detection may run at 10Hz on computationally expensive models); (2) isolate perception failures (if object detection crashes on malformed inputs, sensor drivers continue providing raw images for fallback algorithms); (3) enable spatial distribution (offloading perception to powerful remote GPUs while keeping low-latency control loops on local real-time processors); (4) support modularity (swapping object detection algorithms without changing sensor drivers or motion planners).

**State estimation yields estimation nodes**: Physical AI systems require estimating unobservable state (robot pose, object velocities, surface properties) from noisy partial observations (Module 0, Chapter 2: sensory constraints). State estimators (Kalman filters, particle filters, pose graph optimizers) fuse multiple sensor streams over time. State estimation nodes: (1) operate at rates matching filter update requirements (often intermediate between fast sensors like IMUs at 1000Hz and slow planning at 1Hz); (2) isolate estimation faults (if pose estimation diverges due to sensor failures, controllers can fall back to open-loop operation or safe-stop behaviors); (3) centralize fusion logic (multiple sensors feed one estimator rather than duplicating fusion across every consumer of state estimates).

**Planning yields planner nodes**: Deliberative planning (path planning, task planning, manipulation planning) computes goal-directed action sequences subject to constraints. Planning is computationally expensive (search, optimization) and operates at slow frequencies (1-10Hz) because environments change slowly relative to motor control loops. Planner nodes: (1) decouple planning deliberation time from control execution time (planning can take 100ms while control executes at 500Hz on previously computed plans); (2) isolate planning failures (if a planner times out or finds no feasible solution, low-level controllers maintain current behavior rather than halting); (3) enable swapping planning algorithms (A*, RRT, optimization-based planners) without changing control interfaces.

**Control yields controller nodes**: Control laws (PID controllers, inverse kinematics solvers, model-predictive controllers) compute actuator commands from desired states and current sensor feedback. Controllers operate at high frequencies (100-1000Hz) determined by physical stability requirements (Module 0, Chapter 2: temporal constraints). Controller nodes: (1) guarantee timing isolation (high-priority control loops preempt lower-priority tasks, ensuring real-time deadlines are met); (2) isolate control logic from planning and perception failures (controllers execute using last-known-good references if upstream nodes crash); (3) localize control computations near actuators to minimize command latency.

**Actuation yields actuator driver nodes**: Actuators (motors, grippers, manipulators) require low-level command interfaces (torque commands, position setpoints). Actuator drivers translate high-level control outputs into hardware-specific protocols. Actuator driver nodes: (1) encapsulate hardware interfaces (changing motor types or communication buses affects only driver nodes, not control logic); (2) enforce safety limits (drivers reject commands exceeding actuator force limits or joint ranges, preventing hardware damage); (3) isolate actuator faults (if one motor driver crashes, others continue operating, enabling partial functionality).

This decomposition—sensor drivers, perception, state estimation, planning, control, actuator drivers—mirrors the **sense-think-act** pipeline common in robotics but with critical nuance: each stage is not a monolithic component but potentially multiple specialized nodes operating concurrently with isolation and explicit communication.

### Hierarchical Organization Matching Timescale Separation

Module 0, Chapter 2 established temporal constraints: different control loops operate at vastly different frequencies. Node organization reflects this timescale hierarchy.

**Fast reactive loops**: Low-level controllers (balance control, collision avoidance reflexes) run at 100-1000Hz, reacting to immediate sensor feedback with minimal latency. These controllers typically implement tight sensor-action loops: IMU sensing → balance controller → joint torque commands, all within a few milliseconds. Fast reactive nodes: (1) execute on real-time processors with guaranteed scheduling priorities; (2) communicate via low-latency messaging (discussed in Chapter 4); (3) avoid dependencies on slow, unreliable upstream nodes (planning, high-level perception) that could introduce latency or failures.

**Mid-level coordination loops**: Manipulation controllers, footstep controllers, and tracking controllers operate at 10-100Hz. They receive goals from high-level planners (desired object grasp poses, navigation waypoints) and decompose those goals into low-level control references (joint trajectories, force profiles) executed by fast reactive controllers. Mid-level nodes: (1) bridge timescales between slow planning and fast control; (2) implement feedback control that adapts to real-time sensor data while respecting pre-computed plans; (3) isolate high-level planning failures from low-level stability (if planning stops updating goals, mid-level controllers continue executing current goals safely).

**Slow deliberative loops**: Path planners, task schedulers, and behavior arbitrators operate at 0.1-10Hz. They reason about long-horizon objectives (navigate to target locations, execute multi-step manipulation sequences) without real-time constraints. Slow deliberative nodes: (1) perform computationally expensive operations (search, optimization, learning) without blocking faster loops; (2) tolerate variable execution times (some planning queries complete in 10ms, others take 1 second); (3) communicate asynchronously with mid-level and fast nodes (planners publish goals when available; controllers execute previously published goals until updates arrive).

This hierarchical organization is not arbitrary—it is the **architectural embodiment of timescale separation** (Module 0, Chapter 2). Fast loops cannot wait for slow deliberation; slow deliberation cannot execute at fast loop rates. Nodes organized hierarchically with explicit boundaries enable each tier to operate at its natural frequency while coordinating through goal-setting and feedback.

### Canonical Definition: Failure Domain

A **failure domain** is the scope of system functionality that becomes unavailable when a specific component fails. In node-based architectures, each node defines a failure domain: when a node crashes, only the function it implements becomes unavailable, not the entire system.

Properly designed node decompositions minimize failure domain overlap: unrelated functions reside in separate nodes, ensuring their failure domains do not intersect. Related functions that must fail together (e.g., stereo camera left and right image processing, which are meaningless separately) may share a node, accepting coupled failure domains as a design tradeoff.

### Granularity Tradeoffs: Decomposition Depth

How finely should functionality be decomposed into nodes? A robot could have one giant node implementing all intelligence (violating isolation and modularity) or hundreds of tiny nodes each performing trivial operations (introducing excessive communication overhead and complexity). The answer lies in balancing tradeoffs.

**Fine-grained decomposition** (many small nodes, each highly specialized): Advantages include maximal isolation (small failure domains), flexibility (nodes can be rearranged, replaced, or scaled independently), and reusability (generic perception nodes can be shared across robots). Disadvantages include communication overhead (more inter-node messages introduce latency and bandwidth costs), coordination complexity (managing hundreds of nodes requires sophisticated orchestration), and deployment overhead (each process consumes memory and operating system resources).

**Coarse-grained decomposition** (few large nodes, each implementing broader functionality): Advantages include reduced communication (more computation occurs within nodes, avoiding message-passing costs), simpler coordination (fewer independent processes to manage), and lower deployment overhead. Disadvantages include larger failure domains (one node crash disables multiple functions), reduced flexibility (modifying one function within a large node risks breaking others), and limited spatial distribution (large nodes with tightly coupled functions cannot easily split across processors).

The optimal granularity emerges from three guidelines:

**Isolate at natural fault boundaries**: Functions that can fail independently should reside in separate nodes. Vision processing and balance control have no causal dependency (balance uses IMU and proprioception, not vision); they should be separate nodes so vision crashes do not destabilize balance. Conversely, stereo vision's left and right image processing are causally linked (both required for depth estimation); they may share a node because losing one makes the other useless.

**Separate at timing boundaries**: Functions operating at different frequencies should reside in separate nodes to enable independent scheduling. A 500Hz balance controller and a 1Hz path planner must be separate nodes; combining them forces one to match the other's rate (either wasting computation running planning at 500Hz or violating deadlines by running balance at 1Hz).

**Distribute at spatial boundaries**: Functions requiring distributed deployment should be separate nodes. Vision processing benefiting from GPU acceleration and motor control requiring real-time CPU scheduling should be separate nodes deployable to appropriate processors. Functions that must co-locate (sensor driver and low-level calibration requiring shared hardware access) may share a node.

These guidelines are not rigid rules—they are heuristics derived from embodiment constraints. Real systems exhibit tradeoffs (isolating every tiny function introduces overhead; combining unrelated functions risks failures), and designers balance constraints case-by-case. The conceptual principle is **intentional decomposition**: node boundaries should reflect physical necessities (timing, isolation, spatial distribution), not arbitrary software modularity.

## WHEN: Determining Node Boundaries in Practice

Understanding when to create separate nodes versus combining functionality into existing nodes requires evaluating specific scenarios against embodiment constraints.

### Scenario 1: Sensor Fusion for State Estimation

A bipedal robot estimates its body pose by fusing IMU measurements (1000Hz), joint encoder readings (1000Hz), and foot contact sensors (500Hz). Should sensor fusion be one node or multiple nodes?

**Analysis**: All three sensors provide proprioceptive feedback (internal body state, not external environment observations). They operate at similar high frequencies. The fusion algorithm (Extended Kalman Filter) requires all inputs to produce coherent state estimates—partial sensor sets yield degraded estimates but not independent outputs. The fusion computation is modest (matrix operations, not vision-scale processing) and runs on the same real-time processor as motor control.

**Decision**: Single state estimation node subscribing to all three sensor streams. **Rationale**: (1) No timing boundary—all sensors are high-rate and fusion runs at 500-1000Hz; (2) no spatial boundary—fusion co-locates with control on real-time processor; (3) failure coupling is acceptable—if fusion crashes, individual sensor streams are insufficient for control, so losing the fusion node disables dependent controllers regardless. Combining into one node reduces inter-node communication overhead (three sensor streams remain internal to the node rather than crossing process boundaries).

**Counterpoint**: If the robot later adds vision-based pose estimation (30Hz) to fuse with proprioceptive estimates, vision-based fusion should be a separate node due to timing mismatch (30Hz vs 1000Hz) and spatial mismatch (vision processing on GPU, proprioceptive fusion on CPU). The original proprioceptive fusion node remains intact; a new vision fusion node operates in parallel.

### Scenario 2: Object Detection Pipeline

A manipulation robot performs object detection using a multi-stage pipeline: (1) acquire RGB-D camera images, (2) preprocess images (rectification, noise filtering), (3) run deep learning object detector, (4) post-process detections (non-maximum suppression, pose estimation). Should this be one node, four nodes, or some intermediate decomposition?

**Analysis**: Stage 1 (image acquisition) is hardware-dependent and operates at camera frame rate (30Hz). Stage 2 (preprocessing) is fast, deterministic, and tightly coupled to camera calibration. Stage 3 (detection) is computationally expensive, benefits from GPU acceleration, and may run slower than camera rate (10Hz on heavy models). Stage 4 (post-processing) is fast and may incorporate context from previous detections (temporal filtering).

**Decision**: Two nodes. **Node A (camera driver + preprocessing)**: Acquires images and performs lightweight preprocessing. **Node B (detector + post-processing)**: Runs object detection and post-processes results. **Rationale**: (1) Timing boundary between stages 2 and 3—camera and preprocessing run at 30Hz, detection at 10Hz; separating allows camera to publish raw/preprocessed images at 30Hz while detection consumes at 10Hz. (2) Spatial boundary—camera driver runs on robot's embedded computer near camera hardware, detection runs on remote GPU workstation. (3) Isolation—if detection crashes (e.g., malformed inputs to neural network), camera driver continues publishing images for alternative detection methods or human teleoperation. (4) Reusability—camera driver node can serve multiple consumers (detection, visual servoing, logging) independently.

**Alternative considered**: Four separate nodes (one per stage). **Rejected**: Excessive granularity. Stages 1-2 are fast, lightweight, and tightly coupled (preprocessing depends on camera-specific calibration); splitting them introduces communication overhead with minimal isolation benefit. Stages 3-4 are also tightly coupled (post-processing depends on detector-specific output formats); splitting them complicates interfaces without clear benefit. Two-node decomposition balances isolation (camera vs detection) with efficiency (minimizing process boundaries).

### Scenario 3: Multi-Joint Arm Control

A seven-degree-of-freedom robotic arm requires inverse kinematics (IK) to compute joint angles from desired end-effector poses, and joint-level PID controllers to execute joint angle commands. Should IK and PID control be one node or two nodes?

**Analysis**: IK is computationally moderate (numerical optimization or analytical solution) and runs at desired end-effector update rate (10-100Hz depending on task). PID controllers are lightweight but run at high rate (500-1000Hz) to maintain smooth joint trajectories and reject disturbances. IK computes desired joint positions; PID controllers track those positions using motor torque commands.

**Decision**: Two nodes. **Node A (IK solver)**: Subscribes to desired end-effector poses (from manipulation planner), computes joint angle targets, publishes joint position commands at 10-100Hz. **Node B (joint controller)**: Subscribes to joint position commands, runs PID loops at 500-1000Hz, publishes motor torque commands. **Rationale**: (1) Timing boundary—IK at 10-100Hz, PID at 500-1000Hz; separating allows PID to maintain smooth high-rate tracking of IK's lower-rate updates. (2) Failure isolation—if IK solver encounters singularities or infeasible poses and crashes, PID controller continues tracking last-known joint positions, enabling safe stop. (3) Spatial boundary—IK may run on general-purpose CPU, PID controller may run on real-time embedded controller near motors.

**Counterpoint**: If arm control were simplified (e.g., direct joint position commands from planner, no IK), and PID control were not safety-critical (e.g., slow manipulation tasks with loose timing), combining them into one node might reduce overhead. But for typical manipulation scenarios with safety requirements, separation is architecturally necessary.

### Scenario 4: Autonomous Navigation

A mobile robot performs autonomous navigation requiring: (1) localization (estimating robot pose from lidar and odometry), (2) mapping (building environment map from lidar scans), (3) global path planning (computing route from current pose to goal), (4) local planning (obstacle avoidance and trajectory smoothing), (5) velocity control (executing trajectory commands). How should these functions decompose into nodes?

**Analysis**: Localization and mapping (SLAM) are tightly coupled (simultaneous localization and mapping), operate at lidar rate (10-40Hz), and are computationally expensive. Global planning is infrequent (1Hz or on-demand when goals change), computationally expensive (graph search), and requires map access. Local planning is frequent (10Hz), moderate computation (dynamic window approach, model predictive control), and requires current pose and local obstacles. Velocity control is high-rate (50-100Hz), lightweight, and safety-critical.

**Decision**: Four nodes. **Node A (SLAM)**: Fuses lidar and odometry to estimate pose and map simultaneously. **Node B (global planner)**: Computes coarse paths through map on-demand. **Node C (local planner)**: Computes fine-grained obstacle-avoiding trajectories at 10Hz. **Node D (velocity controller)**: Executes velocity commands at 50-100Hz. **Rationale**: (1) Timing boundaries separate infrequent global planning, moderate local planning, and fast control. (2) Failure isolation—SLAM crash does not halt controller (robot can execute open-loop commands or safe-stop); global planner crash does not halt local planner (continues avoiding obstacles along current path); local planner crash does not halt controller (executes last-known velocities or stops safely). (3) Spatial boundaries—SLAM may run on powerful CPU with lidar access, controller may run on embedded real-time processor near motors. (4) Reusability—SLAM node publishes pose and map consumed by other systems (manipulation, object search); global planner publishes paths visualizable for debugging; local planner publishes trajectories logged for analysis.

**Alternative considered**: Combine SLAM and global planning into one node (both use map). **Rejected**: Timing mismatch—SLAM runs continuously at 10-40Hz, global planning runs on-demand; combining forces global planner to run at SLAM rate (wasting computation) or forces SLAM to pause during global planning (risking pose estimation drift).

These scenarios illustrate a consistent pattern: **node boundaries emerge from evaluating timing constraints, failure isolation requirements, spatial distribution needs, and reusability goals** against the specific functions being decomposed. There are no universal rules (e.g., "one node per algorithm") because optimal decomposition depends on embodiment constraints, which vary across robots, tasks, and deployment contexts.

## Summary

Nodes are independent computational units—operating system processes—that implement specific robotic functions (sensing, perception, planning, control, actuation) and execute concurrently with isolation and explicit message-passing communication. They are the fundamental building blocks of distributed robotic nervous systems, analogous to neural populations in biological nervous systems.

Nodes are architecturally necessary because embodiment constraints demand: (1) **failure containment** through process isolation, preventing component faults from cascading to unaffected subsystems; (2) **functional modularity** matching timescale separation, enabling concurrent loops operating at heterogeneous frequencies determined by physical dynamics; (3) **spatial locality** supporting distributed deployment across processors matching morphological structure and computational requirements.

Node organization patterns emerge from applying embodiment constraints to functional decomposition: sensory constraints yield sensor driver nodes, perceptual processing yields perception nodes, temporal constraints yield hierarchical control layers (fast reactive, mid-level coordination, slow deliberative), and actuation constraints yield actuator driver nodes. Node granularity balances tradeoffs between fine-grained decomposition (maximal isolation, flexibility, overhead) and coarse-grained decomposition (minimal overhead, reduced isolation, limited flexibility).

Determining node boundaries requires evaluating timing constraints (separate functions operating at different frequencies), failure isolation requirements (separate functions that can fail independently), spatial distribution needs (separate functions deployable to different processors), and reusability goals (separate functions consumed by multiple downstream systems). Optimal decomposition varies across contexts but consistently reflects physical necessities—not arbitrary software modularity preferences.

Nodes provide the **structural substrate** for robotic nervous systems. They enable distributed sensing, concurrent processing, and coordinated actuation while maintaining isolation, modularity, and adaptability required by embodied intelligence. The next chapter examines how nodes coordinate—the communication patterns (topics, services, actions) that enable isolated processes to exchange information and synchronize behaviors without violating independence or introducing tight coupling.
