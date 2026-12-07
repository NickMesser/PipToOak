import React, { useState, useEffect } from 'react';
import { Volume2, Sparkles } from 'lucide-react';
import { getBilingualLang, playCelebration, playGentleNudge, playTapPop, speakBilingual, translateWord } from '../../utils/sound';

interface Props {
  onComplete: () => void;
}

interface BodyPart {
  id: string;
  label: string;
  cue: string;
  emoji: string;
}

const PARTS: BodyPart[] = [
  { id: 'ears', label: 'Ears', cue: 'Wiggle your ears! Can you hear a bird?', emoji: '👂' },
  { id: 'eyes', label: 'Eyes', cue: 'Blink your eyes! Peekaboo!', emoji: '👀' },
  { id: 'nose', label: 'Nose', cue: 'Boop your nose! Beep beep!', emoji: '👃' },
  { id: 'hands', label: 'Hands', cue: 'Clap your hands! Yay!', emoji: '🙌' },
  { id: 'belly', label: 'Belly', cue: 'Pat your cozy belly! Drum drum!', emoji: '🤗' },
  { id: 'toes', label: 'Toes', cue: 'Wiggle your toes way down low!', emoji: '🦶' },
];

export const BodyBounceGame: React.FC<Props> = ({ onComplete }) => {
  const [targetIdx, setTargetIdx] = useState(0);
  const [quizMode, setQuizMode] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState('Tap any body part on Pip — then touch YOURS!');

  const target = PARTS[targetIdx % PARTS.length];
  const lang = getBilingualLang();

  useEffect(() => {
    if (quizMode) {
      const q = `Can you find Pip's ${target.label}? Tap ${target.label}!`;
      setMessage(q);
      speakBilingual(q, target.id);
    }
  }, [quizMode, targetIdx]);

  const handleTap = (part: BodyPart) => {
    setActiveId(part.id);
    setTimeout(() => setActiveId(null), 650);
    const foreign = translateWord(part.id, lang);

    if (!quizMode) {
      playTapPop();
      setMessage(`${part.label}${foreign ? ` (${foreign})` : ''}! ${part.cue}`);
      speakBilingual(`${part.label}! ${part.cue}`, part.id);
      setScore((s) => {
        const next = s + 1;
        if (next === 4) {
          playCelebration();
          onComplete();
        }
        return next;
      });
      return;
    }

    if (part.id === target.id) {
      playCelebration();
      setMessage(`Yes! ${part.label}${foreign ? ` (${foreign})` : ''}! ${part.cue}`);
      speakBilingual(`Yes! ${part.label}! ${part.cue}`, part.id);
      setScore((s) => {
        const next = s + 1;
        if (next >= 3) onComplete();
        return next;
      });
      setTimeout(() => setTargetIdx((i) => (i + 1) % PARTS.length), 1400);
    } else {
      playGentleNudge();
      const nudge = `That's ${part.label}! Let's tap ${target.label}!`;
      setMessage(nudge);
      speakBilingual(nudge, target.id);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onPointerDown={() => {
              playTapPop();
              setQuizMode(false);
              setMessage('Tap any body part on Pip — then touch YOURS!');
            }}
            className={`tactile-btn rounded-2xl px-5 py-3 text-base font-bold ${
              !quizMode ? 'bg-[#2F6F4E] text-white' : 'bg-[#F5EFE1] text-[#1F3528]'
            }`}
          >
            Explore Together
          </button>
          <button
            type="button"
            onPointerDown={() => {
              playTapPop();
              setQuizMode(true);
              setTargetIdx(0);
            }}
            className={`tactile-btn rounded-2xl px-5 py-3 text-base font-bold ${
              quizMode ? 'bg-[#D96B43] text-white' : 'bg-[#F5EFE1] text-[#1F3528]'
            }`}
          >
            Find It Game!
          </button>
        </div>

        <button
          type="button"
          onPointerDown={() => speakBilingual(message, target.id)}
          className="tactile-btn flex items-center gap-2 rounded-2xl bg-[#E9A825]/25 px-4 py-3 text-sm font-bold text-[#1F3528]"
        >
          <Volume2 className="h-5 w-5" /> Say Again
        </button>
      </div>

      <div className="flex items-center justify-between rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] px-5 py-4">
        <p className="font-display text-xl font-semibold text-[#1F3528] sm:text-2xl">{message}</p>
        {score >= 3 && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#2F6F4E]/15 px-3 py-1 text-sm font-bold text-[#2F6F4E]">
            <Sparkles className="h-4 w-4" /> Great Moving!
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-5">
        {/* Friendly SVG Acorn Friend */}
        <div className="flex justify-center md:col-span-2">
          <div className="relative rounded-[32px] border-2 border-[#E4D9C0] bg-[#FDF9F0] p-4 shadow-inner">
            <img
              src="/images/pip-mascot.jpg"
              alt="Pip the friendly acorn friend"
              className={`h-56 w-56 rounded-3xl object-cover transition-transform ${
                activeId ? 'scale-105' : ''
              }`}
            />
            <div className="mt-2 text-center font-display text-lg font-bold text-[#2F6F4E]">
              Touch Pip, then touch YOU!
            </div>
          </div>
        </div>

        {/* Big Oversized Body Part Buttons */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:col-span-3">
          {PARTS.map((p) => {
            const lit = activeId === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onPointerDown={() => handleTap(p)}
                className={`tactile-btn flex flex-col items-center justify-center rounded-3xl border-[3px] p-5 transition ${
                  lit
                    ? 'scale-105 border-[#E9A825] bg-[#FEF6DF]'
                    : 'border-[#E4D9C0] bg-[#FFFDF8] hover:border-[#2F6F4E]'
                }`}
              >
                <span className="text-5xl">{p.emoji}</span>
                <span className="mt-2 font-display text-2xl font-bold text-[#1F3528]">{p.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
