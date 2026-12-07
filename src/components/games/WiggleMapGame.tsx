import React, { useState } from 'react';
import { Compass, RefreshCw, Sparkles } from 'lucide-react';
import { playCelebration, playGentleNudge, playNatureSound, playTapPop, speak } from '../../utils/sound';

interface Props {
  variant: string;
  onComplete: () => void;
}

export const WiggleMapGame: React.FC<Props> = ({ variant, onComplete }) => {
  // === AGE 2 & 3 & 5: MOVEMENT SPINNER ===
  const MOVES_A2 = [
    { emoji: '🐸', title: 'Frog Jump!', cue: 'Bend knees and jump with BOTH feet off the rug 3 times!' },
    { emoji: '🐘', title: 'Elephant Stomp!', cue: 'Stomp heavy feet slowly around the room — boom, boom!' },
    { emoji: '🦋', title: 'Butterfly Cross-Hug!', cue: 'Reach right hand across to left shoulder, then hug big!' },
    { emoji: '🐻', title: 'Bear Crawl!', cue: 'Walk on hands and feet like a cozy brown bear!' },
  ];
  const MOVES_A3 = [
    { emoji: '🦩', title: 'Step 1: Clap! Step 2: Flamingo Balance!', cue: 'Clap twice, then balance on ONE foot while counting 1-2-3!' },
    { emoji: '🌳', title: 'Step 1: Stretch Tall! Step 2: Sway!', cue: 'Reach arms high like oak branches, then sway left and right!' },
    { emoji: '🐢', title: 'Step 1: Tiptoe! Step 2: Freeze!', cue: 'Tiptoe 5 quiet steps, then freeze like a statue!' },
  ];
  const MOVES_A5 = [
    { emoji: '∞', title: 'Lazy Figure-8 Sky Writer', cue: 'Clasp hands together and trace 5 huge slow figure-8s across your body midline!' },
    { emoji: '🦘', title: 'One-Foot Hop Trail', cue: 'Hop 4 times on your right foot, then switch to 4 hops on your left foot!' },
    { emoji: '🌟', title: 'Cross-Crawl Star Taps', cue: 'Tap your right elbow to your left knee, then left elbow to right knee 6 times!' },
  ];
  const [spinIdx, setSpinIdx] = useState(0);
  const [spinsDone, setSpinsDone] = useState(0);

  // === AGE 4: COZY ROOM TREASURE MAP ===
  const [foundAcorns, setFoundAcorns] = useState<Record<string, boolean>>({});
  const [mapClueIdx, setMapClueIdx] = useState(0);
  const ROOM_SPOTS = [
    { id: 'lamp', label: '💡 Next to the Lamp', clue: 'Find the acorn NEXT TO the glowing yellow lamp!' },
    { id: 'rug', label: '🧶 Under the Cozy Rug', clue: 'Peek UNDER the woven living room rug!' },
    { id: 'plant', label: '🪴 Behind the Potted Fern', clue: 'Look BEHIND the leafy green potted fern!' },
  ];

  // === AGES 6-7: COMPASS ROSE VILLAGE ===
  const [px, setPx] = useState(1);
  const [py, setPy] = useState(1);
  const GOAL_X = 3;
  const GOAL_Y = 0;

  // === AGES 8-9: ELAPSED TIME PLANNER ===
  const [minutesElapsed, setMinutesElapsed] = useState(0); // from 3:15 PM, target 4:00 PM (45 min)
  const startTotal = 3 * 60 + 15;
  const curTotal = startTotal + minutesElapsed;
  const dispH = Math.floor(curTotal / 60);
  const dispM = curTotal % 60;

  // === AGES 10-12: SCALE MAP EXPEDITION ===
  const [scaleAnswer, setScaleAnswer] = useState<string | null>(null);
  const [packItems, setPackItems] = useState<Record<string, boolean>>({ water: true });

  // --- MOVEMENT SPINNER (Age 2, Age 3, Age 5) ---
  if (variant === 'age2-wiggle' || variant === 'age3-two-step' || variant === 'age5-midline') {
    const deck = variant === 'age2-wiggle' ? MOVES_A2 : variant === 'age3-two-step' ? MOVES_A3 : MOVES_A5;
    const move = deck[spinIdx % deck.length];

    const spinWheel = () => {
      playNatureSound('sparkle');
      const next = (spinIdx + 1) % deck.length;
      setSpinIdx(next);
      speak(`${deck[next].title} ${deck[next].cue}`);
      setSpinsDone((c) => {
        const n = c + 1;
        if (n >= 2) onComplete();
        return n;
      });
    };

    return (
      <div className="space-y-5 text-center">
        <div className="rounded-[34px] border-4 border-[#B9DCC4] bg-gradient-to-b from-[#EBF5EE] to-[#FFFDF8] p-8">
          <div className="text-7xl animate-bounce">{move.emoji}</div>
          <h4 className="mt-4 font-display text-3xl font-bold text-[#1F3528]">{move.title}</h4>
          <p className="mx-auto mt-2 max-w-lg text-lg font-bold text-[#3D5647]">{move.cue}</p>
        </div>

        <button
          type="button"
          onPointerDown={spinWheel}
          className="tactile-btn inline-flex items-center gap-3 rounded-3xl bg-[#D96B43] px-8 py-5 font-display text-2xl font-bold text-white"
        >
          <RefreshCw className="h-6 w-6" /> Spin Next Move!
        </button>

        {spinsDone >= 2 && (
          <p className="font-display text-lg font-bold text-[#2F6F4E]">
            ✨ Awesome whole-body movement! Crossing the midline &amp; jumping wire strong reading brains!
          </p>
        )}
      </div>
    );
  }

  // --- AGE 4: COZY ROOM TREASURE MAP ---
  if (variant === 'age4-treasure-map') {
    const curClue = ROOM_SPOTS[mapClueIdx % ROOM_SPOTS.length];
    return (
      <div className="space-y-5 text-center">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FDF5E6] p-4">
          <p className="font-display text-2xl font-bold text-[#1F3528]">🗺️ {curClue.clue}</p>
          <p className="text-sm font-semibold text-[#526B5C]">
            Golden Acorns Found: {Object.keys(foundAcorns).length} / {ROOM_SPOTS.length}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {ROOM_SPOTS.map((spot) => {
            const done = foundAcorns[spot.id];
            return (
              <button
                key={spot.id}
                type="button"
                onPointerDown={() => {
                  if (spot.id === curClue.id) {
                    playCelebration();
                    const next = { ...foundAcorns, [spot.id]: true };
                    setFoundAcorns(next);
                    if (Object.keys(next).length === ROOM_SPOTS.length) onComplete();
                    setMapClueIdx((i) => (i + 1) % ROOM_SPOTS.length);
                  } else {
                    playGentleNudge();
                  }
                }}
                className={`story-card story-card-interactive flex flex-col items-center rounded-3xl p-6 ${
                  done ? 'bg-[#EBF5EE]' : 'bg-[#FFFDF8]'
                }`}
              >
                <span className="text-5xl">{done ? '🌰✨' : spot.label.split(' ')[0]}</span>
                <span className="mt-2 font-display text-lg font-bold text-[#1F3528]">{spot.label.slice(2)}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // --- AGES 6-7: COMPASS ROSE VILLAGE ---
  if (variant === 'age67-compass') {
    const arrived = px === GOAL_X && py === GOAL_Y;
    const moveDir = (dx: number, dy: number) => {
      playTapPop();
      const nx = Math.max(0, Math.min(3, px + dx));
      const ny = Math.max(0, Math.min(3, py + dy));
      setPx(nx);
      setPy(ny);
      if (nx === GOAL_X && ny === GOAL_Y) {
        playCelebration();
        onComplete();
      }
    };

    return (
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
        <div className="grid grid-cols-4 gap-2 rounded-3xl border-2 border-[#B9DCC4] bg-[#EBF5EE] p-4">
          {Array.from({ length: 16 }, (_, idx) => {
            const x = idx % 4;
            const y = Math.floor(idx / 4);
            const isPip = x === px && y === py;
            const isGoal = x === GOAL_X && y === GOAL_Y;
            return (
              <div
                key={idx}
                className={`flex h-16 items-center justify-center rounded-2xl border-2 text-2xl font-bold ${
                  isPip
                    ? 'border-[#2F6F4E] bg-[#FFFDF8] ring-2 ring-[#E9A825]'
                    : isGoal
                      ? 'border-[#D96B43] bg-[#FDF1EB]'
                      : 'border-[#CFE2D4] bg-white/75'
                }`}
              >
                {isPip ? '🌰' : isGoal ? '🏡' : x === 1 && y === 2 ? '🌳' : ''}
              </div>
            );
          })}
        </div>

        <div className="space-y-4 text-center">
          <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
            <p className="font-display text-xl font-bold text-[#1F3528]">
              {arrived
                ? '🎉 Parcel Delivered to the Northeast Village Bakery!'
                : '🧭 Navigate Pip (🌰) North & East to the Village Bakery (🏡)!'}
            </p>
          </div>
          <div className="mx-auto grid max-w-[220px] grid-cols-3 gap-2">
            <div />
            <button type="button" onPointerDown={() => moveDir(0, -1)} className="tactile-btn rounded-2xl bg-[#2F6F4E] py-3 font-bold text-white">
              ⬆️ N
            </button>
            <div />
            <button type="button" onPointerDown={() => moveDir(-1, 0)} className="tactile-btn rounded-2xl bg-[#3B82A6] py-3 font-bold text-white">
              ⬅️ W
            </button>
            <div className="flex items-center justify-center">
              <Compass className="h-7 w-7 text-[#C7821B]" />
            </div>
            <button type="button" onPointerDown={() => moveDir(1, 0)} className="tactile-btn rounded-2xl bg-[#3B82A6] py-3 font-bold text-white">
              E ➡️
            </button>
            <div />
            <button type="button" onPointerDown={() => moveDir(0, 1)} className="tactile-btn rounded-2xl bg-[#2F6F4E] py-3 font-bold text-white">
              ⬇️ S
            </button>
            <div />
          </div>
        </div>
      </div>
    );
  }

  // --- AGES 8-9: ELAPSED TIME PLANNER ---
  if (variant === 'age89-elapsed-time') {
    const solved = minutesElapsed === 45;
    return (
      <div className="space-y-5 text-center">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
          <h4 className="font-display text-2xl font-bold text-[#1F3528]">
            ⏱️ Baking starts at 3:15 PM and takes 45 minutes. Step the clock to find finish time!
          </h4>
          <p className="mt-3 font-display text-4xl font-bold text-[#3B82A6]">
            {dispH}:{dispM.toString().padStart(2, '0')} PM
          </p>
          <p className="mt-1 text-sm font-bold text-[#526B5C]">Minutes added so far: +{minutesElapsed} min</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {[5, 10, 15].map((step) => (
            <button
              key={step}
              type="button"
              onPointerDown={() => {
                playTapPop();
                const next = minutesElapsed + step;
                setMinutesElapsed(next);
                if (next === 45) {
                  playCelebration();
                  onComplete();
                }
              }}
              className="tactile-btn rounded-2xl bg-[#2F6F4E] px-5 py-3 font-display text-lg font-bold text-white"
            >
              +{step} Min
            </button>
          ))}
          <button
            type="button"
            onPointerDown={() => setMinutesElapsed(0)}
            className="tactile-btn rounded-2xl bg-[#F5EFE1] px-5 py-3 font-display text-lg font-bold text-[#1F3528]"
          >
            Reset to 3:15
          </button>
        </div>

        {solved && (
          <p className="inline-flex items-center gap-2 rounded-2xl bg-[#EBF5EE] px-5 py-3 font-display text-lg font-bold text-[#2F6F4E]">
            <Sparkles className="h-5 w-5" /> Exact! 3:15 PM + 45 min = 4:00 PM!
          </p>
        )}
      </div>
    );
  }

  // --- AGES 10-12: SCALE MAP EXPEDITION ---
  const ESSENTIALS = [
    { id: 'water', label: '💧 1.5L Water Bottle', essential: true },
    { id: 'map', label: '🗺️ Paper Map & Compass', essential: true },
    { id: 'firstaid', label: '🩹 Mini First-Aid Kit & Layer', essential: true },
    { id: 'console', label: '🎮 Heavy TV Console', essential: false },
  ];
  const packedSmart = packItems.water && packItems.map && packItems.firstaid && !packItems.console;

  return (
    <div className="space-y-5">
      <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
        <h4 className="font-display text-xl font-bold text-[#1F3528]">
          🏔️ Scale Bar Challenge: On this trail map, 1 cm = 2.5 km. The river loop measures 4 cm. How long is the real hike?
        </h4>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {['6.5 km', '10 km', '14 km'].map((opt) => (
            <button
              key={opt}
              type="button"
              onPointerDown={() => {
                setScaleAnswer(opt);
                if (opt === '10 km') {
                  playCelebration();
                  onComplete();
                } else {
                  playGentleNudge();
                }
              }}
              className={`tactile-btn rounded-2xl border-2 py-3 font-display text-xl font-bold ${
                scaleAnswer === opt && opt === '10 km'
                  ? 'border-[#2F6F4E] bg-[#EBF5EE] text-[#2F6F4E]'
                  : 'border-[#E4D9C0] bg-[#FDF9F0]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {scaleAnswer && (
          <p className="mt-3 text-sm font-bold text-[#2F6F4E]">
            {scaleAnswer === '10 km'
              ? '✅ Spot on! 4 cm × 2.5 km/cm = 10 km (~2.5 hours at a steady hiking pace!).'
              : 'Hint: Multiply map centimeters (4) × scale factor (2.5 km per cm)!'}
          </p>
        )}
      </div>

      <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
        <h5 className="font-display text-lg font-bold text-[#1F3528]">🎒 Smart Daypack Check (Toggle Essentials):</h5>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {ESSENTIALS.map((it) => (
            <button
              key={it.id}
              type="button"
              onPointerDown={() => {
                playTapPop();
                setPackItems((p) => ({ ...p, [it.id]: !p[it.id] }));
              }}
              className={`tactile-btn rounded-2xl border-2 p-3 text-left text-sm font-bold ${
                packItems[it.id] ? 'border-[#2F6F4E] bg-[#EBF5EE]' : 'border-[#E4D9C0] bg-[#FDF9F0]'
              }`}
            >
              {packItems[it.id] ? '✅ Packed: ' : '⬜ Left Home: '} {it.label}
            </button>
          ))}
        </div>
        {packedSmart && (
          <p className="mt-3 text-sm font-bold text-[#2F6F4E]">
            ✨ Safe, light, self-reliant trail pack ready for the 10 km loop!
          </p>
        )}
      </div>
    </div>
  );
};
