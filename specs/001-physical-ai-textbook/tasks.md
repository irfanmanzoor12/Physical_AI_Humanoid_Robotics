# Tasks: Physical AI & Humanoid Robotics Textbook

**Input**: Design documents from `/specs/001-physical-ai-textbook/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Note**: This is a textbook authoring project. Tasks focus on content creation, not software development. No tests are required (content quality validated through Constitutional compliance checks).

**Organization**: Tasks are grouped by user story (Module 0 = US1, Module 1 = US2-US3) to enable independent module development and delivery.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (independent chapters, no dependencies)
- **[Story]**: Which user story/module this task belongs to (US1=Module 0, US2=Module 1 Chapters 1-4, US3=Module 1 Chapters 5-6 + Integration)
- Include exact file paths in descriptions

## Path Conventions

- **Content**: `docs/` at repository root (Docusaurus standard)
- **Planning docs**: `specs/001-physical-ai-textbook/`
- **Templates**: `specs/001-physical-ai-textbook/contracts/`

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Initialize Docusaurus project and establish textbook infrastructure

- [ ] T001 Initialize Docusaurus v3 project with npm install
- [ ] T002 Configure Docusaurus in docusaurus.config.js (site title: "Physical AI & Humanoid Robotics", base URL, theme config)
- [ ] T003 [P] Install and configure Mermaid plugin for diagram rendering
- [ ] T004 [P] Install and configure KaTeX plugin for mathematical notation
- [ ] T005 [P] Create docs/intro.md as textbook landing page with overview and navigation guide
- [ ] T006 [P] Initialize bibliography.bib file for BibTeX citations
- [ ] T007 [P] Create docs/glossary.md with YAML front matter structure for canonical definitions
- [ ] T008 Configure sidebars.js with module-based navigation structure (Module 0, Module 1, Glossary)
- [ ] T009 [P] Setup static/ directory for image assets with size limits (<500KB per Constitution)
- [ ] T010 Verify local preview works (npm start) and site renders correctly

**Checkpoint**: Docusaurus infrastructure ready for content authoring

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Create module templates and shared infrastructure that ALL modules depend on

**⚠️ CRITICAL**: No module content work can begin until this phase is complete

- [X] T011 Create docs/module-0/ directory structure with index.md placeholder
- [X] T012 Create docs/module-1/ directory structure with index.md placeholder
- [X] T013 [P] Add foundational citations to bibliography.bib (Brooks "Intelligence without representation", Pfeifer "How the Body Shapes the Way We Think", ROS 2 Design documentation)
- [X] T014 [P] Create Mermaid diagram examples in specs/contracts/diagram-examples.md (block diagram, sequence diagram, flowchart, state diagram)
- [X] T015 Document Constitutional compliance checklist in docs/intro.md for authors to reference; comprehensive authoring guidelines created in specs/authoring-guidelines/

**Checkpoint**: Foundation ready ✅ - module authoring can now begin in parallel

**Phase 2 Deliverables** (COMPLETED):
- Module directory structure with comprehensive index files
- Citation infrastructure and bibliography with foundational sources
- Diagram conventions and reusable Mermaid templates
- Metadata schema for RAG/personalization/translation support
- Authoring guardrails checklist enforcing Constitutional compliance

---

## Phase 3: User Story 1 - Module 0: Foundations of Physical AI (Priority: P1) 🎯 MVP

**Goal**: Graduate students can distinguish Physical AI from digital AI and explain embodiment constraints

**Independent Test**: Reader completes Module 0 and can articulate key differences between digital AI and Physical AI in terms of real-time constraints, sensor-action loops, and physical grounding (measured via self-assessment or comprehension questions)

### Module 0 Setup

- [ ] T016 [US1] Create docs/module-0/index.md using module template with learning objectives, chapter list, and prerequisites

### Module 0 Chapter 1: What is Physical AI?

- [ ] T017 [P] [US1] Create docs/module-0/chapter-1.md following WHY→WHAT→HOW→WHEN template structure
- [ ] T018 [P] [US1] Write WHY section explaining need for embodiment perspective (problem: digital AI abstractions insufficient for physical robots)
- [ ] T019 [US1] Write WHAT section defining Physical AI canonically with formal definition (add to docs/glossary.md with YAML schema)
- [ ] T020 [US1] Write HOW section explaining how embodiment shapes intelligence (real-time constraints, sensor noise, mechanical limits)
- [ ] T021 [US1] Write WHEN section with use cases contrasting digital AI vs Physical AI systems
- [ ] T022 [US1] Create Mermaid block diagram comparing digital AI (linear input→model→output) vs Physical AI (closed-loop sensor-action) in docs/module-0/chapter-1.md
- [ ] T023 [US1] Add citations to bibliography.bib for Brooks, Pfeifer, and inline reference in chapter-1.md
- [ ] T024 [US1] Update docs/glossary.md with canonical definitions for "Physical AI", "Digital AI", "Embodied Intelligence"
- [ ] T025 [US1] Review chapter-1.md against Constitutional checklist (concept-first ✅, semantic self-containment ✅, verifiable ✅, accessible ✅)

### Module 0 Chapter 2: Embodiment Constraints

- [ ] T026 [P] [US1] Create docs/module-0/chapter-2.md following WHY→WHAT→HOW→WHEN template
- [ ] T027 [US1] Write WHY section explaining why constraints matter (failures when ignored, design implications)
- [ ] T028 [US1] Write WHAT section defining four constraint categories: real-time latency, energy budgets, computational limits, mechanical constraints
- [ ] T029 [US1] Write HOW section with technical details on each constraint type (ms latency requirements, battery life, actuator speed limits, sensor noise characteristics)
- [ ] T030 [US1] Write WHEN section with examples showing how constraints drive architectural choices
- [ ] T031 [US1] Create Mermaid flowchart showing latency budget breakdown (sensor→perception→planning→control→actuator) in chapter-2.md
- [ ] T032 [US1] Add definitions to docs/glossary.md: "Real-Time Constraint", "Sensor Noise", "Actuator Limits"
- [ ] T033 [US1] Review chapter-2.md against Constitutional checklist

### Module 0 Chapter 3: Sensor-Action Loops

- [ ] T034 [P] [US1] Create docs/module-0/chapter-3.md following WHY→WHAT→HOW→WHEN template
- [ ] T035 [US1] Write WHY section explaining perception-action coupling necessity in physical systems
- [ ] T036 [US1] Write WHAT section defining sensor-action loop with biological analogy (reflex arc)
- [ ] T037 [US1] Write HOW section contrasting reactive vs deliberative control, feedback vs feedforward mechanisms
- [ ] T038 [US1] Write WHEN section with use cases for different control strategies (obstacle avoidance = reactive, manipulation = deliberative)
- [ ] T039 [US1] Create Mermaid sequence diagram showing sensor-action loop timing in chapter-3.md
- [ ] T040 [US1] Add definitions to docs/glossary.md: "Sensor-Action Loop", "Reactive Control", "Deliberative Control"
- [ ] T041 [US1] Review chapter-3.md against Constitutional checklist

### Module 0 Chapter 4: Physical Grounding of Intelligence

- [ ] T042 [P] [US1] Create docs/module-0/chapter-4.md following WHY→WHAT→HOW→WHEN template
- [ ] T043 [US1] Write WHY section explaining symbolic vs sensorimotor grounding debate
- [ ] T044 [US1] Write WHAT section defining physical grounding and affordances
- [ ] T045 [US1] Write HOW section with case studies: humanoid balance (inverted pendulum + real-time feedback), manipulation (grasp affordances), navigation (SLAM + embodied mapping)
- [ ] T046 [US1] Write WHEN section synthesizing when physical grounding is essential vs when abstraction suffices
- [ ] T047 [US1] Create Mermaid block diagram for humanoid balance control architecture in chapter-4.md
- [ ] T048 [US1] Add case study citations to bibliography.bib (humanoid robotics papers, affordance theory)
- [ ] T049 [US1] Add definitions to docs/glossary.md: "Physical Grounding", "Affordance", "Sensorimotor Intelligence"
- [ ] T050 [US1] Review chapter-4.md against Constitutional checklist

### Module 0 Finalization

- [ ] T051 [US1] Review all Module 0 chapters for definition consistency (no contradictory redefinitions)
- [ ] T052 [US1] Verify all Module 0 citations in bibliography.bib have valid DOIs or stable URLs
- [ ] T053 [US1] Run accessibility audit on Module 0 (WCAG 2.1 AA): alt text, semantic headings, keyboard navigation
- [ ] T054 [US1] Update docs/module-0/index.md with final chapter summaries and estimated read time
- [ ] T055 [US1] Test local build (npm run build) and verify Module 0 renders without errors

**Checkpoint**: At this point, Module 0 (User Story 1) is complete, independently readable, and constitutionally compliant. This is the MVP—textbook is publishable with just Module 0.

---

## Phase 4: User Story 2 - Module 1 Core (ROS 2 Foundation) (Priority: P1)

**Goal**: Engineers understand ROS 2 as robotic nervous system and can reason about communication patterns based on physical constraints

**Independent Test**: Reader completes Module 1 Chapters 1-4 and can explain ROS 2 nodes, topics, and services using biological nervous system analogies, selecting appropriate patterns based on latency/feedback requirements

### Module 1 Setup

- [ ] T056 [US2] Create docs/module-1/index.md using module template with Module 0 as prerequisite, learning objectives for ROS 2 nervous system understanding

### Module 1 Chapter 1: ROS 2 as Nervous System

- [ ] T057 [P] [US2] Create docs/module-1/chapter-1.md following WHY→WHAT→HOW→WHEN template
- [ ] T058 [US2] Write WHY section explaining need for distributed architecture in Physical AI (sensor distribution, computational parallelism, modularity)
- [ ] T059 [US2] Write WHAT section defining ROS 2 with nervous system analogy (nodes=neurons, topics=synapses)
- [ ] T060 [US2] Write HOW section contrasting ROS 1 vs ROS 2 (real-time, security, multi-robot capabilities)
- [ ] T061 [US2] Write WHEN section with use cases for ROS 2 vs alternatives (embedded RTOS, custom middleware)
- [ ] T062 [US2] Create Mermaid block diagram mapping biological nervous system to ROS 2 architecture in chapter-1.md
- [ ] T063 [US2] Add ROS 2 Design documentation and key papers to bibliography.bib
- [ ] T064 [US2] Add definitions to docs/glossary.md: "ROS 2", "Distributed Architecture", "Middleware"
- [ ] T065 [US2] Review chapter-1.md against Constitutional checklist

### Module 1 Chapter 2: Nodes and Computational Units

- [ ] T066 [P] [US2] Create docs/module-1/chapter-2.md following WHY→WHAT→HOW→WHEN template
- [ ] T067 [US2] Write WHY section explaining encapsulation and process isolation benefits
- [ ] T068 [US2] Write WHAT section defining ROS 2 nodes with neuron analogy (encapsulated computation, lifecycle states)
- [ ] T069 [US2] Write HOW section explaining lifecycle management (inactive, active, finalized), composable nodes, component architecture
- [ ] T070 [US2] Write WHEN section with examples of node granularity choices (monolithic vs microservices in robotics)
- [ ] T071 [US2] Create Mermaid state diagram showing node lifecycle transitions in chapter-2.md
- [ ] T072 [US2] Add definitions to docs/glossary.md: "ROS 2 Node", "Node Lifecycle", "Composable Node"
- [ ] T073 [US2] Review chapter-2.md against Constitutional checklist

### Module 1 Chapter 3: Topics and Information Flow

- [ ] T074 [P] [US2] Create docs/module-1/chapter-3.md following WHY→WHAT→HOW→WHEN template
- [ ] T075 [US2] Write WHY section explaining publish-subscribe pattern necessity for sensor data streaming
- [ ] T076 [US2] Write WHAT section defining ROS 2 topics with synaptic analogy (many-to-many communication, decoupled publishers/subscribers)
- [ ] T077 [US2] Write HOW section explaining Quality of Service (QoS) policies (reliability, durability, history), DDS middleware role
- [ ] T078 [US2] Write WHEN section contrasting topics vs services vs actions (use topics for high-frequency sensor data, asynchronous streams)
- [ ] T079 [US2] Create Mermaid sequence diagram showing topic-based sensor data flow (camera→perception nodes) in chapter-3.md
- [ ] T080 [US2] Add definitions to docs/glossary.md: "ROS 2 Topic", "Publish-Subscribe", "Quality of Service (QoS)"
- [ ] T081 [US2] Review chapter-3.md against Constitutional checklist

### Module 1 Chapter 4: Services and Synchronous Communication

- [ ] T082 [P] [US2] Create docs/module-1/chapter-4.md following WHY→WHAT→HOW→WHEN template
- [ ] T083 [US2] Write WHY section explaining need for request-response pattern in stateless operations
- [ ] T084 [US2] Write WHAT section defining ROS 2 services (synchronous client-server, blocking calls)
- [ ] T085 [US2] Write HOW section explaining service call mechanics, timeout handling, error propagation
- [ ] T086 [US2] Write WHEN section with use cases (configuration queries, one-time operations like "reset odometry")
- [ ] T087 [US2] Create Mermaid sequence diagram showing service request-response pattern in chapter-4.md
- [ ] T088 [US2] Add definitions to docs/glossary.md: "ROS 2 Service", "Request-Response", "Synchronous Communication"
- [ ] T089 [US2] Review chapter-4.md against Constitutional checklist

**Checkpoint**: Module 1 Chapters 1-4 complete. Reader understands ROS 2 architecture and core communication patterns (nodes, topics, services). User Story 2 partially satisfied.

---

## Phase 5: User Story 3 - Module 1 Advanced + AI-Physics Integration (Priority: P2)

**Goal**: Researchers understand advanced ROS 2 patterns (actions, DDS real-time) and can reason about AI-physics integration strategies

**Independent Test**: Reader can explain actions for long-running operations, understand DDS real-time constraints, and describe integration patterns between AI models and robotic controllers with tradeoff analysis

### Module 1 Chapter 5: Actions and Feedback Loops

- [ ] T090 [P] [US3] Create docs/module-1/chapter-5.md following WHY→WHAT→HOW→WHEN template
- [ ] T091 [US3] Write WHY section explaining need for long-running operations with feedback (navigation to goal takes seconds/minutes, need progress updates)
- [ ] T092 [US3] Write WHAT section defining ROS 2 actions (goal-feedback-result pattern, asynchronous with cancellation)
- [ ] T093 [US3] Write HOW section explaining action server/client mechanics, preemption, cancellation policies
- [ ] T094 [US3] Write WHEN section with use cases (motion planning, object grasping, multi-step tasks)
- [ ] T095 [US3] Create Mermaid sequence diagram showing action goal-feedback-result flow in chapter-5.md
- [ ] T096 [US3] Add definitions to docs/glossary.md: "ROS 2 Action", "Goal-Feedback-Result", "Preemption"
- [ ] T097 [US3] Review chapter-5.md against Constitutional checklist

### Module 1 Chapter 6: DDS and Real-Time Constraints

- [ ] T098 [P] [US3] Create docs/module-1/chapter-6.md following WHY→WHAT→HOW→WHEN template
- [ ] T099 [US3] Write WHY section explaining real-time requirements in Physical AI (sensor-to-actuator latency budgets, control loop frequencies)
- [ ] T100 [US3] Write WHAT section defining DDS (Data Distribution Service) middleware and real-time scheduling
- [ ] T101 [US3] Write HOW section explaining DDS discovery, transport optimizations, QoS enforcement, priority-based scheduling
- [ ] T102 [US3] Write WHEN section with examples of real-time tuning (camera at 30Hz, IMU at 200Hz, control at 1kHz)
- [ ] T103 [US3] Create Mermaid timing diagram showing latency budget breakdown in control loop in chapter-6.md
- [ ] T104 [US3] Add DDS specification and ROS 2 real-time papers to bibliography.bib
- [ ] T105 [US3] Add definitions to docs/glossary.md: "Data Distribution Service (DDS)", "Real-Time Scheduling", "Latency Budget"
- [ ] T106 [US3] Review chapter-6.md against Constitutional checklist

### Module 1 Finalization

- [ ] T107 [US3] Review all Module 1 chapters for definition consistency and no contradictions with Module 0
- [ ] T108 [US3] Verify all Module 1 citations in bibliography.bib have valid DOIs or stable URLs
- [ ] T109 [US3] Run accessibility audit on Module 1 (WCAG 2.1 AA): alt text, semantic headings
- [ ] T110 [US3] Update docs/module-1/index.md with final chapter summaries and estimated read time (5-8 hours)
- [ ] T111 [US3] Add cross-references between Module 0 and Module 1 where Physical AI concepts connect to ROS 2 architecture
- [ ] T112 [US3] Test local build (npm run build) and verify Module 1 renders without errors

**Checkpoint**: All user stories (US1, US2, US3) complete. Modules 0 and 1 are independently testable and constitutionally compliant.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements and validations affecting multiple modules

- [ ] T113 [P] Run full Constitutional compliance audit across all chapters (concept-first ✅, embodied intelligence ✅, academic neutrality ✅, AI-native ✅, definition immutability ✅)
- [ ] T114 [P] Run citation verification script (all DOIs valid, URLs return HTTP 200, no link rot)
- [ ] T115 [P] Run definition consistency check (no contradictory redefinitions, all terms in glossary referenced in chapters)
- [ ] T116 [P] Optimize images in static/ directory (ensure all <500KB per Constitution)
- [ ] T117 [P] Test semantic self-containment (spot-check chapters for orphaned pronouns, unclear references)
- [ ] T118 Update docs/intro.md with final navigation guide, module summaries, and learning path recommendations
- [ ] T119 Create docs/references.md page with full bibliography rendered from bibliography.bib
- [ ] T120 [P] Performance audit: test page load times on 3G throttling (target <3s per Constitution)
- [ ] T121 [P] Accessibility final audit: run automated WCAG 2.1 AA checker, manual keyboard navigation test
- [ ] T122 Production build and deployment test (npm run build, verify static site generation)

**Checkpoint**: Core textbook content complete and production-ready. Ready for AI-native platform features.

---

## Phase 7: Platform & Intelligence (AI-Native Features) **MANDATORY**

**Purpose**: Implement all mandatory hackathon requirements for AI-native textbook platform

**Dependencies**: Phase 6 must be complete (all content finalized and polished)

**⚠️ CRITICAL**: All sub-phases in Phase 7 are MANDATORY for hackathon scoring

### Sub-Phase 7.1: RAG Chatbot Infrastructure

**Purpose**: Build FastAPI backend with RAG capabilities using Qdrant and Neon Postgres

- [ ] T123 Initialize FastAPI project in backend/ directory with project structure (routers/, services/, models/, utils/)
- [ ] T124 [P] Setup Qdrant Cloud Free Tier account and obtain API credentials
- [ ] T125 [P] Setup Neon Serverless Postgres database and obtain connection string
- [ ] T126 [P] Install Python dependencies in backend/requirements.txt (fastapi, uvicorn, qdrant-client, psycopg2-binary, openai, python-dotenv, pydantic)
- [ ] T127 Create backend/.env template with placeholders for QDRANT_URL, QDRANT_API_KEY, NEON_DATABASE_URL, OPENAI_API_KEY
- [ ] T128 [P] Implement Qdrant client wrapper in backend/services/vector_store.py with collection initialization
- [ ] T129 [P] Implement Neon Postgres client in backend/services/database.py with connection pooling
- [ ] T130 Create database schema in backend/migrations/001_initial_schema.sql (users table, chat_history table, personalization_preferences table)
- [ ] T131 Implement markdown ingestion script in backend/utils/ingest_content.py to parse docs/ directory (Module 0, Module 1, glossary)
- [ ] T132 Implement chunking strategy in backend/utils/chunker.py (semantic chunking by section, preserve chapter context, max 512 tokens per chunk)
- [ ] T133 Implement embedding generation in backend/services/embeddings.py using OpenAI text-embedding-3-small model
- [ ] T134 Implement batch upload to Qdrant in backend/services/vector_store.py (store chunks with metadata: chapter_id, module_id, section_heading, page_url)
- [ ] T135 Run initial content ingestion: embed all Module 0 and Module 1 chapters, upload to Qdrant (verify collection populated)
- [ ] T136 Implement RAG retrieval endpoint in backend/routers/chat.py POST /api/chat/query with semantic search (top-k=5, similarity threshold=0.7)
- [ ] T137 Integrate OpenAI Agents SDK in backend/services/chat_agent.py for conversational RAG (use gpt-4o-mini model)
- [ ] T138 Implement chat history persistence in backend/services/chat_service.py (save user queries and agent responses to Neon Postgres)
- [ ] T139 Test RAG chatbot end-to-end: query "What is Physical AI?" and verify response cites Module 0 Chapter 1 with correct definitions
- [ ] T140 Implement citation formatting in chat responses (include chapter reference, section heading, direct quote from source)

### Sub-Phase 7.2: Selected-Text-Only Answering Mode

**Purpose**: Enable users to select text in Docusaurus and get answers ONLY from selected context

- [ ] T141 Implement text selection UI in Docusaurus custom component src/components/TextSelector.tsx (highlight selection, show "Ask about this" button)
- [ ] T142 Add selection state management in src/context/SelectionContext.tsx (track selected text, chapter context, clear selection)
- [ ] T143 Implement backend endpoint in backend/routers/chat.py POST /api/chat/query-selection with selected_text parameter
- [ ] T144 Implement context-constrained agent in backend/services/chat_agent.py (system prompt: "Answer ONLY using the provided text. If answer not in text, say 'I cannot answer based on the selected text.'")
- [ ] T145 Add guardrails in backend/services/chat_agent.py to prevent external knowledge leakage (validate response references are in selected_text, flag violations)
- [ ] T146 Integrate selection mode UI in Docusaurus chapter pages (add TextSelector component to MDX layout)
- [ ] T147 Test selected-text mode: select paragraph from Module 0 Chapter 1, ask question answerable from selection, verify no external knowledge used
- [ ] T148 Test guardrails: select text, ask question NOT answerable from selection, verify agent responds "cannot answer based on selected text"

### Sub-Phase 7.3: Reusable Intelligence (Claude Code Subagents & Skills)

**Purpose**: Define and USE Claude Code subagents for content quality validation

**⚠️ NOTE**: Agents must be USED on finished chapters, not just declared

- [ ] T149 Create .claude/agents/constitutional-compliance-agent.md defining agent purpose: validate chapter against all 7 Constitutional principles
- [ ] T150 Define constitutional-compliance-agent inputs (chapter file path) and outputs (compliance report with pass/fail per principle, violations list)
- [ ] T151 Create .claude/agents/definition-consistency-agent.md defining agent purpose: verify no contradictory redefinitions across chapters and glossary
- [ ] T152 Define definition-consistency-agent inputs (glossary.md, all chapter files) and outputs (consistency report, list of contradictions if any)
- [ ] T153 Create .claude/skills/validate-chapter.md skill that invokes both compliance and consistency agents sequentially on a given chapter
- [ ] T154 RUN constitutional-compliance-agent on docs/module-0/chapter-1.md and generate compliance report in specs/001-physical-ai-textbook/validation-reports/module-0-chapter-1-compliance.md
- [ ] T155 RUN constitutional-compliance-agent on docs/module-0/chapter-2.md and generate compliance report
- [ ] T156 RUN constitutional-compliance-agent on docs/module-0/chapter-3.md and generate compliance report
- [ ] T157 RUN constitutional-compliance-agent on docs/module-0/chapter-4.md and generate compliance report
- [ ] T158 RUN definition-consistency-agent on all Module 0 chapters and glossary, generate consistency report in specs/001-physical-ai-textbook/validation-reports/module-0-definition-consistency.md
- [ ] T159 [P] RUN constitutional-compliance-agent on all Module 1 chapters (chapters 1-6), generate individual compliance reports
- [ ] T160 RUN definition-consistency-agent on all Module 1 chapters and glossary, generate consistency report
- [ ] T161 Create aggregated validation dashboard in specs/001-physical-ai-textbook/validation-reports/agent-validation-summary.md (pass/fail matrix for all chapters, overall compliance score)
- [ ] T162 Fix any violations identified by agents (update chapters to resolve Constitutional violations or definition contradictions)

### Sub-Phase 7.4: Authentication & User Management

**Purpose**: Implement Better Auth for signup/signin with user background profiling

- [ ] T163 Install Better Auth npm package in Docusaurus frontend (npm install better-auth @better-auth/react)
- [ ] T164 Configure Better Auth in src/auth/auth.config.ts (Neon Postgres adapter, email/password provider, session management)
- [ ] T165 Create backend auth routes in backend/routers/auth.py (integrate with Better Auth, proxy to Neon Postgres)
- [ ] T166 Implement user schema in Neon database (users table: id, email, password_hash, software_background ENUM, hardware_background ENUM, created_at)
- [ ] T167 Create signup form in src/pages/signup.tsx with fields: email, password, software background (dropdown: beginner/intermediate/expert), hardware background (dropdown: none/hobbyist/professional)
- [ ] T168 Implement signup flow: POST /api/auth/signup with user data, hash password, store in Neon Postgres, create session
- [ ] T169 Create signin form in src/pages/signin.tsx (email, password)
- [ ] T170 Implement signin flow: POST /api/auth/signin with credentials, validate, create session, return user profile
- [ ] T171 Add session management in frontend (AuthContext, protected routes, session persistence)
- [ ] T172 Implement user profile persistence in Neon Postgres (save software/hardware background on signup)
- [ ] T173 Test signup flow: create account with software=expert, hardware=hobbyist, verify user stored in database with correct background
- [ ] T174 Test signin flow: sign in with created account, verify session active, user profile accessible

### Sub-Phase 7.5: Personalization Per Chapter

**Purpose**: Logged-in users can personalize chapter content based on their background

**⚠️ REQUIREMENT**: Personalization must preserve factual correctness and canonical definitions

- [ ] T175 Add "Personalize" button UI component in src/components/PersonalizeButton.tsx (appears at start of each chapter for logged-in users)
- [ ] T176 Implement personalization modal in src/components/PersonalizationModal.tsx (shows current background, preview personalized content)
- [ ] T177 Create backend endpoint POST /api/personalize with inputs: chapter_content (markdown), user_background (software/hardware levels)
- [ ] T178 Implement personalization agent in backend/services/personalization_agent.py using OpenAI Agents SDK
- [ ] T179 Define personalization system prompt: "Adjust explanation depth based on user background. For experts, add technical details. For beginners, add analogies. CRITICAL: Preserve all canonical definitions verbatim. Do not change facts."
- [ ] T180 Add definition preservation guardrail: extract canonical definitions from chapter, verify they appear unchanged in personalized output, reject if altered
- [ ] T181 Implement caching strategy in backend/services/cache.py (cache personalized versions by chapter_id + background_combo in Redis or Neon table)
- [ ] T182 Integrate PersonalizeButton in Docusaurus MDX chapter layout (check auth status, show only for logged-in users)
- [ ] T183 Test personalization for software=beginner, hardware=none: verify Module 0 Chapter 1 adds more analogies, simplifies jargon, preserves "Physical AI" definition
- [ ] T184 Test personalization for software=expert, hardware=professional: verify Module 0 Chapter 1 adds technical depth, preserves definitions
- [ ] T185 Validate definition preservation: compare original vs personalized chapter, verify all canonical definitions match exactly (automated check)
- [ ] T186 Test personalization caching: personalize chapter twice with same background, verify second request returns cached version (faster response)

### Sub-Phase 7.6: Urdu Translation Per Chapter

**Purpose**: Logged-in users can translate chapters to Urdu while preserving canonical definitions

**⚠️ REQUIREMENT**: Translation must preserve technical terms and canonical definitions

- [ ] T187 Add "Translate to Urdu" button UI component in src/components/TranslateButton.tsx (appears at start of each chapter for logged-in users)
- [ ] T188 Create backend endpoint POST /api/translate with inputs: chapter_content (markdown), target_language="ur"
- [ ] T189 Implement translation agent in backend/services/translation_agent.py using OpenAI GPT-4 with Urdu support
- [ ] T190 Define translation system prompt: "Translate to Urdu. CRITICAL: Do NOT translate technical terms (Physical AI, ROS 2, etc.). Keep canonical definitions in English or transliterate. Preserve markdown structure."
- [ ] T191 Add term preservation guardrail: extract canonical terms (Physical AI, Embodied Intelligence, ROS 2, etc.), verify they remain untranslated or transliterated correctly
- [ ] T192 Implement markdown structure preservation: verify headings, lists, code blocks, Mermaid diagrams remain valid markdown after translation
- [ ] T193 Implement translation caching in backend/services/cache.py (cache Urdu translations by chapter_id)
- [ ] T194 Integrate TranslateButton in Docusaurus MDX chapter layout (check auth status, show only for logged-in users)
- [ ] T195 Test Urdu translation for Module 0 Chapter 1: verify text translated, "Physical AI" term preserved in English, definition structure maintained
- [ ] T196 Test translation with Mermaid diagram: verify diagram syntax not translated (remains valid Mermaid), labels optionally translated
- [ ] T197 Validate term preservation: extract canonical terms from original, verify present unchanged in Urdu translation (automated check)
- [ ] T198 Test translation caching: translate chapter twice, verify second request returns cached Urdu version

### Sub-Phase 7.7: Platform Integration & Validation

**Purpose**: Integrate all Phase 7 features and validate against hackathon scoring requirements

- [ ] T199 [P] Deploy FastAPI backend to production environment (Railway, Render, or Fly.io)
- [ ] T200 [P] Configure CORS in backend/main.py to allow Docusaurus frontend requests
- [ ] T201 [P] Setup environment variables in production (Qdrant, Neon, OpenAI API keys)
- [ ] T202 Integrate RAG chatbot UI in Docusaurus (add ChatWidget component to global layout, connect to backend /api/chat/query endpoint)
- [ ] T203 Test end-to-end RAG flow in production: ask "Explain ROS 2 topics", verify response cites Module 1 Chapter 3, includes direct quote
- [ ] T204 Test selected-text mode in production: select text from Module 0 Chapter 2, ask question, verify answer uses only selected context
- [ ] T205 Test signup/signin in production: create account, sign in, verify session persists across page reloads
- [ ] T206 Test personalization in production: sign in, personalize Module 0 Chapter 1, verify content adjusted based on background
- [ ] T207 Test Urdu translation in production: sign in, translate Module 1 Chapter 1, verify Urdu output with preserved technical terms
- [ ] T208 Run agent validation suite: execute all constitutional-compliance-agent and definition-consistency-agent runs, generate final validation reports
- [ ] T209 Create hackathon scoring checklist in specs/001-physical-ai-textbook/SCORING.md mapping all mandatory requirements to completed tasks

### Phase 7 Validation & Scoring

- [ ] T210 **Requirement 1 - RAG Chatbot**: Verify FastAPI backend operational, Qdrant embeddings populated, OpenAI Agents integrated, chat responses cite sources (T123-T140 complete)
- [ ] T211 **Requirement 2 - Selected-Text Mode**: Verify text selection UI functional, context-constrained agent working, guardrails prevent external knowledge (T141-T148 complete)
- [ ] T212 **Requirement 3 - Reusable Intelligence**: Verify Claude Code agents defined, validation reports generated for all chapters, agents USED (not just declared) (T149-T162 complete)
- [ ] T213 **Requirement 4 - Auth**: Verify Better Auth integrated, signup/signin flows working, user backgrounds persisted in Neon (T163-T174 complete)
- [ ] T214 **Requirement 5 - Personalization**: Verify personalization button on chapters, content adapted per background, canonical definitions preserved (T175-T186 complete)
- [ ] T215 **Requirement 6 - Urdu Translation**: Verify translation button on chapters, Urdu output correct, technical terms preserved (T187-T198 complete)
- [ ] T216 **Requirement 7 - Integration**: Verify all features deployed and functional in production environment (T199-T209 complete)
- [ ] T217 Generate final hackathon submission package in specs/001-physical-ai-textbook/SUBMISSION.md (demo URLs, requirement satisfaction evidence, agent validation reports, scoring justification)

**Checkpoint**: All mandatory hackathon requirements satisfied. Platform ready for scoring.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all module work
- **Module 0 (Phase 3, US1)**: Depends on Foundational - MVP scope
- **Module 1 Core (Phase 4, US2)**: Can start after Foundational (parallel with Module 0 if staffed)
- **Module 1 Advanced (Phase 5, US3)**: Depends on Module 1 Core completion (Chapters 1-4)
- **Polish (Phase 6)**: Depends on all modules complete
- **Platform & Intelligence (Phase 7)**: Depends on Polish completion - MANDATORY for hackathon - BLOCKS submission

### User Story Dependencies

- **User Story 1 (P1 - Module 0)**: Can start after Foundational - No dependencies on other stories ✅ INDEPENDENT
- **User Story 2 (P1 - Module 1 Core)**: Can start after Foundational - No dependencies on Module 0 (though may reference concepts) ✅ INDEPENDENT
- **User Story 3 (P2 - Module 1 Advanced)**: Depends on User Story 2 (needs Chapters 1-4 context) ⚠️ SEQUENTIAL

### Within Each Module

- **Module 0**: Chapters 1-4 can be authored in parallel after module index created
- **Module 1**: Chapters 1-4 can be authored in parallel; Chapters 5-6 depend on understanding from 1-4

### Parallel Opportunities

- **After Foundational Phase**: Module 0 and Module 1 Chapters 1-4 can proceed in parallel (independent teams)
- **Within Module 0**: All 4 chapters can be authored simultaneously (T017-T025, T026-T033, T034-T041, T042-T050 are [P])
- **Within Module 1**: Chapters 1-4 can be authored simultaneously (T057-T065, T066-T073, T074-T081, T082-T089 are [P])
- **Polish Phase**: Most tasks are [P] (independent audits, optimizations)
- **Platform Phase**: Infrastructure setup tasks (T124-T129) can run in parallel; agent validation runs (T154-T160) can run in parallel; production deployment tasks (T199-T201) can run in parallel

---

## Parallel Example: Module 0 (After Foundational Phase)

```bash
# Launch all Module 0 chapters together:
Task T016: Create module-0/index.md
Task T017: Create chapter-1.md (Physical AI definition)
Task T026: Create chapter-2.md (Embodiment constraints)
Task T034: Create chapter-3.md (Sensor-action loops)
Task T042: Create chapter-4.md (Physical grounding)

