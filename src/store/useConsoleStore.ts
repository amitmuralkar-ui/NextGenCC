import { create } from "zustand";

export interface TranscriptLine {
  id: string;
  speaker: "Agent" | "Customer";
  text: string;
  timestamp: string;
}

export interface Voucher {
  id: string;
  amount: number;
  timestamp: string;
  code: string;
  partner: string;
}

export interface CoachingCard {
  id: string;
  timestamp: string;
  rating: string; // e.g. "Outstanding Recovery"
  score: number;  // 0 - 100
  activeListening: number; // 0 - 100
  compliance: number;      // 0 - 100
  tip: string;
}

export interface Rule {
  id: string;
  trigger: string;
  action: string;
  status: "active" | "inactive";
}

interface ConsoleState {
  // Showcase Simulator State
  activeScenario: "none" | "lost_card" | "pricing_hesitation" | "polite_inquiry";
  isPlaying: boolean;
  duration: number;
  callStatus: "idle" | "connecting" | "connected" | "ended";
  agentName: string;
  customerName: string;
  customerLocation: string;
  empathyFuelPoints: number;

  // Telemetry Metrics
  audioWaveformData: number[];
  activeStressScore: number;
  activePauseGap: number;

  // Empathy Shield Active Status
  empathyShieldActive: boolean;
  stressAlertDescription: string;
  suggestedPlaybook: string[];

  // Rewards & Budgets
  dailyRewardBudgetRemaining: number; // starts at $100
  vouchersClaimedThisCall: number;     // max $25
  vouchers: Voucher[];

  // Conversation data
  transcripts: TranscriptLine[];

  // Post-Call QA Evaluations
  coachingCards: CoachingCard[];

  // Business Rules
  rules: Rule[];

  // Actions
  startScenario: (scenario: "lost_card" | "pricing_hesitation" | "polite_inquiry") => void;
  stopScenario: () => void;
  addTranscriptLine: (speaker: "Agent" | "Customer", text: string) => void;
  claimVoucher: (amount: number) => { success: boolean; error?: string };
  setStressScore: (score: number) => void;
  setPauseGap: (gap: number) => void;
  triggerPostCallQA: () => void;
  updateWaveform: (data: number[]) => void;
}

const DEFAULT_PLAYBOOKS = {
  lost_card: [
    "Acknowledge stress immediately: 'I am so sorry to hear you are stuck in Paris. We will secure your funds right now.'",
    "Single-click ATM Release: Tap 'Issue $50 Emergency ATM Code' to bypass physical cards.",
    "Provision Virtual Wallet Card: Tap 'Push Mobile Wallet Card' to instantly restore client spending."
  ],
  pricing_hesitation: [
    "Acknowledge the gap: 'I understand pricing is an important factor. Let's look at the direct value breakdown.'",
    "Authorized Loyalty waiver: Tap 'Waiver $15 Setup Fee' to reward long-term partnership."
  ],
  polite_inquiry: [
    "Provide friendly support and maintain standard product value points."
  ]
};

