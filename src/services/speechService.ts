import { useCallback, useEffect, useState } from 'react';
import type { AppLanguage } from '../types';

type Listener = (speaking: boolean) => void;

const NATURAL_KEYWORDS = ['natural', 'online', 'neural', 'google', 'wavenet'];
const NESTORAS_KEYWORDS = ['nestoras', 'νεστορας', 'νέστορας'];
const MALE_KEYWORDS = ['nestoras', 'νεστορας', 'νέστορας', 'stefanos', 'στεφανος', 'στέφανος', 'nikos', 'male'];
const FEMALE_KEYWORDS = ['athina', 'αθηνα', 'αθηνά', 'melina', 'μελινα', 'μελίνα', 'eleni', 'maria', 'sofia', 'female'];

/**
 * Επιλέγει την καλύτερη ανδρική ελληνική φωνή (ίδια με τον Σωκράτη: Nestoras Neural κατά προτεραιότητα).
 */
export function pickBestGreekMaleVoice<T extends { lang: string; name: string }>(
  voices: readonly T[]
): T | undefined {
  const greekVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('el'));
  if (greekVoices.length === 0) return undefined;

  let best = greekVoices[0];
  let bestScore = -Infinity;

  for (const voice of greekVoices) {
    const name = voice.name.toLowerCase();
    let score = 0;
    if (NESTORAS_KEYWORDS.some((kw) => name.includes(kw))) score += 200;
    if (NATURAL_KEYWORDS.some((kw) => name.includes(kw))) score += 100;
    if (MALE_KEYWORDS.some((kw) => name.includes(kw))) score += 60;
    if (FEMALE_KEYWORDS.some((kw) => name.includes(kw))) score -= 80;

    if (score > bestScore) {
      bestScore = score;
      best = voice;
    }
  }

  return best;
}

export function pickBestEnglishVoice<T extends { lang: string; name: string }>(
  voices: readonly T[]
): T | undefined {
  const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  if (enVoices.length === 0) return undefined;

  let best = enVoices[0];
  let bestScore = -Infinity;

  for (const voice of enVoices) {
    const name = voice.name.toLowerCase();
    const lang = voice.lang.toLowerCase();
    let score = 0;
    if (lang.startsWith('en-gb')) score += 40;
    if (NATURAL_KEYWORDS.some((kw) => name.includes(kw))) score += 100;
    if (name.includes('ryan') || name.includes('andrew') || name.includes('daniel')) score += 80;

    if (score > bestScore) {
      bestScore = score;
      best = voice;
    }
  }

  return best;
}

const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

function getTtsEndpoint(): string {
  if (typeof window === 'undefined') return '/api/tts';
  const proto = window.location?.protocol || '';
  if (proto === 'capacitor:' || proto === 'file:') {
    return 'https://socioskool.vercel.app/api/tts';
  }
  return '/api/tts';
}

