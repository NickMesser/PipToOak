import React, { useState, useEffect } from 'react';
import { Volume2, Sparkles, Search, Hand } from 'lucide-react';
import { getBilingualLang, playCelebration, playGentleNudge, playNatureSound, playTapPop, speakBilingual, translateWord } from '../../utils/sound';

interface Props {
  onComplete: () => void;
}

interface FriendCard {
  id: string;
  name: string;
  image: string;
  soundWord: string;
  phrase: string;
  natureSound: 'splash' | 'bird' | 'sparkle' | 'whoosh';
  colorBg: string;
  colorBorder: string;
}

const FRIENDS: FriendCard[] = [
  {
    id: 'bear',
    name: 'Bear',
    image: '/images/animal-bear.jpg',
    soundWord: 'Grrr, hello!',
    phrase: 'Brown Bear holds a crunchy red apple! Yum yum!',
    natureSound: 'whoosh',
    colorBg: '#FDF3E7',
    colorBorder: '#E9B98A',
  },
  {
    id: 'duck',
    name: 'Duck',
    image: '/images/animal-duck.jpg',
    soundWord: 'Quack, quack!',
    phrase: 'Yellow Duck splashes in the blue puddle! Splash!',
    natureSound: 'splash',
    colorBg: '#FEF8E3',
    colorBorder: '#EDD07A',
  },
  {
    id: 'frog',
    name: 'Frog',
    image: '/images/animal-frog.jpg',
    soundWord: 'Ribbit, hop!',
    phrase: 'Green Frog jumps high on the lily pad! Boing!',
    natureSound: 'sparkle',
    colorBg: '#EDF7EE',
    colorBorder: '#A9D4B0',
  },
  {
    id: 'owl',
    name: 'Owl',
    image: '/images/animal-owl.jpg',
    soundWord: 'Hoo, hoo!',
    phrase: 'Cozy Owl sits on the oak branch! Hoo hoo!',
    natureSound: 'bird',
    colorBg: '#F4EFF9',
    colorBorder: '#CBBCE2',
  },
];

