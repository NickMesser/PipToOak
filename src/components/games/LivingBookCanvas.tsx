import React, { useState } from 'react';
import { Sparkles, Search, Hand, Volume2 } from 'lucide-react';
import {
  getBilingualLang,
  playCelebration,
  playGentleNudge,
  playNatureSound,
  playTapPop,
  speakBilingual,
  translateWord,
} from '../../utils/sound';

interface Props {
  variant: string;
  onComplete: () => void;
}

interface Hotspot {
  id: string;
  vocabKey: string;
  name: string;
  emoji: string;
  x: number; // % left
  y: number; // % top
  sound: 'splash' | 'rain' | 'sparkle' | 'whoosh' | 'bird';
  story: string;
}

const HOTSPOTS: Hotspot[] = [
  { id: 'cloud', vocabKey: 'rain', name: 'Puffy Cloud', emoji: '🌧️', x: 64, y: 18, sound: 'rain', story: 'Pitter patter! Soft clouds bring cool rain for the grass!' },
  { id: 'tree', vocabKey: 'tree', name: 'Oak Tree', emoji: '🌳', x: 18, y: 31, sound: 'whoosh', story: 'Whoosh! The big green oak tree sways gently in the breeze!' },
  { id: 'bird', vocabKey: 'owl', name: 'Robin Bird', emoji: '🐦', x: 37, y: 24, sound: 'bird', story: 'Tweet tweet! Little songbird flies high over the hills!' },
  { id: 'duck', vocabKey: 'duck', name: 'Yellow Duck', emoji: '🦆', x: 22, y: 78, sound: 'splash', story: 'Quack quack! Fluffy yellow duck paddles in the cool blue pond!' },
  { id: 'apple', vocabKey: 'apple', name: 'Red Apples', emoji: '🍎', x: 56, y: 77, sound: 'sparkle', story: 'Crunch crunch! A woven basket brimming with sweet red apples!' },
  { id: 'bear', vocabKey: 'bear', name: 'Friendly Bear', emoji: '🐻', x: 70, y: 63, sound: 'whoosh', story: 'Hello Brown Bear! Bear smiles warmly in the sunny meadow!' },
  { id: 'blocks', vocabKey: 'block', name: 'Wooden Blocks', emoji: '🧱', x: 86, y: 77, sound: 'sparkle', story: 'Clack clack! Smooth colorful wooden blocks stacked up tall!' },
  { id: 'flower', vocabKey: 'flower', name: 'Meadow Daisy', emoji: '🌼', x: 44, y: 90, sound: 'sparkle', story: 'A sunny white daisy blooming soft in the clover!' },
];

