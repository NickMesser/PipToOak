import React, { useState } from 'react';
import { Sparkles, Play, RotateCcw } from 'lucide-react';
import { playCelebration, playGentleNudge, playNatureSound, playTapPop, speak } from '../../utils/sound';

interface Props {
  variant: string;
  onComplete: () => void;
}

export const WonderLabGame: React.FC<Props> = ({ variant, onComplete }) => {
  // === AGE 2: CAUSE & SPLASH BOARD ===
  const [rainOn, setRainOn] = useState(false);
  const [sunMelt, setSunMelt] = useState(false);
  const [lampOn, setLampOn] = useState(false);
  const [seedGrow, setSeedGrow] = useState(0);

  // === AGE 3: SINK OR FLOAT ===
  const FLOAT_ITEMS = [
    { name: 'Oak Leaf', emoji: '🍃', floats: true, why: 'Light and spread out—water easily holds it up!' },
    { name: 'River Pebble', emoji: '🪨', floats: false, why: 'Dense and heavy for its tiny size—down to the bottom!' },
    { name: 'Wooden Boat', emoji: '⛵', floats: true, why: 'Wood holds tiny air pockets that keep it afloat!' },
    { name: 'Metal Spoon', emoji: '🥄', floats: false, why: 'Solid metal is denser than water, so it sinks!' },
    { name: 'Crisp Apple', emoji: '🍎', floats: true, why: 'Surprise! Apples are ~25% air inside, so they bob on top!' },
  ];
  const [sfIdx, setSfIdx] = useState(0);
  const [sfTested, setSfTested] = useState<'none' | 'float' | 'sink'>('none');
  const [sfMsg, setSfMsg] = useState('Predict first! Will the Oak Leaf float or sink?');

  // === AGE 4: SPROUT WHAT-IF LAB ===
  const [hasSun, setHasSun] = useState(true);
  const [hasWater, setHasWater] = useState(true);
  const [hasSoil, setHasSoil] = useState(true);
  const [sproutTested, setSproutTested] = useState(0);

  // === AGE 5: RAMP & FRICTION ===
  const [slope, setSlope] = useState<'low' | 'high'>('low');
  const [surface, setSurface] = useState<'ice' | 'wood' | 'grass'>('wood');
  const [ballPos, setBallPos] = useState(0);
  const [rampMsg, setRampMsg] = useState('Choose ramp height and surface, then tap Roll Ball!');

  // === AGES 6-7: POLLINATOR FOOD CHAIN ===
  const [removedNode, setRemovedNode] = useState<string | null>(null);

  // === AGES 8-9: FAIR-TEST GLIDER LAB ===
  const [wingA, setWingA] = useState<'wide' | 'narrow'>('wide');
  const [clipA, setClipA] = useState<boolean>(false);
  const [wingB, setWingB] = useState<'wide' | 'narrow'>('narrow');
  const [clipB, setClipB] = useState<boolean>(true);
  const [gliderResult, setGliderResult] = useState<string | null>(null);

  // === AGES 10-12: LIVING WATERSHED SIM ===
  const [trees, setTrees] = useState(50);
  const [farms, setFarms] = useState(50);
  const [wetlands, setWetlands] = useState(40);
  const [solar, setSolar] = useState(50);

  // --- VARIANT: AGE 2 CAUSE & SPLASH ---
  if (variant === 'age2-cause-board') {
    const checkDone = (count: number) => {
      if (count >= 3) onComplete();
    };
    const countDone = (rainOn ? 1 : 0) + (sunMelt ? 1 : 0) + (lampOn ? 1 : 0) + (seedGrow > 0 ? 1 : 0);

    return (
      <div className="space-y-4">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4 text-center">
          <p className="font-display text-2xl font-bold text-[#1F3528]">
            Tap each magic box and watch what YOU make happen!
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <button
            type="button"
            onPointerDown={() => {
              playNatureSound('rain');
              setRainOn((v) => !v);
              speak(rainOn ? 'Rain stops!' : 'Pitter patter! Rain helps flowers bloom!');
              checkDone(countDone + 1);
            }}
            className={`story-card story-card-interactive flex flex-col items-center rounded-[30px] p-6 transition ${
              rainOn ? 'bg-[#E5F3FA]' : 'bg-[#FFFDF8]'
            }`}
          >
            <div className="text-6xl">{rainOn ? '🌧️ 🌷🌻🌸' : '☁️ 🌱'}</div>
            <span className="mt-3 font-display text-2xl font-bold text-[#1F3528]">
              {rainOn ? 'Rain Grows Flowers!' : 'Tap the Cloud!'}
            </span>
          </button>

          <button
            type="button"
            onPointerDown={() => {
              playNatureSound('splash');
              setSunMelt((v) => !v);
              speak(sunMelt ? 'Brrr, chilly ice cube!' : 'Warm sun! The ice cube melts into water!');
              checkDone(countDone + 1);
            }}
            className={`story-card story-card-interactive flex flex-col items-center rounded-[30px] p-6 transition ${
              sunMelt ? 'bg-[#FEF6DF]' : 'bg-[#EEF6FA]'
            }`}
          >
            <div className="text-6xl">{sunMelt ? '☀️ 💧💧' : '🧊'}</div>
            <span className="mt-3 font-display text-2xl font-bold text-[#1F3528]">
              {sunMelt ? 'Sun Melts Ice!' : 'Tap to Warm the Ice!'}
            </span>
          </button>

          <button
            type="button"
            onPointerDown={() => {
              playTapPop();
              setLampOn((v) => !v);
              speak(lampOn ? 'Click! Light off!' : 'Click! Bright cozy lamp on!');
              checkDone(countDone + 1);
            }}
            className={`story-card story-card-interactive flex flex-col items-center rounded-[30px] p-6 transition ${
              lampOn ? 'bg-[#FFF6CC]' : 'bg-[#E9E6DE]'
            }`}
          >
            <div className="text-6xl">{lampOn ? '💡✨' : '🔌'}</div>
            <span className="mt-3 font-display text-2xl font-bold text-[#1F3528]">
              {lampOn ? 'Click! Lamp Glows!' : 'Tap the Light Switch!'}
            </span>
          </button>

          <button
            type="button"
            onPointerDown={() => {
              playNatureSound('sparkle');
              const next = (seedGrow + 1) % 4;
              setSeedGrow(next);
              const words = ['Tiny acorn seed!', 'Little green sprout!', 'Growing baby tree!', 'Big oak tree with apples!'];
              speak(words[next]);
              checkDone(countDone + 1);
            }}
            className="story-card story-card-interactive flex flex-col items-center rounded-[30px] bg-[#EBF5EE] p-6"
          >
            <div className="text-6xl">{['🌰', '🌱', '🪴', '🌳🍎'][seedGrow]}</div>
            <span className="mt-3 font-display text-2xl font-bold text-[#1F3528]">
              {['Tap to Grow Acorn!', 'Sprout Popped Out!', 'Taller Sapling!', 'Big Oak Tree!'][seedGrow]}
            </span>
          </button>
        </div>
      </div>
    );
  }

  // --- VARIANT: AGE 3 SINK OR FLOAT ---
  if (variant === 'age3-sink-float') {
    const item = FLOAT_ITEMS[sfIdx % FLOAT_ITEMS.length];
    const testPredict = (guessFloat: boolean) => {
      playNatureSound('splash');
      setSfTested(item.floats ? 'float' : 'sink');
      const matched = guessFloat === item.floats;
      const prefix = matched ? 'Great scientist guess!' : 'Ooh, cool science surprise!';
      setSfMsg(`${prefix} ${item.name} ${item.floats ? 'FLOATS' : 'SINKS'}! ${item.why}`);
      speak(`${item.name} ${item.floats ? 'floats!' : 'sinks!'}`);
      if (sfIdx >= 2) onComplete();
    };

    return (
      <div className="space-y-5 text-center">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
          <p className="font-display text-xl font-bold text-[#1F3528]">{sfMsg}</p>
        </div>

        {/* Animated Water Tank */}
        <div className="relative mx-auto h-56 max-w-md overflow-hidden rounded-[32px] border-4 border-[#9AC7DE] bg-gradient-to-b from-[#EAF6FC] via-[#BEE2F2] to-[#73B3D2]">
          <div className="absolute inset-x-0 top-16 h-1 bg-white/70" />
          <div
            className={`absolute left-1/2 -translate-x-1/2 text-6xl transition-all duration-700 ${
              sfTested === 'none'
                ? 'top-2'
                : sfTested === 'float'
                  ? 'top-10 animate-gentle-float'
                  : 'top-36'
            }`}
          >
            {item.emoji}
          </div>
          <span className="absolute bottom-2 left-4 text-xs font-bold text-white/90">Water Tank</span>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {sfTested === 'none' ? (
            <>
              <button
                type="button"
                onPointerDown={() => testPredict(true)}
                className="tactile-btn rounded-3xl bg-[#3B82A6] px-7 py-4 font-display text-xl font-bold text-white"
              >
                🛟 Guess: It FLOATS!
              </button>
              <button
                type="button"
                onPointerDown={() => testPredict(false)}
                className="tactile-btn rounded-3xl bg-[#D96B43] px-7 py-4 font-display text-xl font-bold text-white"
              >
                ⚓ Guess: It SINKS!
              </button>
            </>
          ) : (
            <button
              type="button"
              onPointerDown={() => {
                playTapPop();
                const next = (sfIdx + 1) % FLOAT_ITEMS.length;
                setSfIdx(next);
                setSfTested('none');
                setSfMsg(`Predict first! Will the ${FLOAT_ITEMS[next].name} float or sink?`);
              }}
              className="tactile-btn rounded-3xl bg-[#2F6F4E] px-7 py-4 font-display text-xl font-bold text-white"
            >
              Test Next Object →
            </button>
          )}
        </div>
      </div>
    );
  }

  // --- VARIANT: AGE 4 SPROUT WHAT-IF LAB ---
  if (variant === 'age4-sprout-whatif') {
    const score = (hasSun ? 1 : 0) + (hasWater ? 1 : 0) + (hasSoil ? 1 : 0);
    const outcome =
      score === 3
        ? { emoji: '🌻', title: 'Tall Blooming Sunflower!', detail: 'Sunlight + Water + Nutrients in Soil work together so plants make food!' }
        : !hasWater
          ? { emoji: '🥀', title: 'Dry Sleeping Seed', detail: 'Without water, a seed cannot wake up or drink nutrients!' }
          : !hasSun
            ? { emoji: '🌱', title: 'Pale Tiny Sprout', detail: 'It sprouted with water, but without sunlight leaves cannot make green energy!' }
            : { emoji: '🌿', title: 'Small Weak Sprout', detail: 'Water + Sun started it, and soil roots help anchor and feed it big!' };

    return (
      <div className="space-y-5">
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: '☀️ Sunlight', val: hasSun, set: setHasSun },
            { label: '💧 Water', val: hasWater, set: setHasWater },
            { label: '🪴 Soil', val: hasSoil, set: setHasSoil },
          ].map((ctrl) => (
            <button
              key={ctrl.label}
              type="button"
              onPointerDown={() => {
                playTapPop();
                ctrl.set(!ctrl.val);
                setSproutTested((c) => {
                  const n = c + 1;
                  if (n >= 2) onComplete();
                  return n;
                });
              }}
              className={`tactile-btn rounded-3xl border-[3px] py-4 font-display text-lg font-bold transition ${
                ctrl.val
                  ? 'border-[#2F6F4E] bg-[#EBF5EE] text-[#1F3528]'
                  : 'border-[#DDD4C2] bg-[#F5EFE1] text-[#7A877D]'
              }`}
            >
              {ctrl.label}: {ctrl.val ? 'ON' : 'OFF'}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center rounded-[32px] border-2 border-[#B9DCC4] bg-gradient-to-b from-[#EAF6FC] to-[#EBF5EE] p-7 text-center">
          <span className="text-7xl animate-soft-pop">{outcome.emoji}</span>
          <h4 className="mt-3 font-display text-2xl font-bold text-[#1F3528]">{outcome.title}</h4>
          <p className="mt-1 max-w-md text-sm font-semibold text-[#455F4F]">{outcome.detail}</p>
          {sproutTested >= 2 && (
            <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#2F6F4E]/15 px-3 py-1 text-xs font-bold text-[#2F6F4E]">
              <Sparkles className="h-3.5 w-3.5" /> Tested {sproutTested} “What-If” Conditions!
            </span>
          )}
        </div>
      </div>
    );
  }

  // --- VARIANT: AGE 5 RAMP & FRICTION ---
  if (variant === 'age5-ramps') {
    const launchBall = () => {
      playNatureSound('whoosh');
      const dist =
        (slope === 'high' ? 42 : 22) + (surface === 'ice' ? 46 : surface === 'wood' ? 28 : 10);
      setBallPos(0);
      setTimeout(() => {
        setBallPos(dist);
        setRampMsg(
          `The wooden ball rolled ${dist} cm! ${
            surface === 'grass'
              ? 'Bumpy grass creates high FRICTION that slows it down!'
              : surface === 'ice'
                ? 'Smooth ice has low FRICTION so it glides super far!'
                : 'Warm wood gives a medium smooth roll!'
          }`
        );
        onComplete();
      }, 100);
    };

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onPointerDown={() => setSlope(slope === 'low' ? 'high' : 'low')}
              className="tactile-btn rounded-2xl bg-[#E9A825] px-4 py-2.5 text-sm font-bold text-[#1F3528]"
            >
              Slope: {slope === 'high' ? '⛰️ Steep' : '📐 Gentle'}
            </button>
            {(['ice', 'wood', 'grass'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onPointerDown={() => {
                  playTapPop();
                  setSurface(s);
                }}
                className={`tactile-btn rounded-2xl px-4 py-2.5 text-sm font-bold capitalize ${
                  surface === s ? 'bg-[#2F6F4E] text-white' : 'bg-[#F5EFE1] text-[#1F3528]'
                }`}
              >
                {s === 'ice' ? '🧊 Ice' : s === 'wood' ? '🪵 Wood' : '🌿 Grass'}
              </button>
            ))}
          </div>
          <button
            type="button"
            onPointerDown={launchBall}
            className="tactile-btn inline-flex items-center gap-2 rounded-2xl bg-[#D96B43] px-5 py-2.5 text-sm font-bold text-white"
          >
            <Play className="h-4 w-4" /> Roll Ball!
          </button>
        </div>

        <div className="relative h-44 overflow-hidden rounded-3xl border-2 border-[#E4D9C0] bg-[#FDF9F0] p-4">
          <div
            className={`absolute bottom-8 left-4 right-4 h-6 rounded-full ${
              surface === 'ice' ? 'bg-[#BCE4F5]' : surface === 'wood' ? 'bg-[#D6B185]' : 'bg-[#78A85A]'
            }`}
          />
          <div
            style={{ left: `calc(10% + ${ballPos * 0.78}%)` }}
            className="absolute bottom-12 text-4xl transition-all duration-1000 ease-out"
          >
            🟠
          </div>
          <p className="font-display text-lg font-bold text-[#1F3528]">{rampMsg}</p>
        </div>
      </div>
    );
  }

  // --- VARIANT: AGES 6-7 POLLINATOR FOOD CHAIN ---
  if (variant === 'age67-ecosystem') {
    const NODES = [
      { id: 'sun', emoji: '☀️', name: 'Sunlight', impact: 'Without Sun energy, clover cannot make food—the whole meadow goes quiet!' },
      { id: 'clover', emoji: '🍀', name: 'Clover Flowers', impact: 'Without flowers, bees lose nectar & pollen, and meadow seeds disappear!' },
      { id: 'bee', emoji: '🐝', name: 'Bumblebees', impact: 'Without bees pollinating blossoms, berry bushes stop growing fruit for birds & people!' },
      { id: 'bird', emoji: '🐦', name: 'Songbirds', impact: 'Without birds spreading berry seeds & eating beetles, new sprouts stop spreading!' },
    ];
    const activeImpact = NODES.find((n) => n.id === removedNode);

    return (
      <div className="space-y-5">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
          <h4 className="font-display text-xl font-bold text-[#1F3528]">
            🐝 Tap ANY link in the meadow to see the ecosystem ripple effect!
          </h4>
          <p className="mt-1 text-sm font-semibold text-[#4D6656]">
            {activeImpact
              ? `⚠️ If ${activeImpact.name} disappears: ${activeImpact.impact}`
              : 'All 4 links are thriving together in balanced interdependence!'}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {NODES.map((n, idx) => {
            const isOff = removedNode === n.id;
            const affected = removedNode !== null && NODES.findIndex((x) => x.id === removedNode) <= idx;
            return (
              <button
                key={n.id}
                type="button"
                onPointerDown={() => {
                  playTapPop();
                  setRemovedNode(isOff ? null : n.id);
                  onComplete();
                }}
                className={`story-card story-card-interactive flex flex-col items-center rounded-3xl p-5 text-center transition ${
                  isOff
                    ? 'border-[#D96B43] bg-[#FDF1EB] opacity-60'
                    : affected
                      ? 'border-[#E9A825] bg-[#FEF8E3]'
                      : 'border-[#B9DCC4] bg-[#EBF5EE]'
                }`}
              >
                <span className="text-5xl">{n.emoji}</span>
                <span className="mt-2 font-display text-lg font-bold text-[#1F3528]">{n.name}</span>
                <span className="mt-1 text-xs font-bold text-[#526B5C]">
                  {isOff ? 'Removed (Tap to restore)' : affected ? 'Impacted!' : 'Thriving ✓'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // --- VARIANT: AGES 8-9 FAIR-TEST GLIDER LAB ---
  if (variant === 'age89-fair-test') {
    const runFairTest = () => {
      const diffs = (wingA !== wingB ? 1 : 0) + (clipA !== clipB ? 1 : 0);
      if (diffs === 0) {
        playGentleNudge();
        setGliderResult('Both gliders are identical! Change ONE variable on Glider B to test a hypothesis.');
        return;
      }
      if (diffs > 1) {
        playGentleNudge();
        setGliderResult(
          '⚠️ Not a Fair Test! You changed BOTH Wing Shape AND Nose Weight at once — so a scientist cannot know which variable caused the flight difference! Hold one variable constant.'
        );
        return;
      }
      playCelebration();
      onComplete();
      const scoreA = (wingA === 'wide' ? 6.4 : 5.1) + (clipA ? 1.5 : 0);
      const scoreB = (wingB === 'wide' ? 6.4 : 5.1) + (clipB ? 1.5 : 0);
      const changedName = wingA !== wingB ? 'Wing Shape' : 'Nose Paperclip Weight';
      setGliderResult(
        `✅ Fair Test Verified! Only "${changedName}" changed. Glider A flew ${scoreA.toFixed(1)}m vs. Glider B flew ${scoreB.toFixed(1)}m — clean causal evidence!`
      );
    };

    return (
      <div className="space-y-5">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
          <h4 className="font-display text-xl font-bold text-[#1F3528]">
            ✈️ Fair-Test Paper Glider Lab — Isolate ONE Variable!
          </h4>
          <p className="text-sm text-[#4D6656]">
            Set Glider A (Control) and Glider B (Test) so ONLY ONE variable differs, then launch!
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            { name: 'Glider A (Control)', wing: wingA, setWing: setWingA, clip: clipA, setClip: setClipA },
            { name: 'Glider B (Test)', wing: wingB, setWing: setWingB, clip: clipB, setClip: setClipB },
          ].map((g) => (
            <div key={g.name} className="space-y-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
              <h5 className="font-display text-lg font-bold text-[#1F3528]">{g.name}</h5>
              <div className="flex gap-2">
                <button
                  type="button"
                  onPointerDown={() => g.setWing(g.wing === 'wide' ? 'narrow' : 'wide')}
                  className="tactile-btn flex-1 rounded-xl bg-[#ECF5F9] py-2.5 text-sm font-bold text-[#1F3528]"
                >
                  Wings: {g.wing === 'wide' ? 'Wide Glider' : 'Narrow Dart'}
                </button>
                <button
                  type="button"
                  onPointerDown={() => g.setClip(!g.clip)}
                  className="tactile-btn flex-1 rounded-xl bg-[#FDF5E6] py-2.5 text-sm font-bold text-[#1F3528]"
                >
                  Nose Clip: {g.clip ? '📎 Yes' : 'None'}
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onPointerDown={runFairTest}
          className="tactile-btn w-full rounded-2xl bg-[#2F6F4E] py-3.5 font-display text-xl font-bold text-white"
        >
          🚀 Launch Fair Test Comparison!
        </button>

        {gliderResult && (
          <div className="rounded-3xl border-2 border-[#B9DCC4] bg-[#EBF5EE] p-4 text-sm font-bold text-[#1F3528]">
            {gliderResult}
          </div>
        )}
      </div>
    );
  }

  // --- VARIANT: AGES 10-12 LIVING WATERSHED SIM ---
  const waterClarity = Math.max(0, Math.min(100, Math.round(trees * 0.45 + wetlands * 0.65 - farms * 0.25 + 15)));
  const foodSupply = Math.max(0, Math.min(100, Math.round(farms * 0.9 + waterClarity * 0.25)));
  const biodiversity = Math.max(0, Math.min(100, Math.round(trees * 0.5 + wetlands * 0.55 - Math.max(0, farms - 75) * 0.6)));
  const cleanEnergy = Math.max(0, Math.min(100, Math.round(solar * 0.95 + 10)));
  const balanced = waterClarity >= 70 && foodSupply >= 65 && biodiversity >= 70 && cleanEnergy >= 65;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
        <div>
          <h4 className="font-display text-xl font-bold text-[#1F3528]">
            🌊 Living Watershed Systems Simulator
          </h4>
          <p className="text-sm text-[#4D6656]">
            Goal: Reach ≥70 Water Clarity, ≥65 Food Supply, ≥70 Biodiversity &amp; ≥65 Clean Energy simultaneously!
          </p>
        </div>
        {balanced && (
          <button
            type="button"
            onPointerDown={() => {
              playCelebration();
              onComplete();
            }}
            className="tactile-btn inline-flex items-center gap-1.5 rounded-2xl bg-[#2F6F4E] px-4 py-2.5 text-sm font-bold text-white"
          >
            <Sparkles className="h-4 w-4" /> Watershed Thriving! Log Win
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="space-y-4 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
          {[
            { label: '🌳 Oak Forest Canopy', val: trees, set: setTrees, col: '#2F6F4E' },
            { label: '🌾 Sustainable Farms', val: farms, set: setFarms, col: '#C7821B' },
            { label: '🦆 River Wetlands Filter', val: wetlands, set: setWetlands, col: '#3B82A6' },
            { label: '☀️ Community Solar', val: solar, set: setSolar, col: '#D96B43' },
          ].map((s) => (
            <div key={s.label}>
              <div className="flex justify-between text-sm font-bold text-[#1F3528]">
                <span>{s.label}</span>
                <span>{s.val}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={s.val}
                onChange={(e) => {
                  s.set(Number(e.target.value));
                  if (balanced) onComplete();
                }}
                style={{ accentColor: s.col }}
                className="mt-1 w-full"
              />
            </div>
          ))}
          <button
            type="button"
            onPointerDown={() => {
              setTrees(50);
              setFarms(50);
              setWetlands(40);
              setSolar(50);
            }}
            className="tactile-btn inline-flex items-center gap-1.5 rounded-xl bg-[#F5EFE1] px-3 py-2 text-xs font-bold"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Valley
          </button>
        </div>

        <div className="space-y-3 rounded-3xl border-2 border-[#B9DCC4] bg-[#EBF5EE] p-5">
          <h5 className="font-display text-lg font-bold text-[#1F3528]">Live Valley Health Metrics</h5>
          {[
            { label: '💧 River Water Clarity', val: waterClarity, goal: 70 },
            { label: '🥗 Community Food Supply', val: foodSupply, goal: 65 },
            { label: '🦋 Pollinator Biodiversity', val: biodiversity, goal: 70 },
            { label: '⚡ Clean Energy Share', val: cleanEnergy, goal: 65 },
          ].map((m) => (
            <div key={m.label}>
              <div className="flex justify-between text-sm font-bold">
                <span>{m.label}</span>
                <span className={m.val >= m.goal ? 'text-[#2F6F4E]' : 'text-[#D96B43]'}>
                  {m.val}% {m.val >= m.goal ? '✓' : `(need ${m.goal}%)`}
                </span>
              </div>
              <div className="mt-1 h-3.5 overflow-hidden rounded-full bg-white">
                <div
                  style={{ width: `${m.val}%` }}
                  className={`h-full transition-all ${m.val >= m.goal ? 'bg-[#2F6F4E]' : 'bg-[#E9A825]'}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
