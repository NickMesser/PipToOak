import React, { useState } from 'react';
import { Volume2, Sparkles } from 'lucide-react';
import { playCelebration, playNatureSound, playTapPop, speak } from '../../utils/sound';

interface Props {
  onComplete: () => void;
}

const CHARACTERS = [
  { id: 'bear', label: 'Bear', image: '/images/animal-bear.jpg', color: '#E8B888' },
  { id: 'duck', label: 'Duck', image: '/images/animal-duck.jpg', color: '#F0CF73' },
  { id: 'frog', label: 'Frog', image: '/images/animal-frog.jpg', color: '#9CCFA6' },
  { id: 'owl', label: 'Owl', image: '/images/animal-owl.jpg', color: '#C6B4E0' },
];

const ACTIONS = [
  { id: 'jumps', label: 'Jumps!', emoji: '🦘', anim: 'animate-bounce', expansion: 'jumps way up high in the sky!' },
  { id: 'sleeps', label: 'Sleeps!', emoji: '😴', anim: 'animate-pulse', expansion: 'takes a cozy nap in the soft grass.' },
  { id: 'eats', label: 'Eats!', emoji: '🍎', anim: 'animate-soft-pop', expansion: 'munches a crunchy sweet red apple!' },
  { id: 'splashes', label: 'Splashes!', emoji: '💦', anim: 'animate-gentle-float', expansion: 'splashes joyfully in a warm puddle!' },
];

export const TwoWordStoryGame: React.FC<Props> = ({ onComplete }) => {
  const [selectedChar, setSelectedChar] = useState(CHARACTERS[0]);
  const [selectedAction, setSelectedAction] = useState(ACTIONS[0]);
  const [storiesMade, setStoriesMade] = useState(0);
  const [pulseKey, setPulseKey] = useState(0);

  const announceStory = (char: typeof CHARACTERS[0], act: typeof ACTIONS[0]) => {
    const shortPhrase = `${char.label} ${act.label}`;
    const expanded = `Look! The friendly ${char.label.toLowerCase()} ${act.expansion}`;
    playNatureSound('sparkle');
    speak(`${shortPhrase} ${expanded}`);
    setPulseKey((k) => k + 1);
    setStoriesMade((n) => {
      const next = n + 1;
      if (next === 3) {
        setTimeout(() => {
          playCelebration();
          onComplete();
        }, 650);
      }
      return next;
    });
  };

  return (
    <div className="space-y-5">
      {/* Live Animated Storybook Stage */}
      <div
        key={pulseKey}
        className="flex flex-col items-center justify-between gap-5 rounded-[30px] border-2 border-[#E4D9C0] bg-gradient-to-br from-[#FFFDF8] to-[#F4EFE0] p-6 sm:flex-row"
      >
        <div className="relative flex items-center gap-4">
          <div className={`h-32 w-32 overflow-hidden rounded-3xl border-4 border-white shadow-md sm:h-40 sm:w-40 ${selectedAction.anim}`}>
            <img src={selectedChar.image} alt={selectedChar.label} className="h-full w-full object-cover" />
          </div>
          <span className="text-5xl sm:text-6xl">{selectedAction.emoji}</span>
        </div>

        <div className="flex-1 text-center sm:text-left">
          <p className="font-display text-3xl font-bold text-[#2F6F4E] sm:text-4xl">
            “{selectedChar.label} {selectedAction.label}”
          </p>
          <p className="mt-2 text-base font-semibold text-[#455F4F]">
            Parent PEER Expansion: <span className="italic">“Yes! The friendly {selectedChar.label.toLowerCase()} {selectedAction.expansion}”</span>
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
            <button
              type="button"
              onPointerDown={() => announceStory(selectedChar, selectedAction)}
              className="tactile-btn inline-flex items-center gap-2 rounded-2xl bg-[#D96B43] px-5 py-3 text-base font-bold text-white"
            >
              <Volume2 className="h-5 w-5" /> Tell Our Story!
            </button>
            {storiesMade >= 3 && (
              <span className="inline-flex items-center gap-1.5 rounded-2xl bg-[#2F6F4E]/15 px-4 py-2 text-sm font-bold text-[#2F6F4E]">
                <Sparkles className="h-4 w-4" /> {storiesMade} Stories Created!
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Step 1: Pick Who */}
      <div>
        <h4 className="mb-2.5 font-display text-lg font-bold text-[#1F3528]">1. Tap WHO is in the story:</h4>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CHARACTERS.map((c) => (
            <button
              key={c.id}
              type="button"
              onPointerDown={() => {
                playTapPop();
                setSelectedChar(c);
                announceStory(c, selectedAction);
              }}
              className={`tactile-btn flex flex-col items-center rounded-3xl border-[3px] p-3 transition ${
                selectedChar.id === c.id
                  ? 'border-[#2F6F4E] bg-[#EBF5EE] scale-[1.03]'
                  : 'border-[#E4D9C0] bg-[#FFFDF8]'
              }`}
            >
              <img src={c.image} alt={c.label} className="h-20 w-20 rounded-2xl object-cover" />
              <span className="mt-2 font-display text-xl font-bold text-[#1F3528]">{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Step 2: Pick Action */}
      <div>
        <h4 className="mb-2.5 font-display text-lg font-bold text-[#1F3528]">2. Tap WHAT they do:</h4>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ACTIONS.map((a) => (
            <button
              key={a.id}
              type="button"
              onPointerDown={() => {
                playTapPop();
                setSelectedAction(a);
                announceStory(selectedChar, a);
              }}
              className={`tactile-btn flex flex-col items-center rounded-3xl border-[3px] px-4 py-4 transition ${
                selectedAction.id === a.id
                  ? 'border-[#D96B43] bg-[#FDF1EB] scale-[1.03]'
                  : 'border-[#E4D9C0] bg-[#FFFDF8]'
              }`}
            >
              <span className="text-4xl">{a.emoji}</span>
              <span className="mt-1.5 font-display text-xl font-bold text-[#1F3528]">{a.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
