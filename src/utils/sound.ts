// Warm, non-overstimulating Web Audio synthesizer & Web Speech API narrator
// Designed per Child-Computer Interaction (CCI) toddler guidelines:
// - Soft marimba / pentatonic chimes (zero harsh buzzers or loud alarms)
// - Non-overlapping voice prompts (cancels prior utterance cleanly)
// - Respects global sound & voice mute preferences

let audioCtx: AudioContext | null = null;
let soundEnabled = true;
let voiceEnabled = true;

function getCtx(): AudioContext | null {
  if (!soundEnabled) return null;
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setSoundEnabled(enabled: boolean) {
  soundEnabled = enabled;
}

export function setVoiceEnabled(enabled: boolean) {
  voiceEnabled = enabled;
  if (!enabled && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function getAudioPrefs() {
  return { soundEnabled, voiceEnabled };
}

// Warm wooden marimba tone
export function playTone(freq: number, duration = 0.28, type: OscillatorType = 'sine', volume = 0.16, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

// Pentatonic C-major scale (C5, D5, E5, G5, A5, C6, D6, E6) — always harmonious!
export const PENTATONIC_NOTES = [
  { name: 'C', freq: 523.25, color: '#D96B43', label: 'Do' },
  { name: 'D', freq: 587.33, color: '#E9A825', label: 'Re' },
  { name: 'E', freq: 659.25, color: '#78A85A', label: 'Mi' },
  { name: 'G', freq: 783.99, color: '#2F6F4E', label: 'Sol' },
  { name: 'A', freq: 880.0, color: '#3B82A6', label: 'La' },
  { name: 'C2', freq: 1046.5, color: '#6F5B9E', label: 'Do!' },
  { name: 'D2', freq: 1174.66, color: '#A8567F', label: 'Re!' },
];

export function playTapPop() {
  playTone(440, 0.1, 'triangle', 0.12);
  playTone(587.33, 0.12, 'sine', 0.1, 0.04);
}

export function playWoodDrum(pitch = 160) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(pitch * 1.4, now);
  osc.frequency.exponentialRampToValueAtTime(pitch * 0.65, now + 0.14);
  gain.gain.setValueAtTime(0.24, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.2);
}

// Gentle warm celebratory arpeggio (intrinsic joy, never loud or jarring)
export function playCelebration() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((f, idx) => {
    playTone(f, 0.34, 'triangle', 0.14, idx * 0.09);
  });
}

// Soft "try again" nudge (gentle wooden double-tap, never a harsh buzzer!)
export function playGentleNudge() {
  playTone(329.63, 0.16, 'sine', 0.1, 0);
  playTone(293.66, 0.2, 'sine', 0.09, 0.1);
}

// Friendly sound effects for toddler discovery
export function playNatureSound(kind: 'splash' | 'rain' | 'sparkle' | 'whoosh' | 'bird') {
  if (kind === 'splash') {
    playTone(300, 0.12, 'sine', 0.13, 0);
    playTone(520, 0.14, 'sine', 0.12, 0.06);
    playTone(760, 0.18, 'triangle', 0.1, 0.11);
  } else if (kind === 'rain') {
    [780, 920, 680, 840, 1020].forEach((f, i) => playTone(f, 0.1, 'sine', 0.07, i * 0.06));
  } else if (kind === 'sparkle') {
    [659.25, 880, 1046.5, 1318.5].forEach((f, i) => playTone(f, 0.24, 'sine', 0.1, i * 0.06));
  } else if (kind === 'whoosh') {
    playTone(240, 0.22, 'triangle', 0.1, 0);
    playTone(360, 0.22, 'sine', 0.09, 0.08);
  } else if (kind === 'bird') {
    playTone(1180, 0.1, 'sine', 0.1, 0);
    playTone(1480, 0.12, 'sine', 0.1, 0.11);
    playTone(1320, 0.16, 'sine', 0.09, 0.24);
  }
}

// Paced, toddler-friendly spoken guidance using Web Speech API
export function speak(text: string, rate = 0.92, pitch = 1.08) {
  if (!voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = rate;
    utter.pitch = pitch;
    utter.volume = 0.95;
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => /en-US|en_US/i.test(v.lang) && /natural|samantha|aria|jenny|google/i.test(v.name)) ||
      voices.find((v) => /^en/i.test(v.lang));
    if (preferred) utter.voice = preferred;
    window.speechSynthesis.speak(utter);
  } catch {
    // Gracefully ignore speech errors on unsupported browsers
  }
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
