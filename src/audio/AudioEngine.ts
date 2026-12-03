import { midiToFreq } from './musicTheory';
import type { SoundMode, ToneEngine } from '../types/song';

interface ActiveVoice {
  gain: GainNode;
  nodes: AudioScheduledSourceNode[];
}

export class PersistentAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private reverbWet: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private activeVoices: ActiveVoice[] = [];
  private micStream: MediaStream | null = null;
  private micAnalyser: AnalyserNode | null = null;
  private micBuffer: Float32Array<ArrayBuffer> | null = null;
  private pitchHistory: number[] = [];

  ensureContext(): AudioContext | null {
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();

        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.value = -16;
        this.compressor.knee.value = 18;
        this.compressor.ratio.value = 4;
        this.compressor.attack.value = 0.004;
        this.compressor.release.value = 0.18;

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.85;

        this.reverbNode = this.ctx.createConvolver();
        this.reverbNode.buffer = this._buildHallImpulse(2.1, 2.6);
        this.reverbWet = this.ctx.createGain();
        this.reverbWet.gain.value = 0.22;

        this.compressor.connect(this.masterGain);
        this.compressor.connect(this.reverbNode);
        this.reverbNode.connect(this.reverbWet);
        this.reverbWet.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);

        const sr = this.ctx.sampleRate;
        this.noiseBuffer = this.ctx.createBuffer(1, Math.floor(sr * 0.06), sr);
        const data = this.noiseBuffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sr * 0.012));
        }
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      const sBuf = this.ctx.createBuffer(1, 1, 22050);
      const sSrc = this.ctx.createBufferSource();
      sSrc.buffer = sBuf;
      sSrc.connect(this.ctx.destination);
      sSrc.start(0);

      if (this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setValueAtTime(0.85, this.ctx.currentTime);
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private _buildHallImpulse(duration: number, decay: number): AudioBuffer {
    const ctx = this.ctx!;
    const sr = ctx.sampleRate;
    const len = Math.floor(sr * duration);
    const impulse = ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const channelData = impulse.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, decay);
        channelData[i] = (Math.random() * 2 - 1) * env * 0.5;
      }
    }
    return impulse;
  }

  private _stealVoiceIfNeeded(): void {
    while (this.activeVoices.length >= 8 && this.ctx) {
      const oldest = this.activeVoices.shift();
      if (!oldest) continue;
      try {
        const now = this.ctx.currentTime;
        oldest.gain.gain.cancelScheduledValues(now);
        oldest.gain.gain.setTargetAtTime(0.0001, now, 0.02);
        oldest.nodes.forEach((n) => {
          try {
            n.stop(now + 0.08);
          } catch {
            // ignore already stopped
          }
        });
      } catch {
        // ignore
      }
    }
  }

  playNote(midi: number, duration = 1.6, engine: ToneEngine = 'piano'): void {
    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.compressor) return;
      this._stealVoiceIfNeeded();
      const now = ctx.currentTime;
      const freq = midiToFreq(midi);

      if (engine === 'harp') {
        this._playConcertHarp(ctx, now, freq, duration);
      } else {
        this._playSteinwayPiano(ctx, now, freq, duration);
      }
    } catch {
      // ignore
    }
  }

  private _playSteinwayPiano(ctx: AudioContext, now: number, freq: number, duration: number): void {
    const tail = Math.max(duration, 2.5);
    const voiceGain = ctx.createGain();
    voiceGain.gain.setValueAtTime(0.0001, now);
    voiceGain.gain.linearRampToValueAtTime(0.32, now + 0.008);
    voiceGain.gain.exponentialRampToValueAtTime(0.14, now + 0.35);
    voiceGain.gain.exponentialRampToValueAtTime(0.0008, now + tail);

    const warmthEQ = ctx.createBiquadFilter();
    warmthEQ.type = 'peaking';
    warmthEQ.frequency.value = 220;
    warmthEQ.Q.value = 1.1;
    warmthEQ.gain.value = 3.5;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.min(7200, freq * 9.5), now);
    lp.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 2.1), now + 1.4);

    warmthEQ.connect(lp);
    lp.connect(voiceGain);
    voiceGain.connect(this.compressor!);

    const nodes: AudioScheduledSourceNode[] = [];
    [-3.2, 0, 3.8].forEach((cents, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime(cents, now);
      const g = ctx.createGain();
      g.gain.value = idx === 1 ? 0.45 : 0.28;
      osc.connect(g);
      g.connect(warmthEQ);
      osc.start(now);
      osc.stop(now + tail + 0.05);
      nodes.push(osc);
    });

    const regScale = Math.max(0.25, 1 - (freq - 160) / 1100);
    [2, 3, 4, 5].forEach((mult, idx) => {
      const hOsc = ctx.createOscillator();
      hOsc.type = 'sine';
      hOsc.frequency.setValueAtTime(freq * mult, now);
      const hGain = ctx.createGain();
      const amp = (0.16 / (idx + 1.4)) * regScale;
      hGain.gain.setValueAtTime(amp, now);
      hGain.gain.exponentialRampToValueAtTime(0.0001, now + tail * (0.65 / (idx + 1)));
      hOsc.connect(hGain);
      hGain.connect(warmthEQ);
      hOsc.start(now);
      hOsc.stop(now + tail + 0.05);
      nodes.push(hOsc);
    });

    if (this.noiseBuffer) {
      const nSrc = ctx.createBufferSource();
      nSrc.buffer = this.noiseBuffer;
      const nFilter = ctx.createBiquadFilter();
      nFilter.type = 'bandpass';
      nFilter.frequency.value = Math.min(3400, freq * 3.2);
      nFilter.Q.value = 1.8;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.18, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
      nSrc.connect(nFilter);
      nFilter.connect(nGain);
      nGain.connect(warmthEQ);
      nSrc.start(now);
      nodes.push(nSrc);
    }

    this.activeVoices.push({ gain: voiceGain, nodes });
  }

  private _playConcertHarp(ctx: AudioContext, now: number, freq: number, duration: number): void {
    const tail = Math.max(duration, 2.3);
    const voiceGain = ctx.createGain();
    voiceGain.gain.setValueAtTime(0.0001, now);
    voiceGain.gain.linearRampToValueAtTime(0.36, now + 0.005);
    voiceGain.gain.exponentialRampToValueAtTime(0.11, now + 0.28);
    voiceGain.gain.exponentialRampToValueAtTime(0.0008, now + tail);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.min(7600, freq * 11), now);
    lp.frequency.exponentialRampToValueAtTime(Math.max(360, freq * 1.6), now + 0.85);

    lp.connect(voiceGain);
    voiceGain.connect(this.compressor!);

    const nodes: AudioScheduledSourceNode[] = [];
    [1, 2, 3, 4].forEach((mult) => {
      const osc = ctx.createOscillator();
      osc.type = mult === 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq * mult, now);
      const g = ctx.createGain();
      const amp = mult === 1 ? 0.62 : 0.22 / Math.pow(mult, 1.35);
      g.gain.setValueAtTime(amp, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + tail / mult);
      osc.connect(g);
      g.connect(lp);
      osc.start(now);
      osc.stop(now + tail + 0.05);
      nodes.push(osc);
    });

    if (this.noiseBuffer) {
      const nSrc = ctx.createBufferSource();
      nSrc.buffer = this.noiseBuffer;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1400;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.15, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.015);
      nSrc.connect(hp);
      hp.connect(nGain);
      nGain.connect(lp);
      nSrc.start(now);
      nodes.push(nSrc);
    }

    this.activeVoices.push({ gain: voiceGain, nodes });
  }

  async startMic(): Promise<{ ok: boolean; reason?: 'unsupported' | 'denied' | 'already_active' }> {
    const ctx = this.ensureContext();
    if (!ctx) return { ok: false, reason: 'unsupported' };
    if (this.micStream && this.micAnalyser) {
      return { ok: true, reason: 'already_active' };
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      return { ok: false, reason: 'unsupported' };
    }

    try {
      const micPromise = navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: false },
      });
      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('MIC_TIMEOUT')), 3500)
      );

      this.micStream = await Promise.race([micPromise, timeoutPromise]);
      const source = ctx.createMediaStreamSource(this.micStream);
      this.micAnalyser = ctx.createAnalyser();
      this.micAnalyser.fftSize = 2048;
      this.micBuffer = new Float32Array(new ArrayBuffer(this.micAnalyser.fftSize * 4));
      source.connect(this.micAnalyser);
      return { ok: true };
    } catch {
      return { ok: false, reason: 'denied' };
    }
  }

  stopMic(): void {
    try {
      if (this.micStream) {
        this.micStream.getTracks().forEach((t) => t.stop());
        this.micStream = null;
      }
      this.micAnalyser = null;
    } catch {
      // ignore
    }
  }

  detectPitchYIN(noiseGate: number, soundMode: SoundMode): number | null {
    try {
      if (!this.micAnalyser || !this.micBuffer || !this.ctx) return null;
      this.micAnalyser.getFloatTimeDomainData(this.micBuffer);

      const buf = this.micBuffer;
      const size = buf.length;
      let rms = 0;
      for (let i = 0; i < size; i++) rms += buf[i] * buf[i];
      rms = Math.sqrt(rms / size);

      const thresholdRms = noiseGate * 0.0012;
      if (rms < thresholdRms) return null;

      const halfSize = Math.floor(size / 2);
      const yinBuf = new Float32Array(halfSize);

      for (let tau = 0; tau < halfSize; tau++) {
        let sum = 0;
        for (let i = 0; i < halfSize; i++) {
          const delta = buf[i] - buf[i + tau];
          sum += delta * delta;
        }
        yinBuf[tau] = sum;
      }

      yinBuf[0] = 1;
      let runningSum = 0;
      for (let tau = 1; tau < halfSize; tau++) {
        runningSum += yinBuf[tau];
        yinBuf[tau] *= tau / runningSum;
      }

      const yinThreshold = soundMode === 'harp' ? 0.16 : 0.14;
      let tauEstimate = -1;
      for (let tau = 2; tau < halfSize; tau++) {
        if (yinBuf[tau] < yinThreshold) {
          while (tau + 1 < halfSize && yinBuf[tau + 1] < yinBuf[tau]) tau++;
          tauEstimate = tau;
          break;
        }
      }

      if (tauEstimate === -1) return null;

      let betterTau = tauEstimate;
      if (tauEstimate > 0 && tauEstimate < halfSize - 1) {
        const s0 = yinBuf[tauEstimate - 1];
        const s1 = yinBuf[tauEstimate];
        const s2 = yinBuf[tauEstimate + 1];
        const denom = 2 * (2 * s1 - s2 - s0);
        if (denom !== 0) betterTau = tauEstimate + (s2 - s0) / denom;
      }

      const freq = this.ctx.sampleRate / betterTau;
      if (freq < 130 || freq > 1200) return null;

      this.pitchHistory.push(freq);
      if (this.pitchHistory.length > 4) this.pitchHistory.shift();
      const sorted = [...this.pitchHistory].sort((a, b) => a - b);
      return sorted[Math.floor(sorted.length / 2)];
    } catch {
      return null;
    }
  }
}

export const audioEngine = new PersistentAudioEngine();
