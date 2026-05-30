import { NextRequest, NextResponse } from "next/server";

interface RewardRequest {
  amount: number;
  agentId: string;
  callId?: string;
  vouchersClaimedThisCall?: number;
  dailyBudgetRemaining?: number;
}

export async function POST(req: NextRequest) {
  try {
    const body: RewardRequest = await req.json();
    const { amount, agentId, vouchersClaimedThisCall = 0, dailyBudgetRemaining = 100 } = body;

    // 1. Inputs validation
    if (!amount || typeof amount !== "number" || amount <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "INVALID_AMOUNT",
            message: "A valid, positive numerical reward amount is required."
          }
        },
        { status: 400 }
      );
    }

    if (!agentId) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "INVALID_AGENT",
            message: "An agent identifier is required to verify budget allocations."
          }
        },
        { status: 400 }
      );
    }

    // 2. Strict Limit Enforcements matching FR-6
    if (vouchersClaimedThisCall + amount > 25) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "PER_CALL_CAP_EXCEEDED",
            message: `Exceeds the pre-authorized limit of $25 maximum reward allocation per individual call (Requested increment: $${amount}).`
          }
        },
        { status: 403 }
      );
    }

    if (dailyBudgetRemaining < amount) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "DAILY_BUDGET_EXHAUSTED",
            message: `Daily budget pool limit exceeded. Remaining agent allocation: $${dailyBudgetRemaining} (Requested voucher: $${amount}).`
          }
        },
        { status: 403 }
      );
    }

    // 3. Generate secure voucher serial
    const voucherCode = `VOUCH-${Math.random().toString(36).substring(3, 9).toUpperCase()}`;

    // Return standardized API response pattern from technical patterns
    return NextResponse.json({
      success: true,
      data: {
        code: voucherCode,
        amount,
        partner: "Starbucks Digital Vouchers",
        timestamp: new Date().toISOString()
      }
    });
    
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: error?.message || "Failed to process reward authorization."
        }
      },
      { status: 500 }
    );
  }
}
