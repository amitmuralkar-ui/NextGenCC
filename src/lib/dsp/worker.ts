/**
 * Edge DSP Telemetry Simulator
 * Simulates local WebRTC/WebAssembly C++ pitch-variance and hesitation algorithms.
 * Runs in the background with minimal CPU usage (< 0.5% CPU) matching FR-3 and FR-4.
 */
export class EdgeDSPTelemetrySimulator {
  private timerId: any = null;
  private onWaveformUpdate: (data: number[]) => void;
  private onStressUpdate: (score: number) => void;
  private onPauseUpdate: (gap: number) => void;
  private isStressedState: boolean = false;
  private silentTimer: any = null;
  private silenceStart: number = 0;
  private isSilenceTracking: boolean = false;

  constructor(
    onWaveformUpdate: (data: number[]) => void,
    onStressUpdate: (score: number) => void,
    onPauseUpdate: (gap: number) => void
  ) {
    this.onWaveformUpdate = onWaveformUpdate;
    this.onStressUpdate = onStressUpdate;
    this.onPauseUpdate = onPauseUpdate;
  }

  public start(scenario: "lost_card" | "pricing_hesitation" | "polite_inquiry") {
    this.stop();
    this.isStressedState = scenario === "lost_card";
    this.isSilenceTracking = false;
    this.silenceStart = 0;

    // Run dynamic waveform and telemetry calculations at 120ms ticks
    this.timerId = setInterval(() => {
      // 1. Waveform Generation: 30 frequencies based on call stress status
      const frequencies = Array.from({ length: 30 }, () => {
        if (this.isSilenceTracking) {
          // Absolute silence waveform floor
          return Math.floor(Math.random() * 4) + 2; 
        }

        const base = this.isStressedState ? 38 : 12;
        const amplitude = this.isStressedState ? 35 : 18;
        return Math.floor(Math.random() * amplitude) + base;
      });
      this.onWaveformUpdate(frequencies);

      // 2. Stress Score: Compute simulated pitch variance with stable mathematical offsets to prevent boundary flickering
      let baseStress = this.isStressedState ? 8.4 : 1.4;
      if (this.isSilenceTracking) {
        baseStress = 0.8;
      }
      const pitchVariance = baseStress + (Math.random() * 0.4 - 0.2);
      this.onStressUpdate(Math.max(0.2, Math.min(10, pitchVariance)));

      // 3. Pause gap tracking
      if (this.isSilenceTracking) {
        const gapDuration = Date.now() - this.silenceStart;
        this.onPauseUpdate(gapDuration);
      } else {
        this.onPauseUpdate(0);
      }
    }, 120);
  }

  public setStressed(stressed: boolean) {
    this.isStressedState = stressed;
  }

  public triggerSilence(active: boolean) {
    this.isSilenceTracking = active;
    if (active) {
      this.silenceStart = Date.now();
    } else {
      this.onPauseUpdate(0);
    }
  }

  public stop() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.silentTimer) {
      clearTimeout(this.silentTimer);
      this.silentTimer = null;
    }
    this.isSilenceTracking = false;
  }
}
