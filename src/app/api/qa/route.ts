import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

interface QARequest {
  scenarioKey: string;
  transcripts: Array<{ id: string; speaker: string; text: string; timestamp: string }>;
}

export async function POST(req: NextRequest) {
  try {
    const body: QARequest = await req.json();
    const { scenarioKey, transcripts = [] } = body;

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      // 1. Live Google Gemini AI Grading Integration
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ 
          model: "gemini-1.5-flash",
          generationConfig: { responseMimeType: "application/json" }
        });

        const prompt = `
          You are the B2B Ambient QA Coach inside Vanguard Financial Support Center.
          Your task is to analyze the following call transcript and generate a private, positive-first coaching card.
          Review how well the agent managed customer emotional recovery, resolved queries, and practiced active listening.
          
          Transcript:
          ${JSON.stringify(transcripts, null, 2)}
          
          Provide a JSON response matching precisely the following schema:
          {
            "rating": "A short 2-3 word positive resolution category (e.g., 'Outstanding Empathy Recovery', 'Active Value Framing')",
            "score": A numerical score between 80 and 100 representing Empathy Recovery,
            "activeListening": A numerical score between 80 and 100,
            "compliance": A numerical score between 80 and 100,
            "tip": "A single-sentence constructive coaching tip. It MUST be positive-first, highly supportive, and recommend a specific action for agent Sarah on her next calls."
          }
        `;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();
        const qaOutput = JSON.parse(responseText.trim());

        return NextResponse.json({
          success: true,
          data: {
            cardId: `coach-gemini-${Date.now()}`,
            score: qaOutput.score || 90,
            rating: qaOutput.rating || "Empathy Resolution",
            metrics: {
              activeListening: qaOutput.activeListening || 90,
              compliance: qaOutput.compliance || 100,
              empathyRecovery: qaOutput.score || 90,
              resolutionEfficiency: 95
            },
            tip: qaOutput.tip || "Exceptional active response. Continue matching customer speed patterns to stabilize distress.",
            source: "Google Gemini 1.5 Flash",
            timestamp: new Date().toISOString()
          }
        });
      } catch (geminiError: any) {
        console.error("Gemini API execution error: ", geminiError);
        // Fallback to high-fidelity mock if API call fails
      }
    }

    // 2. High-Fidelity Mock Fallback (Runs if no key or API execution failed)
    let score = 88;
    let rating = "Positive Active Resolution";
    let activeListening = 90;
    let compliance = 100;
    let tip = "Well done resolving customer doubts. On future calls, consider matching client speech pacing to build rapport early in the conversation.";

    if (scenarioKey === "lost_card") {
      score = 98;
      rating = "Outstanding Empathy Recovery";
      activeListening = 100;
      compliance = 100;
      tip = "Exceptional active response to travel fraud crisis. By securing emergency SMS withdraw approvals instantly, you successfully averted brand fallout.";
    } else if (scenarioKey === "pricing_hesitation") {
      score = 94;
      rating = "Strong Value Framing";
      activeListening = 92;
      compliance = 95;
      tip = "Great patience listening to Robert's fee doubt. Offering the $15 loyalty setup waiver was a timely rescue that secured the contract.";
    } else if (scenarioKey === "polite_inquiry") {
      score = 90;
      rating = "Excellent Efficiency";
      activeListening = 90;
      compliance = 100;
      tip = "Quick and precise resolution. Good usage of active affirmation tokens to keep the client reassured.";
    }

    return NextResponse.json({
      success: true,
      data: {
        cardId: `coach-${Date.now()}`,
        score,
        rating,
        metrics: {
          activeListening,
          compliance,
          empathyRecovery: score,
          resolutionEfficiency: 95
        },
        tip,
        source: "Demo Telemetry Mock Gateway (Fallback)",
        timestamp: new Date().toISOString()
      }
    });

  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: error?.message || "Failed to process post-call quality evaluation."
        }
      },
      { status: 500 }
    );
  }
}
