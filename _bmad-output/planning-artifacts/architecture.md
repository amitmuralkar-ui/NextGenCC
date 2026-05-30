---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
inputDocuments:
  - "file:///Users/Amit/Hidden%20opportunities/_bmad-output/planning-artifacts/prds/prd-Hidden_opportunities-2026-05-30/prd.md"
  - "file:///Users/Amit/Hidden%20opportunities/_bmad-output/planning-artifacts/ux-designs/ux-Hidden_opportunities-2026-05-30/DESIGN.md"
  - "file:///Users/Amit/Hidden%20opportunities/_bmad-output/planning-artifacts/ux-designs/ux-Hidden_opportunities-2026-05-30/EXPERIENCE.md"
  - "file:///Users/Amit/Hidden%20opportunities/_bmad-output/planning-artifacts/prfaq-Hidden%20opportunities.md"
  - "file:///Users/Amit/Hidden%20opportunities/_bmad-output/planning-artifacts/prfaq-Hidden%20opportunities-distillate.md"
workflowType: 'architecture'
project_name: 'Hidden opportunities'
user_name: 'Amit'
date: '2026-05-30'
lastStep: 8
status: 'complete'
completedAt: '2026-05-30'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

---

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**
- **Telemetry Stream Ingestion:** Ingests live dual-channel WebSockets audio (FR-1) and performs real-time PII masking in under 30ms (FR-2).
- **Acoustic Edge Classifier:** Runs local C++ digital signal processing (DSP) browser scripts to compute stress indexes (FR-3) and detect micro-hesitation gaps (FR-4).
- **Empathy Shield & Micro-Delight Engine:** Triggers sales lockdowns during customer stress states (FR-5) and prompts pre-authorized micro-rewards with hard daily caps of $100 per agent (FR-6).
- **Ambient QA Coach:** Automatically rates 100% of support interactions (FR-7) and generates private, positive-first post-call coaching cards directly to the agent (FR-8).

**Non-Functional Requirements:**
- **Ultra-Low Latency:** Round-trip copilot alerts must render on-screen in under 150ms from the speech event.
- **Privacy First (Zero Retention):** Calls and transcripts are processed strictly in-memory and discarded post-call.
- **Fintech Compliance:** Secure PII masking in-line, with modular VPC Private Cloud deployment schemas.

**Scale & Complexity:**
- Primary domain: High-Availability WebSockets, Real-Time Audio Signal Processing (Edge DSP), and Asynchronous AI Orchestration.
- Complexity level: Medium-High (Solo MVP scope, but complex real-time latency and strict data privacy boundaries).
- Estimated architectural components: 4 Core Services (Adapter Gateway, Edge Telemetry Receiver, LLM Empathy Engine, and Ledger Integration Service).

### Technical Constraints & Dependencies
- **Client Processing Sandbox:** Acoustic edge telemetry must run in sandboxed browsers using <3% client CPU.
- **API Rate Limiting:** Third-party reward voucher systems must handle high concurrency during peak call volumes.
- **Network Jitter & Packet Loss:** Audio WebSockets must degrade gracefully under jittery client internet connections.

### Cross-Cutting Concerns Identified
- **PII Data Security:** Automated PII masking must occur inline before the transcription payloads hit the LLM processing pipeline.
- **Decoupled Processing Orchestration:** We must completely decouple the lightweight, sub-50ms acoustic edge signals from the heavier, asynchronous semantic cloud parsing to meet the 150ms latency budget.
- **Agent Anonymity & Trust:** Ensuring individual agent QA coaching cards are private, with managers only receiving aggregated team performance telemetry.

---

## Starter Template Evaluation

### Primary Technology Domain
**Full-Stack Web Application** with dedicated real-time micro-services to handle live audio streams.

### Starter Options Considered
- **Vite + React with Fastify Monorepo:** Excellent WebSockets reliability, but high setup and configuration overhead.
- **Next.js 16.2.x App Router (Selected):** Best-in-class developer productivity, direct Tailwind CSS design token integration, and integrated API routing, utilizing a dedicated, standalone repository script for WebSocket audio ingestion.

