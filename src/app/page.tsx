"use client";

import React, { useEffect, useRef, useState } from "react";
import { useConsoleStore, TranscriptLine } from "@/store/useConsoleStore";
import { maskPII } from "@/lib/pii/masker";
import { EdgeDSPTelemetrySimulator } from "@/lib/dsp/worker";
import {
  Phone,
  PhoneOff,
  Shield,
  Gift,
  Award,
  Zap,
  Activity,
  MapPin,
  Clock,
  Unlock,
  AlertTriangle,
  Play,
  CheckCircle,
  HelpCircle,
  Cpu,
  BookOpen,
  ArrowRight
} from "lucide-react";

export default function Home() {
  const store = useConsoleStore();
  const dspRef = useRef<EdgeDSPTelemetrySimulator | null>(null);
  
  // Navigation Tabs: 'console' | 'coach' | 'rules'
  const [activeTab, setActiveTab] = useState<"console" | "coach" | "rules">("console");
  
  // Showcase Simulator State variables
  const [scenarioLogs, setScenarioLogs] = useState<string[]>([]);
  const [simStep, setSimStep] = useState<number>(0);
  const [simInterval, setSimInterval] = useState<any>(null);
  const [alertNotification, setAlertNotification] = useState<string | null>(null);

  // Initialize background edge DSP simulator
  useEffect(() => {
    dspRef.current = new EdgeDSPTelemetrySimulator(
      (waveData) => useConsoleStore.getState().updateWaveform(waveData),
      (stressScore) => useConsoleStore.getState().setStressScore(stressScore),
      (pauseGap) => useConsoleStore.getState().setPauseGap(pauseGap)
    );

    addLog("System Telemetry Gateway Online", "system");
    addLog("Synchronous Inline PII Redactor Initialized (< 30ms latency)", "system");
    addLog("Local Edge WebRTC DSP Sandbox Booted (< 3% CPU limit)", "system");

    return () => {
      if (dspRef.current) dspRef.current.stop();
      if (simInterval) clearInterval(simInterval);
    };
  }, []);

  const addLog = (message: string, type: "system" | "telemetry" | "security" | "delight") => {
    const timestamp = new Date().toLocaleTimeString();
    const prefix = 
      type === "system" ? "⚙️ [SYSTEM]" :
      type === "telemetry" ? "📊 [DSP EDGE]" :
      type === "security" ? "🛡️ [PII MASK]" : "🎁 [REWARDS]";
    
    setScenarioLogs((prev) => [`[${timestamp}] ${prefix} ${message}`, ...prev.slice(0, 35)]);
  };

  const handleStartSimulation = (scenarioKey: "lost_card" | "pricing_hesitation" | "polite_inquiry") => {
    if (simInterval) clearInterval(simInterval);
    store.startScenario(scenarioKey);
    setScenarioLogs([]);
    setSimStep(0);

    const dsp = dspRef.current;
    if (!dsp) return;

    dsp.start(scenarioKey);
    addLog(`WebSocket Persistent Connection Staged to Twilio Trunk`, "system");
    addLog(`Dual-channel PCM stream initialized at 8kHz`, "telemetry");

    // Predefined Conversational Dialog scripts matching requirements
    if (scenarioKey === "lost_card") {
      runLostCardDialog(dsp);
    } else if (scenarioKey === "pricing_hesitation") {
      runPricingHesitationDialog(dsp);
    } else {
      runStandardDialog(dsp);
    }
  };

  const runLostCardDialog = (dsp: EdgeDSPTelemetrySimulator) => {
    const script = [
      { speaker: "Customer", text: "Hello? Yes, hello! Please help me, this is Elena. I am stuck in Paris..." },
      { speaker: "Agent", text: "Hello Elena, I am Sarah. Please stay calm. How can I help you today?" },
      { speaker: "Customer", text: "My entire backpack was stolen at the Metro! My passport, Visa card, and my wallet are gone!" },
      { speaker: "Customer", text: "My Visa card is 4111 2222 3333 4444. I am stranded here, my phone battery is low. My SSN is 123-45-6789, please lock my account!" },
      { speaker: "Agent", text: "I have immediately locked your card to secure your balance. Elena, I am so sorry you are going through this." },
      { speaker: "Agent", text: "I am using our Empathy Shield pathway to secure you. We will arrange emergency funds right away." }
    ];

    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine >= script.length) {
        clearInterval(interval);
        addLog("Customer stress levels stabilized. Stress Index drops below threshold", "telemetry");
        dsp.setStressed(false);
        return;
      }

      const line = script[currentLine];
      const maskedText = maskPII(line.text);

      if (line.text !== maskedText) {
        addLog(`PII Masking Triggered: Redacted Credit Card / SSN credentials in 18ms`, "security");
      }

      store.addTranscriptLine(line.speaker as any, maskedText);
      addLog(`Stream chunk parsed: "${maskedText}"`, "telemetry");

      if (currentLine === 2) {
        addLog("Vocal Pitch Spike registered (8.6/10) - Stress Index limits crossed!", "telemetry");
        addLog("CRITICAL DISTRESS SIGNAL - Activating Empathy Shield Lockdown", "system");
        addLog("Sales promotions blocked. Displaying pre-authorized emergency script", "system");
      }

      currentLine++;
      setSimStep(currentLine);
    }, 3800);

    setSimInterval(interval);
  };

  const runPricingHesitationDialog = (dsp: EdgeDSPTelemetrySimulator) => {
    const script = [
      { speaker: "Customer", text: "Hi, I received your setup pricing estimate of $150 per month." },
      { speaker: "Agent", text: "Yes Robert, that is our standard Tier-1 professional package." },
      { speaker: "Customer", text: "Mmm... that is a bit steep. Let me think..." },
      { speaker: "Silence", text: "" }, // Pause segment
      { speaker: "Agent", text: "I completely understand that budget is an important factor. Let me check our loyalty options." }
    ];

    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine >= script.length) {
        clearInterval(interval);
        return;
      }

      const line = script[currentLine];
      if (line.speaker === "Silence") {
        addLog("Conversational silence detected. Local edge gap timer started...", "telemetry");
        dsp.triggerSilence(true);
        
        setTimeout(() => {
          dsp.triggerSilence(false);
          addLog("Pause gap exceeded 1500ms threshold (Registered: 1650ms) - Cognitive Doubt Triggered", "telemetry");
          addLog("Displaying Loyalty Setup-Fee Waiver Playbook", "system");
          currentLine++;
          setSimStep(currentLine);
        }, 1700);
      } else {
        const maskedText = maskPII(line.text);
        store.addTranscriptLine(line.speaker as any, maskedText);
        addLog(`Stream chunk parsed: "${maskedText}"`, "telemetry");
        currentLine++;
        setSimStep(currentLine);
      }
    }, 3800);

    setSimInterval(interval);
  };

  const runStandardDialog = (dsp: EdgeDSPTelemetrySimulator) => {
    const script = [
      { speaker: "Customer", text: "Hi, I just wanted to verify if my monthly statement has been posted?" },
      { speaker: "Agent", text: "Hello! Yes, your statement for May was finalized this morning." },
      { speaker: "Customer", text: "Oh perfect, thank you so much for the quick help!" }
    ];

    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine >= script.length) {
        clearInterval(interval);
        return;
      }

      const line = script[currentLine];
      const maskedText = maskPII(line.text);
      store.addTranscriptLine(line.speaker as any, maskedText);
      addLog(`Stream chunk parsed: "${maskedText}"`, "telemetry");
      currentLine++;
      setSimStep(currentLine);
    }, 3800);

    setSimInterval(interval);
  };

  const handleStopCall = async () => {
    if (simInterval) clearInterval(simInterval);
    if (dspRef.current) dspRef.current.stop();
    
    addLog("Agent triggered manual disconnect. Ending live WS Telemetry", "system");
    addLog("Analyzing redacted transcript chunks via Ambient QA Coach...", "system");
    
    try {
      const response = await fetch("/api/qa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenarioKey: store.activeScenario,
          transcripts: store.transcripts
        })
      });
      
      const result = await response.json();
      if (result.success && result.data) {
        const cardData = result.data;
        addLog(`QA Audit Complete. Evaluator: ${cardData.source || "System Grader"}`, "delight");
        
        useConsoleStore.setState((state) => ({
          coachingCards: [
            {
              id: cardData.cardId,
              timestamp: cardData.timestamp,
              rating: cardData.rating,
              score: cardData.score,
              activeListening: cardData.metrics.activeListening,
              compliance: cardData.metrics.compliance,
              tip: cardData.tip
            },
            ...state.coachingCards
          ],
          callStatus: "ended",
          isPlaying: false
        }));
        
        setAlertNotification(`Ambient QA Coaching Evaluated: "${cardData.rating}" (Score: ${cardData.score}%)`);
        setTimeout(() => setAlertNotification(null), 6000);
      } else {
        store.triggerPostCallQA();
      }
    } catch (e) {
      console.error("Failed to run full-stack QA audit: ", e);
      store.triggerPostCallQA();
    }
  };

  const handleClaimVoucher = (amount: number) => {
    const result = store.claimVoucher(amount);
    if (result.success) {
      addLog(`Authorized $${amount} Starbucks Digital Voucher issued live`, "delight");
      setAlertNotification(`Successfully issued $${amount} Starbucks Voucher code: ${store.vouchers[store.vouchers.length - 1]?.code}`);
      setTimeout(() => setAlertNotification(null), 8000);
    } else {
      addLog(`Blocked reward authorization: ${result.error}`, "security");
      setAlertNotification(`Blocked: ${result.error}`);
      setTimeout(() => setAlertNotification(null), 5000);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#090d16] text-[#f8fafc] font-sans antialiased min-h-screen">
      {/* 1. Global Navigation Bar */}
      <header className="glass-panel sticky top-0 z-50 border-b border-surface-border px-6 py-4 flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="bg-accent-cyan/10 p-2 rounded-lg border border-accent-cyan/20">
            <Shield className="w-6 h-6 text-accent-cyan" />
          </div>
          <div>
            <h1 className="text-lg font-header font-semibold tracking-wide text-text-primary">
              Vanguard <span className="text-accent-teal">Empathy Shield</span>
            </h1>
            <p className="text-[10px] uppercase tracking-wider text-text-secondary">
              Real-time In-Call Conversion Analysis
            </p>
          </div>
        </div>

        {/* Dynamic Tab Switchers */}
        <nav className="flex items-center gap-1 bg-surface-slate/80 p-1 rounded-lg border border-surface-border">
          <button
            onClick={() => setActiveTab("console")}
            className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === "console"
                ? "bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Agent Console
          </button>
          <button
            onClick={() => setActiveTab("coach")}
            className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === "coach"
                ? "bg-accent-teal/10 text-accent-teal border border-accent-teal/20"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Private Coach Portal
          </button>
          <button
            onClick={() => setActiveTab("rules")}
            className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === "rules"
                ? "bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Crisis-to-Rescue Rules
          </button>
        </nav>

        {/* Agent Badge Info */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-surface-slate/50 px-3 py-1.5 rounded-full border border-surface-border">
            <Award className="w-4 h-4 text-accent-teal" />
            <span className="text-xs font-medium text-text-primary">Sarah (Agent)</span>
            <div className="bg-accent-cyan/20 px-2 py-0.5 rounded-full text-[10px] text-accent-cyan border border-accent-cyan/30">
              +{store.empathyFuelPoints} Fuel
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-success-emerald animate-ping" />
            <span className="text-[10px] uppercase text-text-secondary tracking-wider">Showcase Mode</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-12 gap-6">
        
        {/* Tab 1: Agent Active Workspace Console */}
        {activeTab === "console" && (
          <>
            {/* Left: Showcase Simulator Controller Panel */}
            <section className="col-span-12 lg:col-span-4 flex flex-col gap-6">
              {/* Simulator Card */}
              <div className="glass-panel p-5 rounded-2xl flex flex-col gap-4 shadow-xl">
                <div className="flex items-center gap-2 border-b border-surface-border pb-3">
                  <Cpu className="w-5 h-5 text-accent-cyan" />
                  <h3 className="font-header text-sm font-semibold text-text-primary">
                    Showcase Scenario Sandbox
                  </h3>
                </div>

                <p className="text-xs text-text-secondary leading-relaxed">
                  Select a B2B pre-recorded call scenario to simulate live WebRTC VoIP streams, edge telemetry classifiers, and inline PII redactions.
                </p>

                {/* Scenario Trigger Buttons */}
                <div className="flex flex-col gap-2 mt-2">
                  <button
                    onClick={() => handleStartSimulation("lost_card")}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      store.activeScenario === "lost_card"
                        ? "bg-danger-crimson/10 border-danger-crimson text-danger-crimson font-medium shadow-md shadow-danger-crimson/10"
                        : "bg-surface-slate/40 border-surface-border text-text-secondary hover:text-text-primary hover:border-accent-cyan/40"
                    }`}
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-semibold text-text-primary">Scenario A: Traveler Loss Crisis</span>
                      <span className="text-[10px] text-text-secondary">Pitch variance triggers Empathy Shield</span>
                    </div>
                    <Play className="w-4 h-4 text-accent-cyan" />
                  </button>

                  <button
                    onClick={() => handleStartSimulation("pricing_hesitation")}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      store.activeScenario === "pricing_hesitation"
                        ? "bg-accent-cyan/10 border-accent-cyan text-accent-cyan font-medium shadow-md shadow-accent-cyan/10"
                        : "bg-surface-slate/40 border-surface-border text-text-secondary hover:text-text-primary hover:border-accent-cyan/40"
                    }`}
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-semibold text-text-primary">Scenario B: Pricing Doubt Gap</span>
                      <span className="text-[10px] text-text-secondary">1500ms silence flags loyalty waiver</span>
                    </div>
                    <Play className="w-4 h-4 text-accent-cyan" />
                  </button>

                  <button
                    onClick={() => handleStartSimulation("polite_inquiry")}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      store.activeScenario === "polite_inquiry"
                        ? "bg-accent-teal/10 border-accent-teal text-accent-teal font-medium shadow-md shadow-accent-teal/10"
                        : "bg-surface-slate/40 border-surface-border text-text-secondary hover:text-text-primary hover:border-accent-cyan/40"
                    }`}
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-semibold text-text-primary">Scenario C: Basic Call Statement</span>
                      <span className="text-[10px] text-text-secondary">Standard low-stress support flow</span>
                    </div>
                    <Play className="w-4 h-4 text-accent-cyan" />
                  </button>
                </div>

                {/* Call Controller Trigger */}
                {store.callStatus !== "idle" && (
                  <button
                    onClick={handleStopCall}
                    className="w-full mt-2 bg-danger-crimson hover:bg-danger-crimson/90 text-text-primary text-xs py-2.5 rounded-xl font-medium flex items-center justify-center gap-2 border border-danger-crimson/20 transition-all cursor-pointer"
                  >
                    <PhoneOff className="w-4 h-4" /> End Call & Run QA Audit
                  </button>
                )}
              </div>

              {/* Real-time Technical logs */}
              <div className="glass-panel p-5 rounded-2xl flex-1 flex flex-col gap-3 min-h-[300px] shadow-xl">
                <div className="flex items-center gap-2 border-b border-surface-border pb-3">
                  <Activity className="w-5 h-5 text-accent-teal" />
                  <h3 className="font-header text-sm font-semibold text-text-primary">
                    Real-time Architectural Logs
                  </h3>
                </div>

                <div className="flex-1 bg-[#05070d]/80 rounded-xl p-3 font-mono text-[10px] text-text-secondary overflow-y-auto leading-relaxed border border-surface-border">
                  {scenarioLogs.length === 0 ? (
                    <div className="text-text-secondary/50 italic">Telemetry stream standby. Launch scenario to audit.</div>
                  ) : (
                    <div className="flex flex-col gap-1.5">
                      {scenarioLogs.map((log, idx) => (
                        <div key={idx} className={
                          log.includes("[SYSTEM]") ? "text-accent-cyan" :
                          log.includes("[PII MASK]") ? "text-[#f59e0b]" :
                          log.includes("[REWARDS]") ? "text-success-emerald" : "text-text-secondary"
                        }>
                          {log}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Right Side: Primary Call Workspace and Empathy Shield */}
            <section className="col-span-12 lg:col-span-8 flex flex-col gap-6">
              
              {/* Notification Overlay Banner */}
              {alertNotification && (
                <div className="bg-surface-slate border border-accent-cyan p-4 rounded-xl flex items-center justify-between shadow-lg empathy-shield-pulse text-xs text-text-primary">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-accent-cyan" />
                    <span>{alertNotification}</span>
                  </div>
                </div>
              )}

              {/* Call Details Bar */}
              <div className="glass-panel p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-full ${
                    store.callStatus === "connected" ? "bg-success-emerald/10 text-success-emerald" :
                    store.callStatus === "connecting" ? "bg-[#f59e0b]/15 text-[#f59e0b]" : "bg-surface-slate/60 text-text-secondary"
                  }`}>
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-text-primary">
                      {store.callStatus === "idle" ? "Call Line Inactive" : `Customer Session: ${store.customerName}`}
                    </div>
                    <div className="text-[10px] text-text-secondary flex items-center gap-3 mt-0.5">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {store.customerLocation}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 10:45 PM (Local)</span>
                    </div>
                  </div>
                </div>

                {/* Connection Live stats */}
                {store.callStatus !== "idle" && (
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="text-[10px] uppercase text-text-secondary tracking-wider">Stress Index</div>
                      <div className={`text-sm font-header font-bold transition-all duration-700 ease-in-out ${
                        store.activeStressScore > 7.5 ? "text-danger-crimson drop-shadow-[0_0_6px_rgba(225,29,72,0.4)]" : "text-success-emerald"
                      }`}>
                        {store.activeStressScore} / 10
                      </div>
                    </div>
                    {store.activePauseGap > 0 && (
                      <div className="text-right">
                        <div className="text-[10px] uppercase text-text-secondary tracking-wider">Pause Silence</div>
                        <div className={`text-sm font-header font-bold transition-all duration-700 ease-in-out ${
                          store.activePauseGap > 1500 ? "text-[#f59e0b]" : "text-text-primary"
                        }`}>
                          {store.activePauseGap} ms
                        </div>
                      </div>
                    )}
                    <div className="text-right">
                      <div className="text-[10px] uppercase text-text-secondary tracking-wider">RT Latency</div>
                      <div className="text-sm font-header font-bold text-accent-cyan">12 ms</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Dynamic Waveform Visualizer */}
              <div className="glass-panel p-5 rounded-2xl flex flex-col gap-3 shadow-lg">
                <div className="flex items-center justify-between text-xs text-text-secondary">
                  <span className="flex items-center gap-1.5"><Activity className="w-4 h-4 text-accent-cyan" /> Edge WebRTC Audio Telemetry</span>
                  <span>Audio Stream Frequency</span>
                </div>
                {/* Waveform Bar display */}
                <div className="h-16 flex items-center justify-between gap-1 mt-2">
                  {store.audioWaveformData.map((val, idx) => (
                    <div
                      key={idx}
                      style={{ height: `${Math.max(8, val * 1.2)}%` }}
                      className={`flex-1 rounded-full transition-all duration-100 ${
                        store.empathyShieldActive ? "bg-danger-crimson shadow-sm shadow-danger-crimson/50" : "bg-accent-teal"
                      }`}
                    />
                  ))}
                </div>
              </div>

                     {/* 2. Main In-Call Shields Panel (Side-by-Side Grid) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Left Panel: Sales Recommendation Console */}
                <div className={`glass-panel p-6 rounded-2xl relative shadow-xl transition-all duration-500 overflow-hidden flex flex-col gap-4 ${
                  !store.empathyShieldActive 
                    ? "border-accent-cyan/40 shadow-md shadow-accent-cyan/5" 
                    : "opacity-40 border-surface-border"
                }`}>
                  <div className="flex items-center justify-between border-b border-surface-border pb-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-accent-cyan">
                      <Unlock className="w-4 h-4" />
                      <span>Commercial Sales Console</span>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-wider font-semibold font-header transition-all duration-500 ${
                      !store.empathyShieldActive 
                        ? "bg-success-emerald/10 border border-success-emerald/20 text-success-emerald"
                        : "bg-surface-slate text-text-secondary"
                    }`}>
                      {!store.empathyShieldActive ? "Standby: Upsells Active" : "Marketing Suspended"}
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h4 className="text-xs font-semibold text-text-primary">Pre-Approved Account Recommendation</h4>
                      <p className="text-[10px] text-text-secondary mt-1">Upgrade account to Elite Gold to earn 2.5% bonus cashback mileage.</p>
                    </div>
                    <div className={`w-full py-2.5 rounded-xl text-center text-xs font-semibold transition-all duration-500 ${
                      !store.empathyShieldActive 
                        ? "bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan cursor-pointer hover:bg-accent-cyan/20" 
                        : "bg-surface-slate text-text-secondary/40 border-none cursor-not-allowed"
                    }`}>
                      {!store.empathyShieldActive ? "Recommend Elite Gold Upsell" : "Upsell Blocked by Empathy Shield"}
                    </div>
                  </div>

                  {/* Absolute Lockdown Layer for Stressed State */}
                  {store.empathyShieldActive && (
                    <div className="absolute inset-0 bg-[#090d16]/85 flex flex-col items-center justify-center gap-2 p-4 text-center transition-all duration-500">
                      <Shield className="w-8 h-8 text-danger-crimson animate-pulse" />
                      <span className="text-xs font-header font-bold text-danger-crimson uppercase tracking-wider">Lockdown Active</span>
                      <span className="text-[10px] text-text-secondary max-w-[200px]">Commercial sales locked out dynamically due to high customer stress.</span>
                    </div>
                  )}
                </div>

                {/* Right Panel: Empathy Shield Rescue Console */}
                <div className={`glass-panel p-6 rounded-2xl relative shadow-xl transition-all duration-500 flex flex-col gap-4 ${
                  store.empathyShieldActive 
                    ? "border-danger-crimson/70 shadow-lg shadow-danger-glow empathy-shield-pulse" 
                    : "border-surface-border opacity-60"
                }`}>
                  <div className="flex items-center justify-between border-b border-surface-border pb-3">
                    <div className="flex items-center gap-2 text-xs font-semibold transition-colors duration-500">
                      <Shield className={`w-4 h-4 ${store.empathyShieldActive ? "text-danger-crimson animate-bounce" : "text-text-secondary"}`} />
                      <span className={store.empathyShieldActive ? "text-danger-crimson font-bold" : "text-text-secondary"}>
                        Empathy Shield Console
                      </span>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-wider font-semibold font-header transition-all duration-500 ${
                      store.empathyShieldActive 
                        ? "bg-danger-crimson/10 border border-danger-crimson/20 text-danger-crimson"
                        : "bg-surface-slate text-text-secondary"
                    }`}>
                      {store.empathyShieldActive ? "Active" : "Standby"}
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col gap-4 justify-between">
                    {/* Script Guidelines */}
                    <div className={`rounded-xl p-3 text-xs transition-all duration-500 ${
                      store.empathyShieldActive 
                        ? "bg-danger-crimson/5 border border-danger-crimson/20 text-text-primary" 
                        : "bg-surface-slate/30 border border-surface-border/50 text-text-secondary/50"
                    }`}>
                      <div className={`font-semibold mb-1 flex items-center gap-1.5 ${
                        store.empathyShieldActive ? "text-danger-crimson" : "text-text-secondary"
                      }`}>
                        <AlertTriangle className="w-3.5 h-3.5" /> 
                        <span>{store.empathyShieldActive ? "Empathy Reassurance Script" : "Empathy Script Standby"}</span>
                      </div>
                      <p className="italic">
                        {store.empathyShieldActive 
                          ? '"Elena, please do not worry about your accounts. I have completely secured your cards and balance. We are going to resolve this emergency for you immediately."'
                          : 'Reassurance prompts display dynamically during stressful conversational triggers.'}
                      </p>
                    </div>

                    {/* Crisis Actions / Delights */}
                    <div className="flex flex-col gap-2">
                      <span className="text-[9px] uppercase text-text-secondary tracking-wider font-semibold">Pre-Authorized Crisis Actions</span>
                      <div className="flex flex-col gap-2">
                        <button
                          disabled={!store.empathyShieldActive}
                          onClick={() => handleClaimVoucher(25)}
                          className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left transition-all ${
                            store.empathyShieldActive 
                              ? "bg-surface-slate hover:bg-accent-cyan/10 border-surface-border text-text-primary cursor-pointer hover:border-accent-cyan" 
                              : "bg-surface-slate/20 border-surface-border/50 text-text-secondary/40 cursor-not-allowed"
                          }`}
                        >
                          <div>
                            <div className="text-[11px] font-semibold">Issue $25 Local Emergency Cash</div>
                            <div className="text-[8px] opacity-70">Generates ATM SMS token instantly</div>
                          </div>
                          <Gift className="w-3.5 h-3.5 text-accent-cyan" />
                        </button>

                        <button
                          disabled={!store.empathyShieldActive}
                          onClick={() => {
                            addLog("Provisioned Digital virtual card to mobile wallet", "system");
                            setAlertNotification("Virtual Debit Card sent directly to customer's mobile wallet successfully.");
                            setTimeout(() => setAlertNotification(null), 5000);
                          }}
                          className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left transition-all ${
                            store.empathyShieldActive 
                              ? "bg-surface-slate hover:bg-accent-teal/10 border-surface-border text-text-primary cursor-pointer hover:border-accent-teal" 
                              : "bg-surface-slate/20 border-surface-border/50 text-text-secondary/40 cursor-not-allowed"
                          }`}
                        >
                          <div>
                            <div className="text-[11px] font-semibold">Provision Mobile Wallet Card</div>
                            <div className="text-[8px] opacity-70">Restores instant traveling funds</div>
                          </div>
                          <Zap className="w-3.5 h-3.5 text-accent-teal" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

                {/* Hesitation proposals / setup fee waivers triggers */}
                {store.activePauseGap > 1500 && store.activeScenario === "pricing_hesitation" && (
                  <div className="bg-gradient-to-r from-[#f59e0b]/15 to-transparent border border-[#f59e0b]/30 rounded-xl p-4 text-xs leading-relaxed text-text-primary mt-4 empathy-shield-pulse">
                    <div className="font-semibold text-[#f59e0b] mb-1 flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4" /> Cognitive Gap detected: Robert is doubting subscription prices.
                    </div>
                    <div className="flex items-center justify-between mt-2 flex-wrap gap-2">
                      <span className="text-[10px] text-text-secondary">Loyalty trigger: offer $15 setup fee waiver playbook</span>
                      <button
                        onClick={() => handleClaimVoucher(15)}
                        className="bg-[#f59e0b]/20 hover:bg-[#f59e0b]/30 border border-[#f59e0b]/40 text-[#f59e0b] px-3 py-1 rounded-lg text-[10px] font-semibold transition-all cursor-pointer"
                      >
                        Apply $15 Setup Waiver
                      </button>
                    </div>
                  </div>
                )}

              {/* Vouchers Claim Tracker and budget indicator */}
              <div className="glass-panel p-5 rounded-2xl flex flex-col gap-3 shadow-lg">
                <div className="flex items-center justify-between border-b border-surface-border pb-2.5">
                  <div className="flex items-center gap-2 text-xs text-text-primary font-semibold">
                    <Gift className="w-4 h-4 text-accent-cyan" />
                    <span>Live Showcase Micro-Delight Ledger</span>
                  </div>
                  <div className="text-right text-[10px] text-text-secondary">
                    Vouchers this call: <span className="font-bold text-text-primary">${store.vouchersClaimedThisCall}</span> / $25 cap
                  </div>
                </div>

                {/* Daily caps indicator limit */}
                <div className="flex items-center justify-between text-xs mt-1">
                  <span className="text-text-secondary">Agency budget pool (Daily Limit)</span>
                  <span className="font-bold text-accent-cyan">${store.dailyRewardBudgetRemaining} remaining</span>
                </div>
                <div className="h-2 w-full bg-surface-slate rounded-full overflow-hidden border border-surface-border">
                  <div
                    style={{ width: `${store.dailyRewardBudgetRemaining}%` }}
                    className="bg-accent-cyan h-full rounded-full transition-all duration-300"
                  />
                </div>

                {/* Vouchers list layout */}
                {store.vouchers.length === 0 ? (
                  <div className="text-[10px] text-text-secondary/50 italic py-2 text-center">No digital reward coupons issued during this session.</div>
                ) : (
                  <div className="flex flex-col gap-2 mt-2">
                    {store.vouchers.map((vouch) => (
                      <div key={vouch.id} className="bg-surface-slate/80 p-2.5 rounded-xl border border-surface-border flex items-center justify-between text-xs">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-semibold text-text-primary">{vouch.partner}</span>
                          <span className="text-[9px] text-text-secondary">{new Date(vouch.timestamp).toLocaleTimeString()} - Code: <span className="text-accent-cyan font-mono font-bold">{vouch.code}</span></span>
                        </div>
                        <span className="bg-success-emerald/10 border border-success-emerald/20 text-success-emerald px-2.5 py-1 rounded-lg font-bold font-header">
                          +${vouch.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 3. Real-Time Sanitized Speech Transcript Pane */}
              <div className="glass-panel p-5 rounded-2xl flex-1 flex flex-col gap-3 min-h-[300px] shadow-lg">
                <div className="flex items-center gap-2 border-b border-surface-border pb-3">
                  <BookOpen className="w-5 h-5 text-accent-cyan" />
                  <h3 className="font-header text-sm font-semibold text-text-primary">
                    Real-time Secure Transcript Telemetry
                  </h3>
                </div>

                <div className="flex-1 bg-[#05070d]/50 border border-surface-border rounded-xl p-4 overflow-y-auto max-h-[320px] flex flex-col gap-3.5">
                  {store.transcripts.length === 0 ? (
                    <div className="text-text-secondary/40 italic text-center py-10 flex flex-col items-center justify-center gap-3">
                      <Phone className="w-8 h-8 text-text-secondary/20" />
                      <span>Standby. Speech telemetry begins upon call stream connection...</span>
                    </div>
                  ) : (
                    store.transcripts.map((line) => (
                      <div
                        key={line.id}
                        className={`flex gap-3 text-xs leading-relaxed ${
                          line.speaker === "Agent" ? "justify-end" : "justify-start"
                        }`}
                      >
                        <div className={`max-w-[80%] p-3 rounded-2xl ${
                          line.speaker === "Agent"
                            ? "bg-accent-cyan/10 border border-accent-cyan/20 text-text-primary rounded-tr-none"
                            : line.text.includes("[REDACTED")
                            ? "bg-gradient-to-r from-danger-crimson/5 to-surface-slate border border-danger-crimson/20 text-text-primary rounded-tl-none shadow-sm shadow-danger-crimson/5"
                            : "bg-surface-slate border border-surface-border text-text-secondary rounded-tl-none"
                        }`}>
                          <div className="flex items-center gap-2 font-semibold text-[10px] mb-1 opacity-70">
                            <span>{line.speaker}</span>
                            <span className="text-[8px] font-normal">{new Date(line.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'})}</span>
                          </div>
                          <p>{line.text}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </section>
          </>
        )}

        {/* Tab 2: Private Post-Call QA Coaching Portal View */}
        {activeTab === "coach" && (
          <section className="col-span-12 flex flex-col gap-6">
            <div className="glass-panel p-6 rounded-2xl shadow-xl flex flex-col gap-4">
              <div className="flex items-center gap-3 border-b border-surface-border pb-4">
                <div className="bg-accent-teal/10 p-2.5 rounded-lg border border-accent-teal/20">
                  <Award className="w-6 h-6 text-accent-teal" />
                </div>
                <div>
                  <h2 className="text-xl font-header font-bold text-text-primary">Sarah's Private QA Coaching Dashboard</h2>
                  <p className="text-xs text-text-secondary mt-0.5">Automated positive-first ratings compiled by the Ambient QA Coach (FR-8).</p>
                </div>
              </div>

              <p className="text-xs text-text-secondary max-w-3xl leading-relaxed">
                Kept strictly confidential to the agent to prevent standard punitive call-center anxiety. The coach highlights metrics and delivers custom learning advice post-call.
              </p>

              {/* Aggregated dashboard cards metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-2">
                <div className="bg-surface-slate/85 border border-surface-border rounded-xl p-4 text-center">
                  <div className="text-[10px] uppercase text-text-secondary tracking-wider">Average QA Empathy Score</div>
                  <div className="text-3xl font-header font-bold text-accent-teal mt-1">95.4 %</div>
                </div>
                <div className="bg-surface-slate/85 border border-surface-border rounded-xl p-4 text-center">
                  <div className="text-[10px] uppercase text-text-secondary tracking-wider">Active Listening Duration</div>
                  <div className="text-3xl font-header font-bold text-accent-cyan mt-1">93.5 %</div>
                </div>
                <div className="bg-surface-slate/85 border border-surface-border rounded-xl p-4 text-center">
                  <div className="text-[10px] uppercase text-text-secondary tracking-wider">Compliance Adherence</div>
                  <div className="text-3xl font-header font-bold text-success-emerald mt-1">98.3 %</div>
                </div>
                <div className="bg-surface-slate/85 border border-surface-border rounded-xl p-4 text-center">
                  <div className="text-[10px] uppercase text-text-secondary tracking-wider">Showcase Audits Evaluated</div>
                  <div className="text-3xl font-header font-bold text-text-primary mt-1">{store.coachingCards.length} Calls</div>
                </div>
              </div>

              {/* List of Private Coaching Cards */}
              <div className="flex flex-col gap-4 mt-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary border-b border-surface-border pb-2">Your Private Performance Learning Cards</span>
                
                {store.coachingCards.map((card) => (
                  <div key={card.id} className="bg-surface-slate/60 border border-surface-border rounded-2xl p-5 shadow-lg hover:border-accent-teal/30 transition-all flex flex-col md:flex-row gap-5 justify-between">
                    <div className="flex-1 flex flex-col gap-2">
                      <div className="flex items-center gap-3">
                        <span className="bg-accent-teal/10 border border-accent-teal/20 text-accent-teal text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                          {card.rating}
                        </span>
                        <span className="text-[10px] text-text-secondary">
                          Processed: {new Date(card.timestamp).toLocaleString()}
                        </span>
                      </div>
                      
                      {/* Coach tip box */}
                      <p className="text-xs leading-relaxed text-text-primary font-medium mt-1">
                        "{card.tip}"
                      </p>
                    </div>

                    {/* Performance score numbers */}
                    <div className="flex items-center gap-6 border-t md:border-t-0 md:border-l border-surface-border pt-4 md:pt-0 md:pl-6 justify-between md:justify-end">
                      <div className="text-center">
                        <div className="text-[9px] uppercase tracking-wider text-text-secondary">Empathy Recovery</div>
                        <div className="text-xl font-header font-bold text-accent-teal mt-0.5">{card.score}%</div>
                      </div>
                      <div className="text-center">
                        <div className="text-[9px] uppercase tracking-wider text-text-secondary">Active Listening</div>
                        <div className="text-xl font-header font-bold text-accent-cyan mt-0.5">{card.activeListening}%</div>
                      </div>
                      <div className="text-center">
                        <div className="text-[9px] uppercase tracking-wider text-text-secondary">Compliance</div>
                        <div className="text-xl font-header font-bold text-success-emerald mt-0.5">{card.compliance}%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Tab 3: Crisis-to-Rescue Rules Panel */}
        {activeTab === "rules" && (
          <section className="col-span-12 flex flex-col gap-6">
            <div className="glass-panel p-6 rounded-2xl shadow-xl flex flex-col gap-4">
              <div className="flex items-center gap-3 border-b border-surface-border pb-4">
                <div className="bg-accent-cyan/10 p-2.5 rounded-lg border border-accent-cyan/20">
                  <Shield className="w-6 h-6 text-accent-cyan" />
                </div>
                <div>
                  <h2 className="text-xl font-header font-bold text-text-primary">Crisis-to-Rescue Business Rules Dashboard</h2>
                  <p className="text-xs text-text-secondary mt-0.5">Active triggers mapped by operation managers to configure telemetry alerts.</p>
                </div>
              </div>

              <p className="text-xs text-text-secondary max-w-3xl leading-relaxed">
                Rules specify which acoustic pitch variance anomalies, micro-hesitation levels, or customer sentiment patterns execute lockdown scripts and pre-approve reward budgets.
              </p>

              {/* Rules list */}
              <div className="flex flex-col gap-3 mt-3">
                {store.rules.map((rule) => (
                  <div key={rule.id} className="bg-surface-slate/80 p-4 rounded-xl border border-surface-border flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-4">
                      <div className="bg-accent-cyan/15 px-3 py-1 rounded-lg text-xs text-accent-cyan border border-accent-cyan/20 font-mono">
                        {rule.trigger}
                      </div>
                      <div className="flex items-center gap-2">
                        <ArrowRight className="w-4 h-4 text-text-secondary" />
                        <span className="text-xs font-semibold text-text-primary">{rule.action}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-success-emerald animate-ping" />
                      <span className="text-[10px] uppercase font-bold text-success-emerald tracking-wide">Active</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

      </main>

      {/* Global Footer */}
      <footer className="glass-panel border-t border-surface-border p-4 text-center text-[10px] text-text-secondary shadow-inner mt-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <span>&copy; 2026 Vanguard Financial Corporation. Empathy Shield In-Call Telemetry (Mock Showcase Portal).</span>
          <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-accent-cyan" /> Privacy Secured with Volatile In-Memory Redactors</span>
        </div>
      </footer>
    </div>
  );
}
