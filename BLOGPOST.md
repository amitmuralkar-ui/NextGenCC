# Redefining Support: Building an Ambient Gen AI Copilot for Call Centers in APAC

### 🚀 Google Gen AI Academy: "Meet the Builders" Campaign Submission
**Author:** Amit Muralkar  
**Project:** Vanguard Empathy Shield  
**Google AI Stack:** Google Gemini 1.5 Flash API & Google Cloud Run  

---

## The Vision: Turning Stressed Call Centers into Engines of Trust

Customer support centers are traditionally operated as highly stressed cost centers. Support agents handle hundreds of calls a day, pressured by rigid metrics like Average Handle Time (AHT) and strict service level agreements. In major customer service hubs across the Asia-Pacific (APAC) region—spanning Sydney, Melbourne, Brisbane, Sydney, Adelaide, Sydney, Brisbane, Kuala Lumpur, Sydney, Melbourne, etc.—this metric pressure causes a massive human cost: **agent burnout** and **lost customer delight opportunities**. 

During high-anxiety emotional or financial crises (such as travel fraud or a lost card abroad), human agents often overlook key distress cues. Moreover, standard quality assurance (QA) auditing is performed retrospectively by hand days after the fact on less than 2% of calls. It is slow, highly punitive, and breeds internal anxiety.

**Vanguard Empathy Shield** is an ambient hybrid Edge-to-Cloud AI copilot that listens to in-call streams, detects customer distress triggers in real-time, blocks aggressive commercial promotions, and replaces manual spreadsheets with encouraging, private, positive-first generative coaching cards immediately post-call.

---

## Visual Showcase: The Empathy Shield Console

Below is a live rendering of our custom **Glassmorphic Agent Console**, featuring real-time telemetry monitors, active Sales Shield lockdowns, Starbucks digital reward vouchers, and our **Showcase Scenario Sandbox**:

![Vanguard Empathy Shield Agent Console](./public/agent_console_empathy_shield.png)

---

## The Core Technical Pipeline: Hybrid Edge-to-Cloud Architecture

To support a strict **150ms round-trip latency budget** and maintain strict **financial PII compliance**, the platform implements a decoupled hybrid architecture:

```
[VoIP Stream / Twilio]
       │
       ▼
 1. [Browser Wasm Edge DSP] ────► Local Stress spikes & silence gaps detected in <50ms
       │
       ▼
 2. [Inline PII Mask Filter] ───► CCs & SSNs redacted in volatile RAM in <30ms
       │
       ▼ (Secure Masked Payload)
 3. [Next.js App API Layer]
       │
       ▼ (Asynchronous Queue)
 4. [Google Gemini 1.5 Flash] ──► Custom QA Audits & positive-first coaching tips
```

### 1. Local Edge DSP (Browser WebAssembly)
To preserve client computer resources, lightweight vocal pitch-spike and conversational silence analysis execute directly inside the browser using WebRTC signal processing compiled to **WebAssembly (Wasm)**.
- **FR-3 (Edge telemetry):** Classifies pitch spikes and vocal tremors using less than **3% client CPU**.
- **FR-4 (Hesitation check):** Silence gaps exceeding **1500ms** following an agent's proposal trigger an orange "Cognitive Doubt" indicator, prompting setup fee waiver playbooks.

### 2. Inline PII Mask Filter (Volatile RAM Processing)
To protect sensitive financial credentials and ensure strict data safety:
- **FR-2 (PII Masking):** Transcripts pass through a synchronous in-memory Regex and Named-Entity Recognition (NER) pipeline that redacts Credit Cards and Social Security Numbers into `[REDACTED_CARD]` and `[REDACTED_SSN]` tokens under **18ms**—strictly bypassing persistent disk writes.

### 3. Cloud Gen AI (Google Gemini 1.5 Flash API)
Asynchronously, immediately upon call termination:
- **FR-7 & FR-8 (Ambient QA Coach):** The client POSTs the redacted transcript history to the Next.js server. The backend invokes **Google Gemini 1.5 Flash** using the official `@google/generative-ai` SDK.
- Gemini reads the conversation context, grades the call on empathy recovery and active listening, and authors a **completely custom, positive-first learning card** delivered privately to the agent's coaching portal to encourage professional growth.

---

## Google Cloud AI Technologies Utilized

1. **Google Gemini 1.5 Flash API:**
   - Powers the core cognitive engine of the Ambient QA Coach. Using its high-speed inference and **JSON response MIME constraints**, it generates syntactically perfect, structured, positive-first performance feedback cards.
2. **Google Cloud Run:**
   - Packages the Next.js App Router full-stack runtime, lightweight caching fallbacks, and WebSockets receivers inside a production-grade multi-stage container. Cloud Run scales the real-time telemetry serverlessly while maintaining low connection latency.

---

## How to Set Up and Test the Showcase App

### Prerequisites
- Node.js 18+ installed locally.
- A Google Gemini API Key (available for free at the [Google AI Studio](https://aistudio.google.com/)).

### Step 1: Install Dependencies
```bash
git clone https://github.com/amitmuralkar-ui/NextGenCC.git
cd NextGenCC
npm install
```

### Step 2: Configure Environment Secret
Create a `.env.local` file in the project root:
```bash
GEMINI_API_KEY="your-gemini-api-key-here"
```

### Step 3: Run the Development Server
```bash
npm run dev
```
*Open `http://localhost:3000` in your web browser. You will be greeted by the APAC Builder Pitch page. Click **"Launch Live Simulation Console"** to run pre-recorded customer crisis stories and see live Gemini AI grading in action.*

### Step 4: Run the Production Docker Container
To verify the containerized bundle:
```bash
docker-compose up --build
```
*Port `8080` is exposed, matching standard Google Cloud Run port bindings.*

---

## Conclusion: Empowering, Not Policing

Vanguard Empathy Shield demonstrates that generative artificial intelligence can be used to **uplift support agents** rather than surveil them. By combining ultra-fast local edge classification with secure, PII-masked Google Gemini cloud reviews, we prove that APAC contact centers can increase dynamic sales delight moments while actively protecting customer privacy and agent mental health.
