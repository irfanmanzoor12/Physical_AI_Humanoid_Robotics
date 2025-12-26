# Mermaid Diagram Examples

**Purpose**: Reusable diagram templates for textbook authors
**Usage**: Copy template, customize for your chapter, add descriptive caption

---

## Example 1: Sensor-Action Loop (Block Diagram)

```mermaid
graph TB
    Sensors[Sensors<br/>Cameras, Lidar, IMU] --> Perception[Perception<br/>Object Detection]
    Perception --> Planning[Planning<br/>Path Generation]
    Planning --> Control[Control<br/>Motor Commands]
    Control --> Actuators[Actuators<br/>Motors, Servos]
    Actuators -.->|Physical Feedback| Sensors

    style Sensors fill:#e1f5ff
    style Actuators fill:#ffe1e1
```

**Figure X**: Closed-loop sensor-action cycle in a Physical AI system. Physical feedback (dashed line) creates a continuous loop where actions affect future sensory inputs, distinguishing Physical AI from digital AI's open-loop computation.

---

## Example 2: Digital AI vs Physical AI (Comparison)

```mermaid
graph LR
    subgraph Digital AI
        Input1[Clean Input] --> Model1[AI Model]
        Model1 --> Output1[Output]
    end

    subgraph Physical AI
        Sensors2[Noisy Sensors] --> Perception2[Perception]
        Perception2 --> Planning2[Planning]
        Planning2 --> Control2[Control]
        Control2 --> Actuators2[Actuators]
        Actuators2 -.->|Real-Time Feedback| Sensors2
    end

    style Input1 fill:#d4edda
    style Sensors2 fill:#ffe1e1
```

**Figure X**: Architectural comparison between digital AI (left) and Physical AI (right). Digital AI operates on clean inputs with open-loop processing, while Physical AI contends with sensor noise and closed-loop feedback constrained by real-time requirements.

---

## Example 3: ROS 2 Topic Communication (Sequence Diagram)

```mermaid
sequenceDiagram
    participant Camera as Camera Node
    participant Topic as Topic<br/>/image_raw
    participant Vision as Vision Node

    loop Every 30ms (33Hz)
        Camera->>Topic: publish(Image msg)
        Topic->>Vision: deliver(Image msg)
        Vision->>Vision: process image
    end

    Note over Camera,Vision: Asynchronous pub/sub<br/>No direct coupling
```

**Figure X**: ROS 2 publish-subscribe communication via topics. Camera node publishes images at 33Hz without knowing which nodes subscribe. Vision node receives messages asynchronously, demonstrating loose coupling characteristic of ROS 2 topics.

---

## Example 4: Reactive vs Deliberative Control (Flowchart)

```mermaid
flowchart TD
    Start([Sense Environment]) --> Check{Time<br/>Critical?}

    Check -->|Yes<br/>Obstacle nearby| Reactive[Reactive Control<br/>Direct sensor-to-action]
    Check -->|No<br/>Plan ahead| Deliberative[Deliberative Control<br/>Model-based planning]

    Reactive --> FastAct[Execute immediately<br/>1-10ms latency]
    Deliberative --> SlowAct[Plan then execute<br/>100-1000ms latency]

    FastAct --> Sense2([Sense Again])
    SlowAct --> Sense2

    style Reactive fill:#ffe1e1
    style Deliberative fill:#e1f5ff
```

**Figure X**: Decision flow between reactive and deliberative control strategies based on time criticality. Reactive control prioritizes speed (1-10ms) for obstacle avoidance, while deliberative control trades latency (100-1000ms) for optimality in path planning.

---

## Example 5: Robot State Machine (State Diagram)

```mermaid
stateDiagram-v2
    [*] --> Idle: Power On

    Idle --> Navigating: Start Navigation
    Navigating --> Idle: Goal Reached
    Navigating --> ObstacleAvoidance: Obstacle Detected

    ObstacleAvoidance --> Navigating: Obstacle Cleared
    ObstacleAvoidance --> Emergency: Collision Imminent

    Emergency --> Idle: Manual Reset
    Emergency --> [*]: Shutdown

    note right of Navigating
        Normal operation
        Following planned path
    end note

    note right of Emergency
        Safety-critical state
        All motion stopped
    end note
```

**Figure X**: Simplified robot state machine showing transitions between operational modes. Emergency state is triggered by imminent collision and requires manual reset, demonstrating safety-critical state handling in Physical AI systems.

---

## Example 6: Latency Budget Breakdown (Block Diagram with Timing)

```mermaid
graph LR
    Sensors[Sensors<br/>5ms] --> Perception[Perception<br/>30ms]
    Perception --> Planning[Planning<br/>50ms]
    Planning --> Control[Control<br/>10ms]
    Control --> Actuators[Actuators<br/>5ms]

    Total[Total: 100ms<br/>10Hz Control Loop]

    style Sensors fill:#e1f5ff
    style Perception fill:#fff9e1
    style Planning fill:#fff9e1
    style Control fill:#fff9e1
    style Actuators fill:#ffe1e1
    style Total fill:#d4edda
```

**Figure X**: Latency budget allocation in a 100ms control loop (10Hz). Perception and planning consume 80% of available time, leaving tight margins for sensing and actuation. Real-time constraints force architectural tradeoffs between deliberation depth and loop frequency.

---

## Example 7: ROS 2 Service Call (Sequence Diagram)

```mermaid
sequenceDiagram
    participant Client as Client Node
    participant Service as Service<br/>/get_plan
    participant Server as Server Node

    Client->>Service: request(start, goal)
    Service->>Server: deliver request

    Server->>Server: compute path<br/>(may take time)

    Server->>Service: response(path)
    Service->>Client: deliver response

    Note over Client,Server: Synchronous request/response<br/>Client blocks until reply
```

**Figure X**: ROS 2 service call pattern showing synchronous request-response communication. Unlike topics (asynchronous), services block the client until the server computes and returns a response, suitable for one-time queries like path planning.

---

## Usage Instructions

1. **Copy template** matching your diagram type
2. **Customize nodes/labels** with your specific content
3. **Update caption** to explain significance
4. **Test rendering** at https://mermaid.live/
5. **Embed in chapter** with figure number

**Remember**:
- Keep diagrams simple (≤7 nodes ideal)
- Use descriptive node labels
- Add timing info for real-time concepts
- Explain in caption WHY diagram matters, not just WHAT it shows