export const useConsoleStore = create<ConsoleState>((set, get) => ({
  activeScenario: "none",
  isPlaying: false,
  duration: 0,
  callStatus: "idle",
  agentName: "Sarah",
  customerName: "Elena Vance",
  customerLocation: "Paris, France",
  empathyFuelPoints: 12,

  audioWaveformData: Array(30).fill(10),
  activeStressScore: 1.2,
  activePauseGap: 0,

  empathyShieldActive: false,
  stressAlertDescription: "",
  suggestedPlaybook: [],

  dailyRewardBudgetRemaining: 100,
  vouchersClaimedThisCall: 0,
  vouchers: [],

  transcripts: [],
  coachingCards: [
    {
      id: "coach-0",
      timestamp: "2026-05-30T14:22:00Z",
      rating: "Strong Active Resolution",
      score: 92,
      activeListening: 95,
      compliance: 100,
      tip: "Outstanding job handling the fraudulent charge query. On your next call, try holding a 1-second pause when the customer hesitates to let them fully explain their doubt before stepping in."
    }
  ],

  rules: [
    { id: "rule-1", trigger: "Pitch Spike > 7.5", action: "Lockdown Sales & Activate Empathy Shield", status: "active" },
    { id: "rule-2", trigger: "Vocal Tremor Detected", action: "Flag Emotional Crisis", status: "active" },
    { id: "rule-3", trigger: "Lost Card semantic match", action: "Show pre-authorized voucher options", status: "active" },
    { id: "rule-4", trigger: "Pricing Pause > 1500ms", action: "Suggest setup-fee loyalty waiver", status: "active" }
  ],

  startScenario: (scenario) => {
    const isLostCard = scenario === "lost_card";
    const isPricing = scenario === "pricing_hesitation";

    set({
      activeScenario: scenario,
      isPlaying: true,
      callStatus: "connecting",
      duration: 0,
      customerName: isLostCard ? "Elena Vance" : isPricing ? "Robert Sterling" : "Alice Sterling",
      customerLocation: isLostCard ? "Paris, France" : isPricing ? "London, UK" : "New York, USA",
      activeStressScore: isLostCard ? 8.2 : 2.5,
      empathyShieldActive: false,
      stressAlertDescription: "",
      suggestedPlaybook: DEFAULT_PLAYBOOKS[scenario] || [],
      vouchersClaimedThisCall: 0,
      transcripts: [],
      audioWaveformData: Array(30).fill(15)
    });
  },

  stopScenario: () => {
    set({
      activeScenario: "none",
      isPlaying: false,
      callStatus: "idle",
      duration: 0,
      activeStressScore: 1.2,
      activePauseGap: 0,
      empathyShieldActive: false,
      stressAlertDescription: ""
    });
  },

  addTranscriptLine: (speaker, text) => {
    const newLine: TranscriptLine = {
      id: `line-${Date.now()}-${Math.random()}`,
      speaker,
      text,
      timestamp: new Date().toISOString()
    };
    set((state) => ({
      transcripts: [...state.transcripts, newLine]
    }));
  },

  claimVoucher: (amount) => {
    const { dailyRewardBudgetRemaining, vouchersClaimedThisCall } = get();

    if (dailyRewardBudgetRemaining < amount) {
      return { success: false, error: "Daily agency reward budget limit exhausted" };
    }
    if (vouchersClaimedThisCall + amount > 25) {
      return { success: false, error: "Exceeds $25 maximum voucher allocation per individual call limit" };
    }

    const newVoucher: Voucher = {
      id: `vouch-${Date.now()}`,
      amount,
      timestamp: new Date().toISOString(),
      code: `VOUCH-${Math.random().toString(36).substring(3, 9).toUpperCase()}`,
      partner: "Starbucks Digital Vouchers"
    };

    set((state) => ({
      dailyRewardBudgetRemaining: state.dailyRewardBudgetRemaining - amount,
      vouchersClaimedThisCall: state.vouchersClaimedThisCall + amount,
      vouchers: [...state.vouchers, newVoucher],
      empathyFuelPoints: state.empathyFuelPoints + 5
    }));

    return { success: true };
  },

  setStressScore: (score) => {
    const triggerEmpathyShield = score > 7.5;
    set({
      activeStressScore: parseFloat(score.toFixed(1)),
      empathyShieldActive: triggerEmpathyShield,
      stressAlertDescription: triggerEmpathyShield ? "CRITICAL CUSTOMER STRESS STATE REGISTERED" : ""
    });
  },

  setPauseGap: (gap) => {
    set({ activePauseGap: gap });
  },

  triggerPostCallQA: () => {
    const { activeScenario, transcripts } = get();
    if (activeScenario === "none") return;

    let score = 85;
    let rating = "Quality Resolution";
    let activeListening = 90;
    let compliance = 100;
    let tip = "Good resolution. Consider matching vocal speed to reduce the friction during early greeting states.";

    if (activeScenario === "lost_card") {
      score = 98;
      rating = "Outstanding Empathy Recovery";
      activeListening = 100;
      compliance = 100;
      tip = "Exceptional active response to travel fraud crisis. By securing emergency SMS withdraw approvals instantly, you successfully averted brand fallout.";
    } else if (activeScenario === "pricing_hesitation") {
      score = 94;
      rating = "Strong Value Framing";
      activeListening = 92;
      compliance = 95;
      tip = "Great patience listening to Robert's fee doubt. Offering the $15 loyalty setup waiver was a timely rescue that secured the contract.";
    }

    const newCard: CoachingCard = {
      id: `coach-${Date.now()}`,
      timestamp: new Date().toISOString(),
      rating,
      score,
      activeListening,
      compliance,
      tip
    };

    set((state) => ({
      coachingCards: [newCard, ...state.coachingCards],
      callStatus: "ended",
      isPlaying: false
    }));
  },

  updateWaveform: (data) => {
    set({ audioWaveformData: data });
  }
}));
