class SoundService {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.08, delay = 0): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = ctx.currentTime + delay;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  public playTick(): void {
    this.playTone(700, 0.04, 'triangle', 0.04);
  }

  public playPop(): void {
    this.playTone(520, 0.07, 'sine', 0.06);
  }

  public playChime(): void {
    this.playTone(587.33, 0.14, 'sine', 0.07, 0);
    this.playTone(880, 0.2, 'sine', 0.07, 0.08);
  }

  public playCorrect(): void {
    this.playTone(523.25, 0.12, 'triangle', 0.08, 0);
    this.playTone(659.25, 0.16, 'triangle', 0.08, 0.09);
  }

  public playWrong(): void {
    this.playTone(220, 0.16, 'sawtooth', 0.05, 0);
    this.playTone(175, 0.22, 'sawtooth', 0.05, 0.1);
  }

  public playSuccess(): void {
    this.playTone(523.25, 0.12, 'sine', 0.08, 0);
    this.playTone(659.25, 0.12, 'sine', 0.08, 0.1);
    this.playTone(783.99, 0.22, 'sine', 0.09, 0.2);
  }

  public playLevelUp(): void {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      this.playTone(freq, 0.18, 'triangle', 0.09, idx * 0.09);
    });
  }
}

export const soundService = new SoundService();