### Selected Starter: Next.js 16.2.x

**Rationale for Selection:**
Maximizes developer velocity for a solo MVP. It provides out-of-the-box support for the interactive dashboard components and allows us to implement both the client console and backend LLM pipelines in a unified TypeScript codebase.

**Initialization Command:**
```bash
npx create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --yes
```

**Architectural Decisions Provided by Starter:**

- **Language & Runtime:** TypeScript (Node.js 20.9+ compatible).
- **Styling Solution:** Tailwind CSS, allowing 1:1 mapping of our custom glassmorphism components and typography tokens.
- **Build Tooling:** Next.js Compiler (Rust-based SWC compiler) for sub-second hot reloading.
- **Code Organization:** Next.js App Router structure under the `/src/app` directory, separating visual screens from route-based API endpoints.
- **Development Experience:** Integrated ESLint and TypeScript compilation checks running in-line during development.

**Note:** Project initialization using this command should be the first implementation story.

---

## Core Architectural Decisions

### Decision Priority Analysis

**Critical Decisions (Block Implementation):**
- **Decoupled Ingestion Gateway:** Telephony inputs are abstracted into an abstract Inbound Adapter interface supporting WebSockets (Twilio/Genesys), Cloud Bucket polling (AWS S3/Azure Blob), and SIP/RTP trunk proxies for maximum adaptability.
- **In-Memory Streaming (Zero Persistence):** Raw audio and transcript streams are processed strictly in-memory (using volatile Redis caches) and instantly destroyed post-call to comply with financial privacy regulations.

**Important Decisions (Shape Architecture):**
- **Primary Database:** PostgreSQL 17.x for highly reliable transactional storage of rules, budgets, and QA scores.
- **High-Performance Caching:** Redis 8.x for sub-10ms state caching of agent sessions and real-time daily budgets.
- **Frontend State Management:** Zustand for lightweight React state tracking of active waveforms and copilot actions.

**Deferred Decisions (Post-MVP):**
- **Automated VPC Deployment Automation:** Manual Docker-compose deployment patterns will be used for the pilot; automated Kubernetes orchestration is deferred.

### Data Architecture
- **PostgreSQL 17.x:** Stores relational metadata (agents, budgets, QA records). Leverages the JSONB column type to store and update dynamic, user-configured Crisis-to-Rescue rules visually mapped by managers.
- **Redis 8.x:** Acts as an ephemeral, ultra-low-latency cache. It keeps agent state (active call, stress score) and runs atomic decrements on the agent's daily micro-delight budgets, preventing write bottlenecking on PostgreSQL.

### Authentication & Security
- **OAuth 2.0 & OIDC:** Reuses the client's existing enterprise single sign-on (SSO) infrastructure for agent authentication, ensuring secure zero-knowledge credential storage.
- **Inline PII Masking:** An asynchronous, in-memory pipeline parses the stream, running high-speed Regex and Named-Entity Recognition (NER) to redact credit cards and SSNs before payloads reach LLM APIs.

### API & Communication Patterns
- **WebSockets (WSS):** Persistent connections serve the live Telemetry Stream ingestion (telephony to backend) and push real-time copilot playbooks (backend to client interface).
- **REST APIs (HTTP/2):** Handles static and transactional operations (retrieving QA cards, modifying rules, loading budgets).
- **Message Broker (Redis Pub/Sub):** Async task queuing offloads heavy LLM post-call QA analysis from the primary real-time stream handlers.

### Frontend Architecture
- **Zustand:** Provides a centralized, atomic React state store to feed the dashboard UI, managing the active wave, the Empathy Shield active state, and copilot actions with zero rendering lag.
- **Edge DSP WebRTC / Wasm:** Compiles lightweight WebAssembly audio signal algorithms directly in the browser to track pitch spikes and pause anomalies locally, consuming less than 3% CPU.

### Infrastructure & Deployment
- **Docker 26.x Containerization:** The entire full-stack Next.js app and the Redis/Postgres helpers are fully containerized. This ensures absolute environment parity, allowing the platform to be deployed as a multi-tenant SaaS or within a client's private cloud (AWS ECS or Azure Container Apps) instantly.

