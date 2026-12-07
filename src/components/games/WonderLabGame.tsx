import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Play, RotateCcw } from 'lucide-react';
import { playCelebration, playGentleNudge, playNatureSound, playTapPop, speakBilingual } from '../../utils/sound';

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

  // === AGE 3: LIVE SPLASH BUOYANCY TANK ===
  const FLOAT_ITEMS = [
    { name: 'Oak Leaf', emoji: '🍃', floats: true, density: 0.4, why: 'Light and spread out—water easily holds it up!' },
    { name: 'River Pebble', emoji: '🪨', floats: false, density: 2.3, why: 'Dense and heavy for its tiny size—down to the bottom!' },
    { name: 'Wooden Boat', emoji: '⛵', floats: true, density: 0.55, why: 'Wood holds tiny air pockets that keep it afloat!' },
    { name: 'Metal Spoon', emoji: '🥄', floats: false, density: 2.6, why: 'Solid metal is denser than water, so it sinks!' },
    { name: 'Crisp Apple', emoji: '🍎', floats: true, density: 0.78, why: 'Surprise! Apples are ~25% air inside, so they bob on top!' },
    { name: 'Pinecone', emoji: '🌲', floats: true, density: 0.5, why: 'Air trapped between wooden scales keeps it floating!' },
  ];
  const [sfIdx, setSfIdx] = useState(0);
  const [sfTested, setSfTested] = useState<'none' | 'float' | 'sink'>('none');
  const [sfMsg, setSfMsg] = useState('Predict first! Will the Oak Leaf float or sink?');

  // === AGE 4: SPROUT WHAT-IF LAB ===
  const [hasSun, setHasSun] = useState(true);
  const [hasWater, setHasWater] = useState(true);
  const [hasSoil, setHasSoil] = useState(true);
  const [sproutTested, setSproutTested] = useState(0);

  // === AGE 5: REAL 60FPS HTML5 CANVAS RAMP & FRICTION PHYSICS ===
  const rampCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const animRef = useRef<number | null>(null);
  const [slope, setSlope] = useState<'low' | 'high'>('low');
  const [surface, setSurface] = useState<'ice' | 'wood' | 'grass'>('wood');
  const [rampMsg, setRampMsg] = useState('Choose slope & surface, then tap Roll Ball to watch real friction physics!');

  // === AGES 6-7: POLLINATOR FOOD CHAIN ===
  const [removedNode, setRemovedNode] = useState<string | null>(null);

  // === AGES 8-9: FAIR-TEST GLIDER LAB ===
  const [wingA, setWingA] = useState<'wide' | 'narrow'>('wide');
  const [clipA, setClipA] = useState<boolean>(false);
  const [wingB, setWingB] = useState<'wide' | 'narrow'>('narrow');
  const [clipB, setClipB] = useState<boolean>(true);
  const [gliderResult, setGliderResult] = useState<string | null>(null);

  // === AGES 10-14: LIVING WATERSHED SIM ===
  const [trees, setTrees] = useState(50);
  const [farms, setFarms] = useState(50);
  const [wetlands, setWetlands] = useState(40);
  const [solar, setSolar] = useState(50);

  const drawRampFrame = (
    ballX: number,
    ballY: number,
    trail: Array<{ x: number; y: number }>,
    curSlope: 'low' | 'high',
    curSurface: 'ice' | 'wood' | 'grass'
  ) => {
    const canvas = rampCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    const floorY = h - 42;
    const rampTopY = curSlope === 'high' ? 48 : 112;
    const rampStartX = 44;
    const rampEndX = 210;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#FDF9F0';
    ctx.fillRect(0, 0, w, h);

    // Distance ruler ticks
    ctx.fillStyle = '#8A968D';
    ctx.font = 'bold 11px Nunito, sans-serif';
    for (let cm = 0; cm <= 100; cm += 20) {
      const rx = rampEndX + (cm / 100) * (w - rampEndX - 36);
      ctx.fillRect(rx, floorY + 18, 2, 8);
      ctx.fillText(`${cm}cm`, rx - 12, floorY + 37);
    }

    // Flat test surface
    ctx.fillStyle = curSurface === 'ice' ? '#BCE4F5' : curSurface === 'wood' ? '#D6B185' : '#78A85A';
    ctx.fillRect(rampEndX, floorY, w - rampEndX - 16, 18);

    // Ramp triangle
    ctx.fillStyle = '#B88D5E';
    ctx.beginPath();
    ctx.moveTo(rampStartX, floorY + 18);
    ctx.lineTo(rampStartX, rampTopY);
    ctx.lineTo(rampEndX, floorY);
    ctx.lineTo(rampEndX, floorY + 18);
    ctx.closePath();
    ctx.fill();

    // Motion trail dots
    trail.forEach((pt, idx) => {
      ctx.fillStyle = `rgba(217, 107, 67, ${(idx + 1) / (trail.length + 2) * 0.45})`;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Wooden rolling ball
    ctx.fillStyle = '#D96B43';
    ctx.beginPath();
    ctx.arc(ballX, ballY, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1F3528';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = '#FBEBD4';
    ctx.beginPath();
    ctx.arc(ballX - 5, ballY - 5, 4, 0, Math.PI * 2);
    ctx.fill();
  };

  useEffect(() => {
    if (variant !== 'age5-ramps') return;
    const rampTopY = slope === 'high' ? 48 : 112;
    drawRampFrame(54, rampTopY - 12, [], slope, surface);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [variant, slope, surface]);

  const launchPhysicsBall = () => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    playNatureSound('whoosh');
    const canvas = rampCanvasRef.current;
    if (!canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    const floorY = h - 42;
    const rampTopY = slope === 'high' ? 48 : 112;
    const rampStartX = 52;
    const rampEndX = 210;

    // Physics parameters
    const gravityAccel = slope === 'high' ? 0.34 : 0.19;
    const frictionMu = surface === 'ice' ? 0.032 : surface === 'wood' ? 0.09 : 0.21;

    let x = rampStartX;
    let y = rampTopY - 14;
    let vx = 0.6;
    const trail: Array<{ x: number; y: number }> = [];
    let frameCount = 0;

    const step = () => {
      frameCount++;
      if (x < rampEndX) {
        vx += gravityAccel;
        x += vx;
        const t = Math.min(1, (x - rampStartX) / (rampEndX - rampStartX));
        y = rampTopY + t * (floorY - rampTopY) - 14;
      } else {
        vx = Math.max(0, vx - frictionMu);
        x = Math.min(w - 28, x + vx);
        y = floorY - 15;
      }

      if (frameCount % 3 === 0) {
        trail.push({ x, y });
        if (trail.length > 26) trail.shift();
      }
      drawRampFrame(x, y, trail, slope, surface);

      if (vx > 0.06 && x < w - 28) {
        animRef.current = requestAnimationFrame(step);
      } else {
        const cm = Math.max(4, Math.min(100, Math.round(((x - rampEndX) / (w - rampEndX - 36)) * 100)));
        setRampMsg(
          `Rolled ${cm} cm! ${
            surface === 'grass'
              ? 'High grass FRICTION grabbed the ball and stopped it fast!'
              : surface === 'ice'
                ? 'Low ice FRICTION let the ball glide far down the track!'
                : 'Warm wood gave balanced medium friction!'
          }`
        );
        playCelebration();
        onComplete();
      }
    };
    animRef.current = requestAnimationFrame(step);
  };

  // --- VARIANT: AGE 1 & 2 CAUSE & SPLASH ---
  if (variant === 'age2-cause-board') {
    const countDone = (rainOn ? 1 : 0) + (sunMelt ? 1 : 0) + (lampOn ? 1 : 0) + (seedGrow > 0 ? 1 : 0);
    const checkDone = (c: number) => {
      if (c >= 3) onComplete();
    };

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
              speakBilingual(rainOn ? 'Rain stops!' : 'Pitter patter! Rain helps flowers bloom!', 'rain');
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
              speakBilingual(sunMelt ? 'Brrr, chilly ice cube!' : 'Warm sun! The ice cube melts into water!', 'sun');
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
              speakBilingual(lampOn ? 'Click! Light off!' : 'Click! Bright cozy lamp on!');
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
              speakBilingual(words[next], 'tree');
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

  // --- VARIANT: AGE 2.5 & 3 SINK OR FLOAT BUOYANCY TANK ---
  if (variant === 'age3-sink-float') {
    const item = FLOAT_ITEMS[sfIdx % FLOAT_ITEMS.length];
    const testPredict = (guessFloat: boolean) => {
      playNatureSound('splash');
      setSfTested(item.floats ? 'float' : 'sink');
      const matched = guessFloat === item.floats;
      const prefix = matched ? 'Great scientist guess!' : 'Ooh, cool science surprise!';
      setSfMsg(`${prefix} ${item.name} ${item.floats ? 'FLOATS' : 'SINKS'}! ${item.why}`);
      speakBilingual(`${item.name} ${item.floats ? 'floats!' : 'sinks!'}`, 'water');
      if (sfIdx >= 1) onComplete();
    };

    return (
      <div className="space-y-5 text-center">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
          <p className="font-display text-xl font-bold text-[#1F3528]">{sfMsg}</p>
        </div>

        <div className="relative mx-auto h-60 max-w-md overflow-hidden rounded-[32px] border-4 border-[#9AC7DE] bg-gradient-to-b from-[#EAF6FC] via-[#BEE2F2] to-[#5CA5C8]">
          {/* Animated wave surface */}
          <svg viewBox="0 0 400 40" className="absolute inset-x-0 top-14 w-full opacity-70">
            <path d="M0 20 Q 50 5 100 20 T 200 20 T 300 20 T 400 20 L 400 40 L 0 40 Z" fill="#8DC8E4" />
          </svg>
          {sfTested !== 'none' && (
            <div className="absolute left-1/2 top-14 -translate-x-1/2 text-2xl animate-ping">💦</div>
          )}
          <div
            className={`absolute left-1/2 -translate-x-1/2 text-6xl transition-all duration-700 ${
              sfTested === 'none'
                ? 'top-2'
                : sfTested === 'float'
                  ? 'top-10 animate-gentle-float'
                  : 'top-40'
            }`}
          >
            {item.emoji}
          </div>
          <span className="absolute bottom-2 left-4 text-xs font-bold text-white/95">
            Buoyancy Lab • Density: {item.floats ? '< Water (Floats!)' : '> Water (Sinks!)'}
          </span>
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

  // --- VARIANT: AGE 5 REAL 60FPS HTML5 CANVAS RAMP & FRICTION PHYSICS ---
  if (variant === 'age5-ramps') {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onPointerDown={() => {
                playTapPop();
                setSlope(slope === 'low' ? 'high' : 'low');
              }}
              className="tactile-btn rounded-2xl bg-[#E9A825] px-4 py-2.5 text-sm font-bold text-[#1F3528]"
            >
              Slope: {slope === 'high' ? '⛰️ Steep (High Gravity)' : '📐 Gentle Slope'}
            </button>
            {(['ice', 'wood', 'grass'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onPointerDown={() => {
                  playTapPop();
                  setSurface(s);
                }}
                className={`tactile-btn rounded-2xl px-4 py-2.5 text-sm font-bold ${
                  surface === s ? 'bg-[#2F6F4E] text-white' : 'bg-[#F5EFE1] text-[#1F3528]'
                }`}
              >
                {s === 'ice' ? '🧊 Ice (Low Friction)' : s === 'wood' ? '🪵 Wood' : '🌿 Grass (High Friction)'}
              </button>
            ))}
          </div>
          <button
            type="button"
            onPointerDown={launchPhysicsBall}
            className="tactile-btn inline-flex items-center gap-2 rounded-2xl bg-[#D96B43] px-5 py-2.5 text-sm font-bold text-white"
          >
            <Play className="h-4 w-4" /> Roll Ball!
          </button>
        </div>

        <canvas
          ref={rampCanvasRef}
          width={680}
          height={240}
          className="w-full rounded-[28px] border-2 border-[#E4D9C0] bg-[#FDF9F0] shadow-inner"
        />

        <div className="rounded-2xl bg-[#EBF5EE] px-5 py-3 text-center font-display text-lg font-bold text-[#1F3528]">
          {rampMsg}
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
          '⚠️ Not a Fair Test! You changed BOTH Wing Shape AND Nose Weight at once — hold one variable constant so you know what caused the flight change!'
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

  // --- VARIANT: AGES 10-14 LIVING WATERSHED & ENERGY SIM ---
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
            🌊 Living Watershed &amp; Clean Energy Systems Simulator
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
            <Sparkles className="h-4 w-4" /> Systems Thriving! Log Win
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="space-y-4 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
          {[
            { label: '🌳 Oak Forest Canopy', val: trees, set: setTrees, col: '#2F6F4E' },
            { label: '🌾 Sustainable Farms', val: farms, set: setFarms, col: '#C7821B' },
            { label: '🦆 River Wetlands Filter', val: wetlands, set: setWetlands, col: '#3B82A6' },
            { label: '☀️ Community Solar & Storage', val: solar, set: setSolar, col: '#D96B43' },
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