export const ToddlerMeadowGame: React.FC<Props> = ({ onComplete }) => {
  const [mode, setMode] = useState<'explore' | 'find'>('explore');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [explored, setExplored] = useState<Record<string, boolean>>({});
  const [targetIdx, setTargetIdx] = useState(0);
  const [foundCount, setFoundCount] = useState(0);
  const [bannerText, setBannerText] = useState('Tap any meadow friend to say hello!');
  const [celebrating, setCelebrating] = useState(false);

  const currentTarget = FRIENDS[targetIdx % FRIENDS.length];
  const lang = getBilingualLang();

  useEffect(() => {
    if (mode === 'find') {
      const prompt = `Where is the ${currentTarget.name}? Tap the ${currentTarget.name}!`;
      setBannerText(prompt);
      speakBilingual(prompt, currentTarget.id);
    } else {
      setBannerText('Tap any meadow friend to say hello!');
    }
  }, [mode, targetIdx]);

  const handleTap = (friend: FriendCard) => {
    setActiveId(friend.id);
    setTimeout(() => setActiveId((prev) => (prev === friend.id ? null : prev)), 650);
    const foreign = translateWord(friend.id, lang);

    if (mode === 'explore') {
      playNatureSound(friend.natureSound);
      setBannerText(`${friend.name}${foreign ? ` (${foreign})` : ''} says: "${friend.soundWord}" — ${friend.phrase}`);
      speakBilingual(`${friend.name}! ${friend.soundWord} ${friend.phrase}`, friend.id);
      const nextExplored = { ...explored, [friend.id]: true };
      setExplored(nextExplored);
      if (Object.keys(nextExplored).length === FRIENDS.length && !celebrating) {
        setCelebrating(true);
        setTimeout(() => {
          playCelebration();
          onComplete();
        }, 700);
      }
      return;
    }

    // Find & Point mode (CDC 24m milestone: "Points to things when asked")
    if (friend.id === currentTarget.id) {
      playCelebration();
      setBannerText(`Yay! You found ${friend.name}${foreign ? ` (${foreign})` : ''}! ${friend.soundWord}`);
      speakBilingual(`Yay! You found ${friend.name}! ${friend.soundWord}`, friend.id);
      const nextCount = foundCount + 1;
      setFoundCount(nextCount);
      if (nextCount >= 4) {
        setCelebrating(true);
        onComplete();
      }
      setTimeout(() => {
        setTargetIdx((i) => (i + 1) % FRIENDS.length);
      }, 1500);
    } else {
      playGentleNudge();
      const gentle = `Ooh, that is ${friend.name}! Let's look for ${currentTarget.name}!`;
      setBannerText(gentle);
      speakBilingual(gentle, currentTarget.id);
    }
  };

  return (
    <div className="space-y-5">
      {/* Mode Switcher — big friendly pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onPointerDown={() => {
              playTapPop();
              setMode('explore');
            }}
            className={`tactile-btn flex items-center gap-2 rounded-2xl px-5 py-3 text-base font-bold transition ${
              mode === 'explore'
                ? 'bg-[#2F6F4E] text-white'
                : 'bg-[#F5EFE1] text-[#1F3528] hover:bg-[#EDE3CE]'
            }`}
          >
            <Hand className="h-5 w-5" /> Tap &amp; Say Hello
          </button>
          <button
            type="button"
            onPointerDown={() => {
              playTapPop();
              setMode('find');
              setTargetIdx(0);
            }}
            className={`tactile-btn flex items-center gap-2 rounded-2xl px-5 py-3 text-base font-bold transition ${
              mode === 'find'
                ? 'bg-[#D96B43] text-white'
                : 'bg-[#F5EFE1] text-[#1F3528] hover:bg-[#EDE3CE]'
            }`}
          >
            <Search className="h-5 w-5" /> Where is...?
          </button>
        </div>

        <button
          type="button"
          onPointerDown={() => speakBilingual(bannerText, currentTarget.id)}
          className="tactile-btn flex items-center gap-2 rounded-2xl bg-[#E9A825]/25 px-4 py-3 text-sm font-bold text-[#1F3528]"
        >
          <Volume2 className="h-5 w-5" /> Hear Again
        </button>
      </div>

      {/* Big Spoken Prompt Ribbon */}
      <div className="flex items-center justify-between gap-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] px-5 py-4">
        <p className="font-display text-xl font-semibold text-[#1F3528] sm:text-2xl">{bannerText}</p>
        {celebrating && (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#2F6F4E]/15 px-3 py-1 text-sm font-bold text-[#2F6F4E]">
            <Sparkles className="h-4 w-4" /> Meadow Explorer!
          </span>
        )}
      </div>

      {/* Oversized Toddler Touch Cards (onPointerDown for zero-lag toddler taps!) */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6">
        {FRIENDS.map((f) => {
          const isBouncing = activeId === f.id;
          const isSeen = explored[f.id];
          return (
            <button
              key={f.id}
              type="button"
              onPointerDown={() => handleTap(f)}
              style={{ backgroundColor: f.colorBg, borderColor: f.colorBorder }}
              className={`group relative flex flex-col items-center rounded-[28px] border-[3px] p-4 shadow-[0_6px_0_rgba(31,53,40,0.12)] transition-transform select-none ${
                isBouncing ? 'scale-105 ring-4 ring-[#E9A825]' : 'hover:-translate-y-1 active:translate-y-1'
              }`}
            >
              {isSeen && mode === 'explore' && (
                <span className="absolute right-3 top-3 rounded-full bg-[#2F6F4E] px-2.5 py-0.5 text-xs font-bold text-white">
                  ✓ Hi!
                </span>
              )}
              <div className="h-36 w-36 overflow-hidden rounded-3xl border-2 border-white/90 bg-[#FDF9F0] shadow-inner sm:h-44 sm:w-44">
                <img
                  src={f.image}
                  alt={f.name}
                  draggable={false}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="mt-3 font-display text-2xl font-bold text-[#1F3528] sm:text-3xl">
                {f.name}
              </span>
              {translateWord(f.id, lang) && (
                <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-xs font-extrabold text-[#2F6F4E]">
                  {translateWord(f.id, lang)}
                </span>
              )}
              <span className="text-sm font-bold text-[#526B5C]">{f.soundWord}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