---

## Implementation Patterns & Consistency Rules

### Pattern Categories Defined

**Critical Conflict Points Identified:**
6 distinct areas where AI agents could make varying implementation choices.

### Naming Patterns

**Database Naming Conventions:**
- **Tables:** Singular, lowercase (e.g., `agent`, `session`, `budget_limit`).
- **Columns:** Lowercase snake_case (e.g., `agent_id`, `stress_score`, `daily_cap`).
- **Foreign Keys:** `[target_table]_id` (e.g., `session.agent_id` references `agent.id`).

**API Naming Conventions:**
- **REST Endpoints:** Plural, lowercase (e.g., `/api/v1/agents`, `/api/v1/sessions`).
- **Route Parameters:** Express-style colons (e.g., `/api/v1/agents/:id`).
- **Data Exchange:** camelCase JSON keys (e.g., `activeStressIndex`, `empathyScore`).

**Code Naming Conventions:**
- **Files:** PascalCase for UI Components (`UserCard.tsx`), camelCase for helpers (`audioParser.ts`).
- **Variables & Functions:** camelCase (e.g., `activeCallId`, `calculatePauseGap()`).
- **Constants:** UPPERCASE (e.g., `MAX_VOUCHER_VALUE = 25`).

### Structure Patterns

**Project Organization:**
- **Next.js Components:** `/src/components/ui/` for custom primitives (Shadcn UI), and `/src/components/features/` for feature-specific modules.
- **Global Helper Utilities:** co-located under `/src/lib/` for generic scripts (PII maskers, audio DSP loaders).
- **Test Placement:** Co-located in the same directory as their target files using the `*.test.ts` or `*.test.tsx` suffix.

### Format Patterns

**API Response Formats:**
- **Success:** `{ "success": true, "data": { ... } }`
- **Failure:** `{ "success": false, "error": { "code": "CODE_NAME", "message": "Reason for error" } }`

**Data Exchange Formats:**
- **ISO 8601 Strings:** All dates in UTC format (`2026-05-30T20:42:36Z`) in REST/WSS payloads.
- **Null Enforcements:** Return explicit `null` fields rather than letting keys remain undefined in API JSON payloads.

### Process Patterns

**Error Handling Patterns:**
- **Safety-by-Default:** If real-time audio streams or edge classifier operations fail, the exception is caught and logged, while the copilot UI immediately defaults to "Empathy Shield Active / No Pitch" status to guarantee system safety.

**State Management Patterns:**
- **Zustand Immutability:** All state modifications in React stores must enforce absolute immutability; direct state parameter mutations are strictly forbidden.

---

## Project Structure & Boundaries

### Complete Project Directory Structure

```
hidden-opportunities/
├── README.md
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.js
├── .env.local
├── .env.example
├── .gitignore
├── docker-compose.yml
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── coach/
│   │   │   └── page.tsx
│   │   ├── manager/
│   │   │   └── page.tsx
│   │   └── api/
│   │       ├── sessions/
│   │       │   └── route.ts
│   │       ├── budget/
│   │       │   └── route.ts
│   │       ├── qa/
│   │       │   └── route.ts
│   │       └── reward/
│   │           └── route.ts
│   ├── components/
│   │   ├── ui/
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── button.tsx
│   │   │   └── progress.tsx
│   │   └── features/
│   │       ├── wave-viewer.tsx
│   │       ├── empathy-shield.tsx
│   │       ├── micro-delight.tsx
│   │       ├── coaching-cards.tsx
│   │       └── rules-editor.tsx
│   ├── lib/
│   │   ├── db.ts
│   │   ├── cache.ts
│   │   ├── ingestion/
│   │   │   ├── adapter.interface.ts
│   │   │   ├── websocket.adapter.ts
│   │   │   ├── bucket.adapter.ts
│   │   │   └── rtp.adapter.ts
│   │   ├── pii/
│   │   │   └── masker.ts
│   │   ├── dsp/
│   │   │   ├── pitch-variance.wasm
│   │   │   ├── pause-detector.wasm
│   │   │   └── worker.ts
│   │   └── llm/
│   │       ├── openai.ts
│   │       └── qa-grader.ts
│   ├── store/
│   │   └── useConsoleStore.ts
│   ├── types/
│   │   └── index.ts
│   └── middleware.ts
├── scripts/
│   └── standalone-wss-receiver.js
├── prisma/
│   ├── schema.prisma
│   └── migrations/
└── tests/
    ├── unit/
    │   ├── pii-masker.test.ts
    │   ├── dsp.test.ts
    │   └── inbound-adapter.test.ts
    ├── integration/
    │   └── reward-budget.test.ts
    └── e2e/
        └── console.test.ts
```

