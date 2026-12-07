import { BilingualLang } from '../types';

// Warm, non-overstimulating Web Audio synthesizer & Bilingual Web Speech API narrator
// Designed per Child-Computer Interaction (CCI) toddler & neurodivergent guidelines:
// - Soft marimba / pentatonic chimes (zero harsh buzzers or loud alarms)
// - Non-overlapping voice prompts with configurable auditory processing wait time
// - Optional Bilingual Immersion (Spanish, French, Mandarin) leveraging ages 1-6 phonetic plasticity

let audioCtx: AudioContext | null = null;
let soundEnabled = true;
let voiceEnabled = true;
let bilingualLang: BilingualLang = 'none';
let waitSeconds = 3;

export const BILINGUAL_META: Record<BilingualLang, { label: string; bcp47: string; flag: string }> = {
  none: { label: 'English Only', bcp47: 'en-US', flag: '🇺🇸' },
  es: { label: 'English + Español', bcp47: 'es-ES', flag: '🇪🇸' },
  fr: { label: 'English + Français', bcp47: 'fr-FR', flag: '🇫🇷' },
  zh: { label: 'English + 中文', bcp47: 'zh-CN', flag: '🇨🇳' },
};

// Core bilingual vocabulary dictionary for toddler & early childhood immersion
export const VOCAB_TRANSLATIONS: Record<string, Record<Exclude<BilingualLang, 'none'>, string>> = {
  bear: { es: 'Oso', fr: 'Ours', zh: '小熊 (Xiǎo xióng)' },
  duck: { es: 'Pato', fr: 'Canard', zh: '小鸭 (Xiǎo yā)' },
  frog: { es: 'Rana', fr: 'Grenouille', zh: '青蛙 (Qīng wā)' },
  owl: { es: 'Búho', fr: 'Hibou', zh: '猫头鹰 (Māo tóu yīng)' },
  apple: { es: 'Manzana', fr: 'Pomme', zh: '苹果 (Píng guǒ)' },
  carrot: { es: 'Zanahoria', fr: 'Carotte', zh: '胡萝卜 (Hú luó bo)' },
  sun: { es: 'Sol', fr: 'Soleil', zh: '太阳 (Tài yáng)' },
  rain: { es: 'Lluvia', fr: 'Pluie', zh: '雨 (Yǔ)' },
  flower: { es: 'Flor', fr: 'Fleur', zh: '花 (Huā)' },
  circle: { es: 'Círculo', fr: 'Cercle', zh: '圆形 (Yuán xíng)' },
  square: { es: 'Cuadrado', fr: 'Carré', zh: '正方形 (Zhèng fāng xíng)' },
  triangle: { es: 'Triángulo', fr: 'Triangle', zh: '三角形 (Sān jiǎo xíng)' },
  happy: { es: 'Feliz', fr: 'Content', zh: '开心 (Kāi xīn)' },
  sad: { es: 'Triste', fr: 'Triste', zh: '难过 (Nán guò)' },
  sleepy: { es: 'Con sueño', fr: 'Endormi', zh: '困了 (Kùn le)' },
  ears: { es: 'Orejas', fr: 'Oreilles', zh: '耳朵 (Ěr duo)' },
  eyes: { es: 'Ojos', fr: 'Yeux', zh: '眼睛 (Yǎn jing)' },
  nose: { es: 'Nariz', fr: 'Nez', zh: '鼻子 (Bí zi)' },
  hands: { es: 'Manos', fr: 'Mains', zh: '手 (Shǒu)' },
  belly: { es: 'Barriga', fr: 'Ventre', zh: '肚子 (Dù zi)' },
  toes: { es: 'Dedos del pie', fr: 'Orteils', zh: '脚趾 (Jiǎo zhǐ)' },
  one: { es: 'Uno', fr: 'Un', zh: '一 (Yī)' },
  two: { es: 'Dos', fr: 'Deux', zh: '二 (Èr)' },
  three: { es: 'Tres', fr: 'Trois', zh: '三 (Sān)' },
  four: { es: 'Cuatro', fr: 'Quatre', zh: '四 (Sì)' },
  water: { es: 'Agua', fr: 'Eau', zh: '水 (Shuǐ)' },
  tree: { es: 'Árbol', fr: 'Arbre', zh: '树 (Shù)' },
  block: { es: 'Bloque', fr: 'Bloc', zh: '积木 (Jī mù)' },
};

export function translateWord(key: string, lang: BilingualLang = bilingualLang): string | null {
  if (lang === 'none') return null;
  const entry = VOCAB_TRANSLATIONS[key.toLowerCase()];
  return entry ? entry[lang] : null;
}

export function setBilingualLang(lang: BilingualLang) {
  bilingualLang = lang;
}

export function getBilingualLang(): BilingualLang {
  return bilingualLang;
}

export function setWaitSeconds(sec: number) {
  waitSeconds = Math.max(2, Math.min(7, sec));
}

export function getWaitSeconds(): number {
  return waitSeconds;
}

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
  return { soundEnabled, voiceEnabled, bilingualLang, waitSeconds };
}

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

export function playCelebration() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((f, idx) => {
    playTone(f, 0.34, 'triangle', 0.14, idx * 0.09);
  });
}

export function playGentleNudge() {
  playTone(329.63, 0.16, 'sine', 0.1, 0);
  playTone(293.66, 0.2, 'sine', 0.09, 0.1);
}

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

function makeUtterance(text: string, langCode: string, rate = 0.92, pitch = 1.06): SpeechSynthesisUtterance {
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = langCode;
  utter.rate = rate;
  utter.pitch = pitch;
  utter.volume = 0.95;
  const voices = window.speechSynthesis.getVoices();
  const prefix = langCode.split('-')[0].toLowerCase();
  const preferred =
    voices.find((v) => v.lang.toLowerCase().startsWith(prefix) && /natural|samantha|aria|jenny|google|paulina|amelie|xiaoxiao/i.test(v.name)) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
  if (preferred) utter.voice = preferred;
  return utter;
}

export function speak(text: string, rate = 0.92, pitch = 1.06) {
  if (!voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(makeUtterance(text, 'en-US', rate, pitch));
  } catch {
    // ignore speech errors
  }
}

// Speaks English text AND if Bilingual Immersion is active, speaks the translated word cleanly afterward!
export function speakBilingual(englishText: string, vocabKey?: string) {
  if (!voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(makeUtterance(englishText, 'en-US', 0.92, 1.06));
    if (bilingualLang !== 'none' && vocabKey) {
      const translated = translateWord(vocabKey, bilingualLang);
      if (translated) {
        // Strip pinyin parentheses for clean Mandarin TTS pronunciation
        const spokenForeign = translated.replace(/\s*\([^)]*\)/g, '');
        window.speechSynthesis.speak(
          makeUtterance(spokenForeign, BILINGUAL_META[bilingualLang].bcp47, 0.88, 1.04)
        );
      }
    }
  } catch {
    // ignore
  }
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