export const LivingBookCanvas: React.FC<Props> = ({ variant, onComplete }) => {
  const [mode, setMode] = useState<'explore' | 'find'>(variant === 'age2-late-pretend' ? 'find' : 'explore');
  const [discovered, setDiscovered] = useState<Record<string, boolean>>({});
  const [popId, setPopId] = useState<string | null>(null);
  const [targetIdx, setTargetIdx] = useState(0);
  const [banner, setBanner] = useState(
    variant === 'age2-late-pretend'
      ? `Find & tap the ${HOTSPOTS[0].name} in the meadow!`
      : 'Tap ANYTHING in the painted meadow — every single spot comes alive!'
  );

  const lang = getBilingualLang();
  const target = HOTSPOTS[targetIdx % HOTSPOTS.length];

  const handleSpotTap = (spot: Hotspot) => {
    setPopId(spot.id);
    setTimeout(() => setPopId((prev) => (prev === spot.id ? null : prev)), 950);

    const foreign = translateWord(spot.vocabKey, lang);
    const labelWithBilingual = foreign ? `${spot.name} (${foreign})` : spot.name;

    if (mode === 'explore') {
      playNatureSound(spot.sound);
      setBanner(`${spot.emoji} ${labelWithBilingual} — ${spot.story}`);
      speakBilingual(`${spot.name}! ${spot.story}`, spot.vocabKey);
      const next = { ...discovered, [spot.id]: true };
      setDiscovered(next);
      if (Object.keys(next).length >= 4) {
        onComplete();
      }
      return;
    }

    if (spot.id === target.id) {
      playCelebration();
      setBanner(`Yay! You spotted the ${labelWithBilingual}! ${spot.story}`);
      speakBilingual(`Yay! You found the ${spot.name}!`, spot.vocabKey);
      const nextDisc = { ...discovered, [spot.id]: true };
      setDiscovered(nextDisc);
      if (Object.keys(nextDisc).length >= 3) onComplete();
      setTimeout(() => {
        const nextI = (targetIdx + 1) % HOTSPOTS.length;
        setTargetIdx(nextI);
        setBanner(`Now where is the ${HOTSPOTS[nextI].name}? Tap it!`);
        speakBilingual(`Where is the ${HOTSPOTS[nextI].name}?`, HOTSPOTS[nextI].vocabKey);
      }, 1700);
    } else {
      playGentleNudge();
      setBanner(`Ooh, you tapped ${labelWithBilingual}! Can you find the ${target.name}?`);
      speakBilingual(`That is ${spot.name}! Look for ${target.name}!`, spot.vocabKey);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onPointerDown={() => {
              playTapPop();
              setMode('explore');
              setBanner('Tap ANYTHING in the painted meadow — every single spot comes alive!');
            }}
            className={`tactile-btn inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold ${
              mode === 'explore' ? 'bg-[#2F6F4E] text-white' : 'bg-[#F5EFE1] text-[#1F3528]'
            }`}
          >
            <Hand className="h-4 w-4" /> Free Explore ({Object.keys(discovered).length}/{HOTSPOTS.length})
          </button>
          <button
            type="button"
            onPointerDown={() => {
              playTapPop();
              setMode('find');
              const prompt = `Where is the ${target.name}? Tap it in the meadow!`;
              setBanner(prompt);
              speakBilingual(prompt, target.vocabKey);
            }}
            className={`tactile-btn inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold ${
              mode === 'find' ? 'bg-[#D96B43] text-white' : 'bg-[#F5EFE1] text-[#1F3528]'
            }`}
          >
            <Search className="h-4 w-4" /> “Where is…?” Game
          </button>
        </div>

        <button
          type="button"
          onPointerDown={() => speakBilingual(banner, mode === 'find' ? target.vocabKey : undefined)}
          className="tactile-btn inline-flex items-center gap-1.5 rounded-2xl bg-[#E9A825]/30 px-4 py-2.5 text-xs font-bold text-[#1F3528]"
        >
          <Volume2 className="h-4 w-4" /> Hear Prompt
        </button>
      </div>

      <div className="flex items-center justify-between gap-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] px-5 py-3.5">
        <p className="font-display text-lg font-bold text-[#1F3528] sm:text-xl">{banner}</p>
        {Object.keys(discovered).length >= 4 && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#EBF5EE] px-3 py-1 text-xs font-extrabold text-[#2F6F4E]">
            <Sparkles className="h-3.5 w-3.5" /> Storybook Explorer!
          </span>
        )}
      </div>

      {/* Full Interactive Painted Gouache Meadow — Zero Dead UI! */}
      <div
        onPointerDown={(e) => {
          // Even tapping open sky/grass gives a gentle musical sparkle so there is ZERO dead UI!
          if ((e.target as HTMLElement).tagName === 'IMG') {
            playNatureSound('sparkle');
          }
        }}
        className="relative aspect-[16/9] w-full overflow-hidden rounded-[32px] border-[3px] border-[#DFD1B5] shadow-md select-none"
      >
        <img
          src="/images/world-age2.jpg"
          alt="Interactive sunlit meadow storybook"
          draggable={false}
          className="h-full w-full object-cover"
        />

        {HOTSPOTS.map((spot) => {
          const active = popId === spot.id;
          const seen = discovered[spot.id];
          const foreign = translateWord(spot.vocabKey, lang);
          return (
            <button
              key={spot.id}
              type="button"
              onPointerDown={(e) => {
                e.stopPropagation();
                handleSpotTap(spot);
              }}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              aria-label={spot.name}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 px-3 py-1.5 shadow-md transition-transform ${
                active
                  ? 'z-20 scale-125 border-[#E9A825] bg-[#FFFDF8] ring-4 ring-[#E9A825]/60'
                  : seen
                    ? 'z-10 border-white/90 bg-[#FFFDF8]/90 hover:scale-110'
                    : 'z-10 border-white/85 bg-[#FFFDF8]/75 hover:scale-110'
              }`}
            >
              <span className="flex items-center gap-1 font-display text-xs font-bold text-[#1F3528] sm:text-sm">
                <span className="text-lg sm:text-xl">{spot.emoji}</span>
                <span className="hidden sm:inline">{spot.name}</span>
                {foreign && <span className="hidden rounded-full bg-[#EBF5EE] px-1.5 text-[10px] text-[#2F6F4E] md:inline">{foreign}</span>}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