### Architectural Boundaries

**API Boundaries:**
- **REST Endpoints:** Public REST APIs serve CRUD operations for agents, static settings, and rules under `/src/app/api/`. These enforce authorization filters via `src/middleware.ts` before handler execution.
- **WebSocket Gateway:** Low-latency bi-directional stream handled by `scripts/standalone-wss-receiver.js` running in-repository. This operates on a separate port or proxy configuration, bypassing standard Next.js serverless timeouts.

**Component Boundaries:**
- **UI & State Separation:** UI modules in `src/components/features/` must not execute inline DSP or API mutation calls. They depend exclusively on state and selectors exported from the atomic Zustand store `src/store/useConsoleStore.ts`.
- **Background DSP Isolation:** Browser acoustic telemetry analysis runs inside a dedicated WebWorker background thread (`src/lib/dsp/worker.ts`) to avoid locking or lagging the primary React event loop.

**Service Boundaries:**
- **Ingestion Channel Abstraction:** `InboundAdapter` handles varying telephony channel inputs, preventing transport layer specifics from coupling with the underlying parsing engines.
- **PII Filtering:** Inline masking inside `src/lib/pii/masker.ts` executes synchronously prior to any LLM API outbound calls.

**Data Boundaries:**
- **Transactional DB:** All structured configurations, rules, and QA score matrices reside inside PostgreSQL, queried using a connection pool.
- **Volatile Session Cache:** Redis 8.x operates as the sole state engine for live session telemetry and agent reward limits. Raw transcripts or call records are not stored permanently.

### Requirements to Structure Mapping

**Feature/Epic Mapping:**
- **FR-1: Telemetry Stream Ingestion**
  - Gateway: `scripts/standalone-wss-receiver.js`
  - Core Drivers: `src/lib/ingestion/websocket.adapter.ts`, `src/lib/ingestion/adapter.interface.ts`
- **FR-2: Real-time PII Masking**
  - Core Filter: `src/lib/pii/masker.ts`
  - Integration: Inline pre-processor in stream handlers.
- **FR-3: Acoustic Stress Classifier**
  - DSP Wasm: `src/lib/dsp/pitch-variance.wasm`
  - Orchestration: `src/lib/dsp/worker.ts`
- **FR-4: Micro-hesitation / Pause Gap Detector**
  - DSP Wasm: `src/lib/dsp/pause-detector.wasm`
  - Orchestration: `src/lib/dsp/worker.ts`
- **FR-5: Empathy Shield**
  - Component: `src/components/features/empathy-shield.tsx`
  - State Sync: `src/store/useConsoleStore.ts`
- **FR-6: Micro-Delight Engine**
  - Component: `src/components/features/micro-delight.tsx`
  - Budget API: `src/app/api/reward/route.ts`
  - Atomic Redis Cache: `src/lib/cache.ts`
- **FR-7: Ambient QA Coach**
  - LLM Grader: `src/lib/llm/qa-grader.ts`
  - QA Endpoint: `src/app/api/qa/route.ts`
- **FR-8: Private Coaching Cards**
  - View Layout: `src/app/coach/page.tsx`
  - Component: `src/components/features/coaching-cards.tsx`

**Cross-Cutting Concerns:**
- **Authentication System:** Auth boundaries are validated globally in `src/middleware.ts` and managed locally inside `src/lib/db.ts` utilizing SSO provider credentials.
- **In-Memory Volatile Processing:** Synchronous sanitization and processing pathways are built inside `src/lib/pii/masker.ts`, strictly bypassing persistent disk writes.