# Each chapter team works independently
# Merge when all complete, then run Module 0 finalization (T051-T055)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all modules)
3. Complete Phase 3: Module 0 (User Story 1)
4. **STOP and VALIDATE**: Test Module 0 independently via reader self-assessment
5. Deploy/publish MVP (textbook with just Module 0 is viable educational resource)

**Why this is valuable**: Module 0 teaches foundational Physical AI concepts applicable beyond ROS 2. Publishable as standalone resource.

### Incremental Delivery

1. Complete Setup + Foundational → Infrastructure ready
2. Add Module 0 (Phase 3) → Test independently → **Deploy/Publish MVP** 🎯
3. Add Module 1 Chapters 1-4 (Phase 4) → Test independently → Deploy update
4. Add Module 1 Chapters 5-6 (Phase 5) → Test independently → Deploy final version
5. Each increment adds value without breaking previous content

### Parallel Team Strategy

With multiple authors:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - **Author A**: Module 0 (all 4 chapters)
   - **Author B**: Module 1 Chapters 1-2
   - **Author C**: Module 1 Chapters 3-4
3. Module 0 completes → MVP release
4. Module 1 Chapters 1-4 complete → User Story 2 satisfied
5. Author B+C continue with Chapters 5-6 → User Story 3 satisfied