class SpeechService {
  private enabled = true;
  private language: AppLanguage = 'el';
  private speaking = false;
  private listeners = new Set<Listener>();
  private cachedVoice: SpeechSynthesisVoice | null = null;
  private audioCache = new Map<string, string>();
  private sharedAudio: HTMLAudioElement | null = null;
  private abortController: AbortController | null = null;
  private playSeq = 0;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const refresh = () => {
        const voices = window.speechSynthesis.getVoices();
        const picked =
          this.language === 'en' ? pickBestEnglishVoice(voices) : pickBestGreekMaleVoice(voices);
        if (picked) this.cachedVoice = picked;
      };
      refresh();
      window.speechSynthesis.addEventListener?.('voiceschanged', refresh);
    }
  }

  public setLanguage(lang: AppLanguage): void {
    const next: AppLanguage = lang === 'en' ? 'en' : 'el';
    if (this.language === next) return;
    this.language = next;
    this.cachedVoice = null;
    this.stop();
  }

  public getLanguage(): AppLanguage {
    return this.language;
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.stop();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public isSpeaking(): boolean {
    return this.speaking;
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(state: boolean): void {
    this.speaking = state;
    this.listeners.forEach((fn) => fn(state));
  }

  private cleanText(raw: string): string {
    return raw
      .replace(/[*_`#>]/g, ' ')
      .replace(/\[(.*?)\]\(.*?\)/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private speakWithBrowserFallback(cleaned: string, rate: number): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.notify(false);
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.lang = this.language === 'en' ? 'en-GB' : 'el-GR';
    utterance.rate = this.language === 'en' ? Math.max(rate, 0.92) : rate;
    utterance.pitch = this.language === 'en' ? 0.95 : 0.86;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice =
      this.cachedVoice ??
      (this.language === 'en' ? pickBestEnglishVoice(voices) : pickBestGreekMaleVoice(voices));
    if (preferredVoice) {
      this.cachedVoice = preferredVoice;
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => this.notify(true);
    utterance.onend = () => this.notify(false);
    utterance.onerror = () => this.notify(false);

    window.speechSynthesis.speak(utterance);
  }

  private getAudioElement(): HTMLAudioElement {
    if (!this.sharedAudio) {
      this.sharedAudio = new Audio();
      this.sharedAudio.preload = 'auto';
    }
    return this.sharedAudio;
  }

  private unlockAudioGesture(): void {
    try {
      const audio = this.getAudioElement();
      audio.onplay = null;
      audio.onended = null;
      audio.onerror = null;
      audio.src = SILENT_WAV_DATA_URI;
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
    } catch {
      // ignore
    }
  }

  private playAudioUrl(url: string, seq: number): Promise<boolean> {
    return new Promise((resolve) => {
      if (seq !== this.playSeq) {
        resolve(false);
        return;
      }
      const audio = this.getAudioElement();
      audio.onplay = () => {
        if (seq === this.playSeq) this.notify(true);
      };
      audio.onended = () => {
        if (seq === this.playSeq) {
          this.notify(false);
        }
        resolve(true);
      };
      audio.onerror = () => {
        resolve(false);
      };
      audio.src = url;
      audio.currentTime = 0;
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          resolve(false);
        });
      }
    });
  }

  public speak(text: string, rate = 0.84): void {
    if (!this.enabled) return;
    if (typeof window === 'undefined') return;

    const cleaned = this.cleanText(text);
    if (!cleaned) return;

    this.stop();
    const seq = ++this.playSeq;

    // Ξεκλείδωμα του audio element σύγχρονα μέσα στο κλικ του χρήστη (ώστε να μην μπλοκάρεται από autoplay policy)
    this.unlockAudioGesture();

    const cacheKey = `${this.language}::${cleaned}`;
    const cachedUrl = this.audioCache.get(cacheKey);
    if (cachedUrl) {
      this.notify(true);
      void this.playAudioUrl(cachedUrl, seq).then((ok) => {
        if (!ok && seq === this.playSeq) {
          this.speakWithBrowserFallback(cleaned, rate);
        }
      });
      return;
    }

    // 2. Προσπάθεια λήψης neural φωνής από /api/tts (el: NestorasNeural, en: RyanNeural)
    const canFetch = typeof fetch === 'function' && (typeof navigator === 'undefined' || navigator.onLine !== false);
    if (canFetch) {
      const controller = new AbortController();
      this.abortController = controller;
      const timer = window.setTimeout(() => controller.abort(), 12000);
      this.notify(true);

      fetch(getTtsEndpoint(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: cleaned, lang: this.language }),
        signal: controller.signal,
      })
        .then(async (resp) => {
          window.clearTimeout(timer);
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          const contentType = resp.headers.get('content-type') || '';
          if (!contentType.includes('audio')) throw new Error('Non-audio response');
          const blob = await resp.blob();
          if (blob.size < 256) throw new Error('Empty audio');
          const url = URL.createObjectURL(blob);
          this.audioCache.set(cacheKey, url);
          const played = await this.playAudioUrl(url, seq);
          if (!played && seq === this.playSeq) {
            this.speakWithBrowserFallback(cleaned, rate);
          }
        })
        .catch(() => {
          window.clearTimeout(timer);
          if (seq === this.playSeq) {
            // 3. Απρόσκοπτο offline fallback με ανδρική ελληνική φωνή Nestoras/Stefanos
            this.speakWithBrowserFallback(cleaned, rate);
          }
        });
      return;
    }

    // 3. Εκτός σύνδεσης (Offline / APK): Ανδρική ελληνική φωνή Nestoras/Stefanos
    this.speakWithBrowserFallback(cleaned, rate);
  }

  public stop(): void {
    this.playSeq++;
    if (this.abortController) {
      try {
        this.abortController.abort();
      } catch {
        // ignore
      }
      this.abortController = null;
    }
    if (this.sharedAudio) {
      try {
        this.sharedAudio.onplay = null;
        this.sharedAudio.onended = null;
        this.sharedAudio.onerror = null;
        this.sharedAudio.pause();
        this.sharedAudio.currentTime = 0;
      } catch {
        // ignore
      }
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.notify(false);
  }
}

export const speechService = new SpeechService();

export function useSpeech() {
  const [speaking, setSpeaking] = useState(speechService.isSpeaking());

  useEffect(() => {
    return speechService.subscribe(setSpeaking);
  }, []);

  const speak = useCallback((text: string, rate?: number) => {
    speechService.speak(text, rate);
  }, []);

  const stop = useCallback(() => {
    speechService.stop();
  }, []);

  return { speaking, speak, stop };
}