### Integration Points

**Internal Communication:**
- **Zustand to Edge DSP:** The primary React thread boots the DSP worker. The worker communicates real-time stress scores back via message events, writing directly into the Zustand state.
- **Next.js to Redis Task Queue:** Post-call triggers emit session summaries to Redis Pub/Sub, freeing HTTP threads from long-running LLM evaluation tasks.

**External Integrations:**
- **SSO Authentication:** Secure token validation with enterprise OIDC providers occurs inside Next.js custom middleware.
- **Reward Voucher Systems:** Outbound reward API calls integrate with pre-existing third-party APIs during the Micro-Delight execution, limited by Redis atomic caps.

**Data Flow:**
1. Dual-channel PCM audio streams enter the standalone WSS receiver.
2. WebAssembly Edge DSP parses the client-side audio signals, sending pitch metrics directly to Zustand for UI waveform mapping.
3. In-line PII parsing occurs in under 30ms.
4. Redacted chunks stream to OpenAI models for semantic validation.
5. Empathy signals trigger local screen lockdowns if stress scores peak.
6. Post-call records are processed asynchronously, saving aggregated team statistics and private coaching cards to PostgreSQL.

### File Organization Patterns

**Configuration Files:**
- All build, type checking, styling, and framework preferences reside in the project root (`tsconfig.json`, `tailwind.config.ts`, `next.config.ts`).
- Environment secrets are defined in `.env.local`, with structural templates specified in `.env.example`.

**Source Organization:**
- Next.js application routes sit within `src/app/`.
- UI visual components are organized within `src/components/ui/`, whereas feature modules are grouped in `src/components/features/`.
- Platform utility algorithms live within `src/lib/`.

**Test Organization:**
- Unit and integration files are situated inside the `/tests` folder, grouped by function (`/tests/unit`, `/tests/integration`, `/tests/e2e`).

**Asset Organization:**
- Public icons, custom web fonts, and visual brand assets reside in the `/public` root directory.

### Development Workflow Integration

**Development Server Structure:**
- The local server starts via `npm run dev`, running the Next.js frontend console, while the streaming helper starts concurrently via `npm run dev:stream` to handle WebSocket simulations.

**Build Process Structure:**
- TypeScript compilations and SWC builds are handled automatically via Next.js compiler scripts, generating output directly in the `.next` workspace folder.

**Deployment Structure:**
- A unified docker-compose configuration bundles the Next.js runtime, Redis instance, and PostgreSQL database, allowing rapid one-click container deployments in private VPC systems.

---

## Architecture Validation Results

### Coherence Validation ✅

**Decision Compatibility:**
- Next.js 16.2.x, PostgreSQL 17.x, Redis 8.x, and WebAssembly Edge DSP are technically sound and perfectly compatible.
- Local browser WebAssembly DSP bypasses standard server-side processing limits, satisfying the <150ms round-trip copilot alerts budget.
- Persistent configurations and team aggregated scores go to PostgreSQL, whereas live atomic agent reward limits and active sessions reside in volatile Redis memory, preventing conflict.

**Pattern Consistency:**
- Consistent casing (singular lowercase tables, camelCase keys for APIs/JSON, PascalCase React components) is defined throughout.
- The default "Safety-by-Default" pattern handles real-time streaming failures by reverting to a secure "Empathy Shield Active" state, preserving security rules.

**Structure Alignment:**
- Directory layouts perfectly partition feature widgets (`src/components/features/`), libraries (`src/lib/`), and the standalone WebSocket ingestion gateway (`scripts/standalone-wss-receiver.js`).
- Clean separation of concerns allows external integrations to interface cleanly without polluting internal processing routes.

### Requirements Coverage Validation ✅

**Epic/Feature Coverage:**
- High-level capability epics are mapped directly to physical component files. No unmapped functional areas exist.