---

## Notes

- **No coding tests**: Content quality validated through Constitutional compliance checks, not unit tests
- **[P] tasks**: Independent chapters/modules can be authored in parallel by different authors
- **[Story] labels**: Map tasks to user stories for traceability (US1=Module 0, US2=Module 1 Core, US3=Module 1 Advanced)
- **Independent modules**: Each module (US1, US2) is independently readable and publishable
- **Commit strategy**: Commit after each chapter completion or logical group (e.g., all Module 0 chapters)
- **Stop at checkpoints**: Validate each module independently before proceeding to next
- **Avoid**: Scope creep to Modules 2-4 (deferred per Constitution), tutorial content (violates concept-first pedagogy), contradictory definitions

---

**Total Tasks**: 217
**Content Tasks** (Phases 1-6): 122 tasks
**Platform Tasks** (Phase 7 - MANDATORY): 95 tasks
**MVP Tasks** (Setup + Foundational + Module 0): 55 tasks
**Hackathon Completion Tasks** (All Phases 1-7): 217 tasks
**Parallel Opportunities**: 60 tasks marked [P]
**Independent Stories**: Module 0 (US1) and Module 1 Core (US2) can proceed in parallel after Foundational phase
**Critical Path for Hackathon**: Phases 1→2→3→4→5→6→7 (Phase 7 is MANDATORY, cannot be skipped)
