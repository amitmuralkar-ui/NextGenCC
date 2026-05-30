---
title: "Product Requirement Document: Hidden opportunities"
status: final
created: "2026-05-30"
updated: "2026-05-30"
stage: 5
---

# PRD: Hidden Opportunities

## 0. Document Purpose
This Product Requirement Document (PRD) establishes the core product specifications, user journeys, and functional requirements for the Hidden Opportunities real-time conversational analysis platform. It is written to guide the immediate development of a solo/hobby MVP (Minimum Viable Product). This document is glossary-anchored; all key vocabulary is defined in Section 3 and used verbatim throughout. In line with the BMad Fast Path methodology, all initial product decisions and inferences are marked inline with `[ASSUMPTION]` tags and indexed in Section 9 for validation. This PRD builds directly on the prior [PRFAQ](file:///Users/Amit/Hidden%20opportunities/_bmad-output/planning-artifacts/prfaq-Hidden%20opportunities.md) and [PRFAQ Distillate](file:///Users/Amit/Hidden%20opportunities/_bmad-output/planning-artifacts/prfaq-Hidden%20opportunities-distillate.md) outputs.

---

## 1. Vision
Hidden Opportunities is a real-time conversational analysis copilot that transforms enterprise call centers from highly stressed cost centers into active engines of customer loyalty and organic growth. The platform ambiently listens to 100% of customer support call recordings to detect hidden revenue milestones and unvoiced customer pain points that human agents, under metric pressure, routinely overlook.

Unlike retrospective transcript analysis tools that audit calls days after the fact, this platform acts as an in-call copilot. By analyzing the live audio stream for micro-hesitations and acoustic tremors, the software instantly equips support agents with pre-authorized empathy playbooks, emergency rescue guidelines, and micro-delight budgets *during the call*. Immediately after the call, the system replaces punitive QA spreadsheets with private, supportive micro-coaching cards, fostering agent growth while protecting customer relationships.

---

## 2. Target User

### 2.1 Jobs To Be Done (JTBD)
- **Functional:** Automatically analyze 100% of customer support calls for hidden opportunities (life milestones, pricing doubt, travel crises) in real-time.
- **Emotional:** Help support agents feel supported and empowered rather than policed or burnt out by rigid call center metrics.
- **Social:** Turn high-stress emergency calls (lost card, travel crisis) into unforgettable moments of trust and customer delight that build lifelong brand advocacy.
- **Contextual:** Provide non-intrusive, real-time guidance directly on the agent's desktop, adapting dynamically to the customer's acoustic stress levels.

### 2.2 Key User Journeys

- **UJ-1. Sarah handles a high-anxiety travel crisis with the Empathy Shield.**
  - **Persona + context:** Sarah, a support agent at Vanguard Bank, is on a back-to-back shift under high Average Handle Time (AHT) pressure.
  - **Entry state:** Authenticated on her desktop agent browser console, connected to a live incoming customer call from Twilio.
  - **Path:**
    1. A customer calls from Paris, speaking in a highly stressed, rapid tone, stating that her bag was lost and her debit card is missing.
    2. The **Acoustic Edge Classifier** instantly registers a vocal pitch spike and rapid breathing, while the semantic parser flags the "lost card while traveling" scenario.
    3. The system activates the **Empathy Shield**, immediately locking out all commercial cross-sell banners on Sarah's screen.
    4. The copilot widget displays a pre-approved, single-click option to issue a $50 emergency local ATM withdrawal code and instantly push a virtual debit card to the customer's mobile wallet.
    5. Sarah taps the buttons, reading the pre-formatted reassurance script displayed on her screen.
  - **Climax:** The customer receives the emergency cash code via SMS and breathes a visible sigh of relief on the phone. The AI registers the dramatic drop in vocal stress.
  - **Resolution:** The call is resolved in under 3 minutes. The client feels profoundly cared for, and Sarah's dashboard displays a visual "+5 Empathy Fuel" token.
  - **Edge case:** If the customer's phone does not support mobile wallets, the copilot automatically prompts Sarah to offer a pre-paid courier delivery of a physical card to their hotel, using a pre-authorized fast-track shipment template.

- **UJ-2. Mark gets a post-call coaching tip from the Ambient QA Coach.**
  - **Persona + context:** Mark is a junior support agent who struggles with conversational pauses and often rushes to resolve billing queries.
  - **Entry state:** Post-call state, immediately after resolving a difficult account fee dispute.
  - **Path:**
    1. Mark finishes the call and clicks the "End Call" button on his Genesys console.
    2. The **Ambient QA Coach** completes its automatic evaluation of the conversation in the background.
    3. Within 15 seconds, a private learning card slides into the corner of Mark's private dashboard.
    4. The card displays a positive-first performance rating and a single-sentence constructive coaching tip.
  - **Climax:** Mark reads the coaching tip: *"Excellent job remaining calm during the fee dispute. On your next call, try holding a 1-second pause when the customer hesitates to let them finish their thought."*
  - **Resolution:** Mark closes the card, feeling encouraged rather than policed, and applies the pause technique on his very next interaction.

---

## 3. Glossary
Downstream developers and NLP models must use these terms exactly. Syntactical alignment is mandatory; no synonyms are permitted in requirements or architecture documents.

- **Telemetry Stream** — The live, real-time audio stream ingested from the cloud telephony provider (e.g., Genesys, Twilio, Amazon Connect) via WebSockets.
- **Empathy Shield** — The core AI model that detects customer emotional distress (bereavement, fraud, travel crises) and automatically locks out sales-related prompts.
- **Acoustic Edge Classifier** — The local digital signal processing (DSP) engine that analyzes live audio metrics (vocal pitch spikes, speech rate, tremors, and micro-hesitation gaps) with sub-50ms latency.
- **Micro-Delight Engine** — The system that prompts and authorizes support agents to issue pre-approved, context-specific rewards (vouchers, waivers) live during calls.
- **Ambient QA Coach** — The automated quality assurance engine that rates 100% of support interactions on empathy metrics and generates supportive post-call coaching cards.
- **Crisis-to-Rescue rules** — The hardcoded business logic mapping acoustic and semantic distress triggers to pre-authorized system actions (vouchers, waivers, scripts).

---

## 4. Features

### 4.1 Telemetry Stream Ingestion
**Description:** Ambiently ingests and processes the live call audio and text stream. It integrates directly with Genesys Cloud, Twilio Media Streams, and Amazon Connect. It includes real-time PII masking to ensure compliance. Realizes UJ-1.

**Functional Requirements:**
- **FR-1: Stream Ingestion:** The system must ingest the dual-channel live audio feed (agent channel and customer channel) via a persistent WebSocket connection.
  - *Consequences:* Latency from the physical speech event to the AI stream processor must remain under 100ms.
- **FR-2: Real-Time PII Masking:** The system must automatically redact sensitive customer data (such as card numbers, account numbers, and PINs) from the real-time transcription feed before sending the payload to the semantic analysis engine.
  - *Consequences:* A secure Regex and named-entity recognition (NER) parser must run in-line, replacing numeric strings matching card patterns with a `[REDACTED]` token in under 30ms.

### 4.2 Acoustic Edge Classifier
**Description:** Runs lightweight, edge-native digital signal processing (DSP) to analyze vocal physics on the live customer audio channel. It detects vocal pitch variance, speech rate anomalies, and micro-hesitation gaps to compute a real-time stress index. Realizes UJ-1, UJ-2.

**Functional Requirements:**
- **FR-3: Local Telemetry Processing:** The system must process client audio telemetry (amplitude, frequency variance) on an edge node or client browser sandbox using WebRTC-compatible audio processing.
  - *Consequences:* Telemetry calculations must consume less than 3% CPU on the client machine to prevent system lag.
- **FR-4: Hesitation Detection:** The system must measure the precise duration of silence (in milliseconds) immediately following an agent's pricing or solution proposal.
  - *Consequences:* A pause exceeding 1500ms following an agent's pitch must instantly be flagged as a decision gap. `[ASSUMPTION: 1500ms is the optimal threshold for detecting cognitive doubt before a polite refusal.]`

### 4.3 Empathy Shield and Micro-Delight Engine
**Description:** The active copilot interface that displays pre-approved empathy playbooks, locks out sales prompts when emotional distress is detected, and authorizes agents to issue micro-rewards live during the call. Realizes UJ-1.

**Functional Requirements:**
- **FR-5: Sales Lockdown:** When the **Acoustic Edge Classifier** stress index exceeds the threshold `[ASSUMPTION: Stress score > 7.5/10 based on pitch variance]` or the semantic parser detects a crisis trigger (bereavement, fraud), the system must instantly block all sales promotion banners on the agent's screen.
  - *Consequences:* Banners are replaced by a red "Empathy Shield Active" alert.
- **FR-6: Micro-Delight Prompting:** The **Micro-Delight Engine** must display a single-click button allowing the agent to issue a pre-approved micro-reward matching the call context.
  - *Consequences:* Programmatic caps must be enforced at the API gateway layer, limiting rewards to a hard limit of $100 daily per agent, and a maximum of $25 per call. `[ASSUMPTION: These caps are sufficient to prevent operational abuse during the pilot.]`

### 4.4 Ambient QA Coach
**Description:** Replaces punitive manual quality assurance reviews. It automatically scores 100% of calls and delivers supportive, private, 1-sentence micro-coaching cards directly to the agent's private dashboard. Realizes UJ-2.

**Functional Requirements:**
- **FR-7: Call Grading:** The system must automatically score every call transcript on four core metrics: active listening duration, emotional recovery rate, compliance adherence, and resolution efficiency.
  - *Consequences:* The score must be compiled in the database within 30 seconds of the call ending.
- **FR-8: Supportive Coaching Generation:** The system must use an LLM pipeline to generate a private post-call card containing a positive performance rating and a single-sentence constructive improvement tip.
  - *Consequences:* The coaching tip must be positive-first and private to the agent. `[ASSUMPTION: Keeping this card private to the agent is critical to avoid creating a punitive surveillance culture.]`

---

## 5. Non-Goals
- **No Automated Voice Reponses:** The platform will NOT speak to the customer or act as a voice bot. It remains strictly a copilot for human support agents.
- **No Permanent Transcript Storage:** The application will NOT store permanent transcripts or audio files on our servers. All call data is analyzed in-memory and discarded post-call to ensure regulatory compliance.
- **No Manager QA Overrides:** The platform will NOT allow managers to manually alter or override the AI's empathy and performance scores; the ratings are computed algorithmically to ensure absolute objectivity.
- **No Multi-Agent Chat Integrations in v1:** The software will NOT support messaging channels (SMS, Web Chat) in the pilot MVP; it is strictly focused on telephony audio streams.

---

## 6. MVP Scope

### 6.1 In Scope
- Real-time ingestion of Twilio and Genesys audio streams via WebSockets.
- Real-time PII masking of numeric customer inputs in transcripts.
- Acoustic pitch-spike and micro-hesitation gap detection at the edge.
- The Empathy Shield sales lockdown widget.
- Support for a single digital voucher partner (e.g., Starbucks e-gift cards).
- Hard daily budget caps ($100 per agent/day, $25 max per call).
- Automated post-call empathy grading and private agent coaching cards.

### 6.2 Out of Scope for MVP
- **The Drag-and-Drop Visual Canvas:** In the pilot, the **Crisis-to-Rescue rules** will be hardcoded in a configuration file rather than visually mapped by managers. `[NOTE FOR PM: We will fast-follow the visual builder in v2 once the core AI models are validated in production.]`
- **The Agent Empathy Fueler gamified progression UI:** Agent empathy points will be logged in the database, but the interactive, gamified leveling interface on the screen is deferred to v2.
- **VPC Private Network Deployments:** The pilot will run as a secure multi-tenant cloud service. Enterprise VPC deployment is deferred to post-MVP.

---

## 7. Success Metrics
- **Hobby / Solo Metric:** Success is defined by:
  - Achieving a stable round-trip latency of under 150ms during live call testing.
  - We successfully run 50 mock calls without a single AI system crash or audio stream drop.
  - We prove that the AI-recommended empathy playbooks are successfully rendered on the screen within 200ms of a detected cue.

---

## 8. Open Questions
1. **Telephony Jitter:** What is the performance degradation of the Acoustic Edge Classifier under high network jitter or packet loss on international Twilio call lines?
2. **Accents and Noise:** How does our vocal pitch-spike threshold perform under heavy background call-center noise or with non-native English accents?
3. **Reward API Failures:** How does the Micro-Delight Engine handle API rate limits or latency spikes from our third-party digital voucher provider during a live call?

---

## 9. Assumptions Index
- **[ASSUMPTION in §4.2]:** A pause exceeding 1500ms following an agent's pitch is the optimal threshold for detecting cognitive doubt or comparison-shopping before a polite customer refusal.
- **[ASSUMPTION in §4.3]:** An acoustic pitch variance score exceeding 7.5/10 represents a highly reliable indicator of customer emotional distress or panic.
- **[ASSUMPTION in §4.3]:** Enforcing a hard daily cap of $100 per agent, and a maximum of $25 per call, is sufficient to prevent operational abuse and fraud during the pilot.
- **[ASSUMPTION in §4.4]:** Keeping post-call coaching cards strictly private to the agent is critical to avoid creating a punitive surveillance culture and agent anxiety.