**Functional Requirements Coverage:**
- **FR-1: Telemetry Stream Ingestion:** Supported by the standalone WSS receiver script (`scripts/standalone-wss-receiver.js`) and interface layers in `src/lib/ingestion/`.
- **FR-2: Real-time PII Masking:** Supported by the synchronous in-memory filter processor (`src/lib/pii/masker.ts`).
- **FR-3: Acoustic Stress Classifier:** Handled on client browser side by the compiled pitch variance algorithm (`src/lib/dsp/pitch-variance.wasm`).
- **FR-4: Micro-hesitation / Pause Gap Detector:** Handled on client browser side by the compiled pause detector algorithm (`src/lib/dsp/pause-detector.wasm`).
- **FR-5: Empathy Shield:** Visual overlay component (`src/components/features/empathy-shield.tsx`) syncs with the active Zustand store.
- **FR-6: Micro-Delight Engine:** Evaluates daily budgets via the reward handler endpoint (`src/app/api/reward/route.ts`) backed by Redis cached limits.
- **FR-7: Ambient QA Coach:** Async grading orchestrated via queue triggers (`src/lib/llm/qa-grader.ts`) and endpoint routing (`src/app/api/qa/route.ts`).
- **FR-8: Private Coaching Cards:** Strictly authenticated individual routing supported by the coach portal layout (`src/app/coach/page.tsx`).

**Non-Functional Requirements Coverage:**
- **Ultra-Low Latency:** Client-side WebAssembly execution (<50ms) maps seamlessly to the total 150ms budget.
- **Privacy First (Zero Retention):** Calls are processed strictly in-memory using volatile Redis caches, with no disk writing for raw media or transcripts.
- **Fintech Compliance:** Secured by executing immediate inline PII masking (<30ms) before external LLM network calls.

### Implementation Readiness Validation ✅

**Decision Completeness:**
- Technology versions (Next.js 16.2.x, PostgreSQL 17.x, Redis 8.x) and integration protocols are fully resolved.

**Structure Completeness:**
- The complete folder layout, API paths, boundaries, and test structures are concretely defined.

**Pattern Completeness:**
- Naming, formatting, and state management constraints are fully established to guarantee absolute alignment during developer handoff.

### Gap Analysis Results

- **Critical Gaps:** None.
- **Important Gaps:** None.
- **Nice-to-Have Gaps:** Adding detailed unit testing scripts for WebAssembly binaries inside CI/CD processes.

### Validation Issues Addressed

- **Issue:** Initial concern about potential serverless function timeout limitations for prolonged WebSockets audio streams in Next.js.
- **Resolution:** Decoupled the ingestion pipeline by adding a dedicated, standalone, in-repository Node.js WebSocket helper script (`scripts/standalone-wss-receiver.js`), bypassing standard serverless runtime boundaries.

### Architecture Completeness Checklist

- [x] Project context thoroughly analyzed
- [x] Scale and complexity assessed
- [x] Technical constraints identified
- [x] Cross-cutting concerns mapped
- [x] Critical decisions documented with versions
- [x] Technology stack fully specified
- [x] Integration patterns defined
- [x] Performance considerations addressed
- [x] Naming conventions established
- [x] Structure patterns defined
- [x] Communication patterns specified
- [x] Process patterns documented
- [x] Complete directory structure defined
- [x] Component boundaries established
- [x] Integration points mapped
- [x] Requirements to structure mapping complete

### Architecture Readiness Assessment

**Overall Status:** READY FOR IMPLEMENTATION

**Confidence Level:** High

**Key Strengths:**
- Complete decoupling of heavy asynchronous LLM actions from low-latency client-side WebRTC metrics.
- Absolute privacy preservation with inline PII masking and strictly volatile runtime memory storage.
- High architectural pluggability via clean InboundAdapter abstractions.

**Areas for Future Enhancement:**
- Integration of custom localized Small Language Models (SLMs) for localized transcription/evaluation.

### Implementation Handoff

**AI Agent Guidelines:**
- Follow all architectural decisions exactly as documented.
- Use implementation patterns consistently across all components.
- Respect project structure and boundaries.
- Refer to this document for all architectural questions.

**First Implementation Priority:**
Initialize the Next.js full-stack framework under the project root using the starter command:
```bash
npx create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --yes
```
