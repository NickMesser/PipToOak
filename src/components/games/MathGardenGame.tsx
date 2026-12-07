import React, { useState, useEffect } from 'react';
import { Eye, Sparkles, RefreshCw, Play } from 'lucide-react';
import { playCelebration, playGentleNudge, playTapPop, speak } from '../../utils/sound';

interface Props {
  variant: string;
  onComplete: () => void;
}

export const MathGardenGame: React.FC<Props> = ({ variant, onComplete }) => {
  // ---- AGE 2: BIG/SMALL & ONE/MANY ----
  const A2_ROUNDS = [
    { prompt: 'Tap the BIG red apple!', left: { emoji: '🍎', size: 'text-7xl', label: 'Big Apple', ok: true }, right: { emoji: '🍎', size: 'text-3xl', label: 'Small Apple', ok: false } },
    { prompt: 'Tap the basket with MANY berries!', left: { emoji: '🫐', size: 'text-4xl', label: 'One Berry', ok: false }, right: { emoji: '🫐🫐🫐🫐', size: 'text-3xl', label: 'Many Berries', ok: true } },
    { prompt: 'Tap the SMALL yellow duck!', left: { emoji: '🐥', size: 'text-3xl', label: 'Small Duck', ok: true }, right: { emoji: '🐥', size: 'text-7xl', label: 'Big Duck', ok: false } },
    { prompt: 'Tap the RED strawberry!', left: { emoji: '🍌', size: 'text-6xl', label: 'Yellow Banana', ok: false }, right: { emoji: '🍓', size: 'text-6xl', label: 'Red Berry', ok: true } },
  ];
  const [a2Idx, setA2Idx] = useState(0);
  const [a2Msg, setA2Msg] = useState(A2_ROUNDS[0].prompt);

  // ---- AGE 3 & 4: QUICK-PEEK SUBITIZE + PATTERNS ----
  const [peekTab, setPeekTab] = useState<'subitize' | 'pattern'>('subitize');
  const maxDot = variant === 'age4-dice-aab' ? 4 : 3;
  const [dotCount, setDotCount] = useState(2);
  const [dotsVisible, setDotsVisible] = useState(true);
  const [subMsg, setSubMsg] = useState(`Watch closely! How many berries did your eyes spot? (1–${maxDot})`);
  const [subWins, setSubWins] = useState(0);

  const PATTERNS_A3 = [
    { seq: ['🍓', '🍌', '🍓', '🍌', '🍓'], answer: '🍌', choices: ['🍓', '🍌', '🫐'], rule: 'AB Pattern (Red, Yellow, Red, Yellow…)' },
    { seq: ['🌿', '🌸', '🌿', '🌸', '🌿'], answer: '🌸', choices: ['🌿', '🌸', '🍄'], rule: 'AB Pattern (Leaf, Flower, Leaf, Flower…)' },
  ];
  const PATTERNS_A4 = [
    { seq: ['🍓', '🍓', '🍌', '🍓', '🍓'], answer: '🍌', choices: ['🍓', '🍌', '🫐'], rule: 'AAB Pattern (Red, Red, Yellow…)' },
    { seq: ['🌻', '🍀', '🫐', '🌻', '🍀'], answer: '🫐', choices: ['🌻', '🍀', '🫐'], rule: 'ABC Pattern (Sun, Clover, Berry…)' },
  ];
  const patList = variant === 'age4-dice-aab' ? PATTERNS_A4 : PATTERNS_A3;
  const [patIdx, setPatIdx] = useState(0);
  const [patMsg, setPatMsg] = useState('What comes next in our garden caterpillar?');

  // ---- AGE 5: FIVE & TEN FRAME ----
  const [frameSize, setFrameSize] = useState<5 | 10>(5);
  const [targetNum, setTargetNum] = useState(3);
  const [filled, setFilled] = useState<boolean[]>(Array(10).fill(false));
  const [frameMsg, setFrameMsg] = useState('Tap boxes to place 3 red apples in the Five-Frame!');

  // ---- AGES 6-7: SPATIAL ARRAY ORCHARD ----
  const ARRAY_CHALLENGES = [
    { rows: 2, cols: 4, story: 'Plant 2 rows with 4 berry bushes in each row!' },
    { rows: 3, cols: 3, story: 'Plant a 3 × 3 square berry patch!' },
    { rows: 3, cols: 4, story: 'Plant 3 rows with 4 bushes each — how many in total?' },
  ];
  const [arrIdx, setArrIdx] = useState(0);
  const [arrRows, setArrRows] = useState(2);
  const [arrCols, setArrCols] = useState(2);

  // ---- AGES 8-9: FRACTION BAKERY ----
  const FRAC_CHALLENGES = [
    { targetNum: 1, targetDen: 2, denom: 4, label: 'Order: Shade 1/2 of this 4-slice berry pie! (Equivalent to ?/4)' },
    { targetNum: 3, targetDen: 4, denom: 8, label: 'Order: Shade 3/4 of this 8-slice apple pie! (Equivalent to ?/8)' },
    { targetNum: 1, targetDen: 3, denom: 6, label: 'Order: Shade 1/3 of this 6-slice honey tart! (Equivalent to ?/6)' },
  ];
  const [fracIdx, setFracIdx] = useState(0);
  const [shadedSlices, setShadedSlices] = useState<boolean[]>(Array(8).fill(false));

  // ---- AGES 10-12: PROBABILITY & RATIO LAB ----
  const [redMarbles, setRedMarbles] = useState(3);
  const [blueMarbles, setBlueMarbles] = useState(7);
  const [trialsRed, setTrialsRed] = useState(0);
  const [trialsBlue, setTrialsBlue] = useState(0);
  const [lastDraw, setLastDraw] = useState<'red' | 'blue' | null>(null);

  useEffect(() => {
    if (variant === 'age2-big-small') {
      speak(A2_ROUNDS[a2Idx % A2_ROUNDS.length].prompt);
    }
  }, [variant, a2Idx]);

  const startFlash = () => {
    const next = Math.floor(Math.random() * maxDot) + 1;
    setDotCount(next);
    setDotsVisible(true);
    setSubMsg('Quick peek with your eyes…');
    setTimeout(() => {
      setDotsVisible(false);
      setSubMsg('How many berries did you see? Tap the number!');
    }, 1150);
  };

  // === VARIANT: AGE 2 ===
  if (variant === 'age2-big-small') {
    const round = A2_ROUNDS[a2Idx % A2_ROUNDS.length];
    const pick = (ok: boolean, label: string) => {
      if (ok) {
        playCelebration();
        const msg = `Yay! You found the ${label}!`;
        setA2Msg(msg);
        speak(msg);
        onComplete();
        setTimeout(() => {
          const next = (a2Idx + 1) % A2_ROUNDS.length;
          setA2Idx(next);
          setA2Msg(A2_ROUNDS[next].prompt);
        }, 1450);
      } else {
        playGentleNudge();
        const msg = `Ooh, that’s ${label}! Try tapping the other one!`;
        setA2Msg(msg);
        speak(msg);
      }
    };

    return (
      <div className="space-y-5">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5 text-center">
          <p className="font-display text-2xl font-bold text-[#1F3528] sm:text-3xl">{a2Msg}</p>
        </div>
        <div className="grid grid-cols-2 gap-5">
          {[round.left, round.right].map((item, idx) => (
            <button
              key={idx}
              type="button"
              onPointerDown={() => pick(item.ok, item.label)}
              className="story-card story-card-interactive flex min-h-[210px] flex-col items-center justify-center rounded-[32px] p-6"
            >
              <span className={item.size}>{item.emoji}</span>
              <span className="mt-4 font-display text-xl font-bold text-[#3B5243]">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // === VARIANT: AGE 3 & AGE 4 SUBITIZE + PATTERNS ===
  if (variant === 'age3-subitize-ab' || variant === 'age4-dice-aab') {
    const curPat = patList[patIdx % patList.length];
    const dicePositions: Record<number, Array<[number, number]>> = {
      1: [[50, 50]],
      2: [[30, 35], [70, 65]],
      3: [[28, 30], [50, 50], [72, 70]],
      4: [[30, 30], [70, 30], [30, 70], [70, 70]],
    };

    return (
      <div className="space-y-5">
        <div className="flex gap-2">
          <button
            type="button"
            onPointerDown={() => {
              playTapPop();
              setPeekTab('subitize');
            }}
            className={`tactile-btn rounded-2xl px-5 py-3 text-base font-bold ${
              peekTab === 'subitize' ? 'bg-[#3B82A6] text-white' : 'bg-[#F5EFE1] text-[#1F3528]'
            }`}
          >
            👀 Quick-Peek Subitize (1–{maxDot})
          </button>
          <button
            type="button"
            onPointerDown={() => {
              playTapPop();
              setPeekTab('pattern');
            }}
            className={`tactile-btn rounded-2xl px-5 py-3 text-base font-bold ${
              peekTab === 'pattern' ? 'bg-[#2F6F4E] text-white' : 'bg-[#F5EFE1] text-[#1F3528]'
            }`}
          >
            🐛 Pattern Caterpillar
          </button>
        </div>

        {peekTab === 'subitize' ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
              <p className="font-display text-xl font-bold text-[#1F3528]">{subMsg}</p>
              <button
                type="button"
                onPointerDown={startFlash}
                className="tactile-btn inline-flex items-center gap-2 rounded-2xl bg-[#E9A825] px-5 py-3 text-base font-bold text-[#1F3528]"
              >
                <Eye className="h-5 w-5" /> Flash New Peek!
              </button>
            </div>

            <div className="relative mx-auto flex h-56 w-56 items-center justify-center rounded-[32px] border-[3px] border-[#BDDCEB] bg-[#FFFDF8] shadow-inner">
              {dotsVisible ? (
                dicePositions[dotCount].map(([x, y], i) => (
                  <span
                    key={i}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 text-5xl animate-soft-pop"
                  >
                    🍓
                  </span>
                ))
              ) : (
                <span className="font-display text-4xl font-bold text-[#8FA8B8]">?</span>
              )}
            </div>

            <div className="flex justify-center gap-4">
              {Array.from({ length: maxDot }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onPointerDown={() => {
                    if (num === dotCount) {
                      playCelebration();
                      setDotsVisible(true);
                      setSubMsg(`Spot on! Your eyes saw ${num} berries instantly!`);
                      speak(`Yes! ${num} berries!`);
                      setSubWins((w) => {
                        const n = w + 1;
                        if (n >= 2) onComplete();
                        return n;
                      });
                    } else {
                      playGentleNudge();
                      setDotsVisible(true);
                      setSubMsg(`Let's peek again together — count them: ${dotCount}!`);
                    }
                  }}
                  className="tactile-btn h-20 w-20 rounded-3xl border-2 border-[#BDDCEB] bg-[#ECF5F9] font-display text-4xl font-bold text-[#1F3528] hover:bg-[#D8EDF7]"
                >
                  {num}
                </button>
              ))}
            </div>
            {subWins > 0 && (
              <p className="text-center text-sm font-bold text-[#2F6F4E]">
                Quick-Eye Rounds Mastered: {subWins} ✨
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-5">
            <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
              <p className="font-display text-xl font-bold text-[#1F3528]">{patMsg}</p>
              <p className="text-sm font-semibold text-[#526B5C]">{curPat.rule}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 rounded-3xl bg-[#EBF5EE] p-6">
              {curPat.seq.map((sym, i) => (
                <div key={i} className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#A9D4B0] bg-white text-4xl shadow-sm">
                  {sym}
                </div>
              ))}
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-[#2F6F4E] bg-[#FDF9F0] font-display text-3xl font-bold text-[#2F6F4E]">
                ?
              </div>
            </div>
            <div className="flex justify-center gap-4">
              {curPat.choices.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onPointerDown={() => {
                    if (ch === curPat.answer) {
                      playCelebration();
                      setPatMsg(`Yes! ${ch} completes the pattern unit!`);
                      speak('Yay! You finished the pattern!');
                      onComplete();
                      setTimeout(() => {
                        setPatIdx((i) => (i + 1) % patList.length);
                        setPatMsg('Ready for the next garden pattern?');
                      }, 1400);
                    } else {
                      playGentleNudge();
                      setPatMsg('Say the pattern out loud with your finger to hear what comes next!');
                    }
                  }}
                  className="tactile-btn h-20 w-24 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] text-4xl"
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // === VARIANT: AGE 5 FIVE/TEN FRAME ===
  if (variant === 'age5-ten-frame') {
    const activeFilled = filled.slice(0, frameSize).filter(Boolean).length;
    const remaining = frameSize - activeFilled;

    const toggleBox = (idx: number) => {
      playTapPop();
      setFilled((prev) => {
        const next = [...prev];
        next[idx] = !next[idx];
        const count = next.slice(0, frameSize).filter(Boolean).length;
        if (count === targetNum) {
          playCelebration();
          setFrameMsg(
            `Awesome! ${count} apples + ${frameSize - count} empty spaces = ${frameSize}!`
          );
          onComplete();
        } else {
          setFrameMsg(`You have ${count} apples. Can you show ${targetNum}?`);
        }
        return next;
      });
    };

    const nextTarget = (size: 5 | 10) => {
      setFrameSize(size);
      const t = Math.floor(Math.random() * (size - 1)) + 1;
      setTargetNum(t);
      setFilled(Array(10).fill(false));
      setFrameMsg(`Show ${t} apples inside the ${size}-Frame — notice how many empty boxes remain!`);
    };

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button
              type="button"
              onPointerDown={() => nextTarget(5)}
              className={`tactile-btn rounded-2xl px-4 py-2.5 text-sm font-bold ${
                frameSize === 5 ? 'bg-[#2F6F4E] text-white' : 'bg-[#F5EFE1] text-[#1F3528]'
              }`}
            >
              Five-Frame (to 5)
            </button>
            <button
              type="button"
              onPointerDown={() => nextTarget(10)}
              className={`tactile-btn rounded-2xl px-4 py-2.5 text-sm font-bold ${
                frameSize === 10 ? 'bg-[#3B82A6] text-white' : 'bg-[#F5EFE1] text-[#1F3528]'
              }`}
            >
              Ten-Frame (to 10)
            </button>
          </div>
          <button
            type="button"
            onPointerDown={() => nextTarget(frameSize)}
            className="tactile-btn inline-flex items-center gap-1.5 rounded-2xl bg-[#E9A825] px-4 py-2.5 text-sm font-bold text-[#1F3528]"
          >
            <RefreshCw className="h-4 w-4" /> New Number
          </button>
        </div>

        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4 text-center">
          <p className="font-display text-2xl font-bold text-[#1F3528]">{frameMsg}</p>
        </div>

        <div className="mx-auto grid max-w-lg grid-cols-5 gap-3 rounded-3xl border-[3px] border-[#C9BC9C] bg-[#F7F1E3] p-5">
          {Array.from({ length: frameSize }, (_, idx) => (
            <button
              key={idx}
              type="button"
              onPointerDown={() => toggleBox(idx)}
              className={`flex h-20 items-center justify-center rounded-2xl border-2 text-4xl transition ${
                filled[idx]
                  ? 'border-[#D96B43] bg-[#FDF1EB] scale-105'
                  : 'border-[#D8CCB4] bg-[#FFFDF8] hover:border-[#2F6F4E]'
              }`}
            >
              {filled[idx] ? '🍎' : ''}
            </button>
          ))}
        </div>

        <div className="flex justify-center gap-6 text-center font-display text-lg font-bold">
          <span className="rounded-2xl bg-[#FDF1EB] px-4 py-2 text-[#D96B43]">🍎 {activeFilled} Apples</span>
          <span className="rounded-2xl bg-[#ECF5F9] px-4 py-2 text-[#3B82A6]">⬜ {remaining} Empty</span>
          <span className="rounded-2xl bg-[#EBF5EE] px-4 py-2 text-[#2F6F4E]">
            {activeFilled} + {remaining} = {frameSize}
          </span>
        </div>
      </div>
    );
  }

  // === VARIANT: AGES 6-7 SPATIAL ARRAY ORCHARD ===
  if (variant === 'age67-arrays') {
    const ch = ARRAY_CHALLENGES[arrIdx % ARRAY_CHALLENGES.length];
    const matched = (arrRows === ch.rows && arrCols === ch.cols) || (arrRows === ch.cols && arrCols === ch.rows);

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
          <div>
            <p className="font-display text-xl font-bold text-[#1F3528]">{ch.story}</p>
            <p className="text-sm text-[#4D6656]">
              Current patch: <strong>{arrRows} rows × {arrCols} columns = {arrRows * arrCols} bushes</strong>
            </p>
          </div>
          {matched && (
            <button
              type="button"
              onPointerDown={() => {
                playCelebration();
                onComplete();
                setArrIdx((i) => (i + 1) % ARRAY_CHALLENGES.length);
              }}
              className="tactile-btn inline-flex items-center gap-2 rounded-2xl bg-[#2F6F4E] px-5 py-3 text-sm font-bold text-white"
            >
              <Sparkles className="h-4 w-4" /> Match! Next Orchard →
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
            <label className="font-display text-lg font-bold text-[#1F3528]">Rows: {arrRows}</label>
            <div className="mt-2 flex gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onPointerDown={() => {
                    playTapPop();
                    setArrRows(n);
                    if ((n === ch.rows && arrCols === ch.cols) || (n === ch.cols && arrCols === ch.rows)) {
                      playCelebration();
                      onComplete();
                    }
                  }}
                  className={`tactile-btn flex-1 rounded-xl py-2 font-display text-xl font-bold ${
                    arrRows === n ? 'bg-[#3B82A6] text-white' : 'bg-[#F5EFE1] text-[#1F3528]'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
            <label className="font-display text-lg font-bold text-[#1F3528]">Columns: {arrCols}</label>
            <div className="mt-2 flex gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onPointerDown={() => {
                    playTapPop();
                    setArrCols(n);
                    if ((arrRows === ch.rows && n === ch.cols) || (arrRows === ch.cols && n === ch.rows)) {
                      playCelebration();
                      onComplete();
                    }
                  }}
                  className={`tactile-btn flex-1 rounded-xl py-2 font-display text-xl font-bold ${
                    arrCols === n ? 'bg-[#2F6F4E] text-white' : 'bg-[#F5EFE1] text-[#1F3528]'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 rounded-3xl border-2 border-[#B9DCC4] bg-[#EBF5EE] p-6">
          {Array.from({ length: arrRows }, (_, r) => (
            <div key={r} className="flex gap-3">
              {Array.from({ length: arrCols }, (__, c) => (
                <div
                  key={c}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#8EC29C] bg-white text-3xl shadow-sm animate-soft-pop"
                >
                  🫐
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // === VARIANT: AGES 8-9 FRACTION BAKERY ===
  if (variant === 'age89-fractions') {
    const ch = FRAC_CHALLENGES[fracIdx % FRAC_CHALLENGES.length];
    const activeCount = shadedSlices.slice(0, ch.denom).filter(Boolean).length;
    const isEquivalent = activeCount * ch.targetDen === ch.targetNum * ch.denom;

    const describeSlice = (index: number, total: number) => {
      const startAngle = (index / total) * 2 * Math.PI - Math.PI / 2;
      const endAngle = ((index + 1) / total) * 2 * Math.PI - Math.PI / 2;
      const r = 90;
      const cx = 100;
      const cy = 100;
      const x1 = cx + r * Math.cos(startAngle);
      const y1 = cy + r * Math.sin(startAngle);
      const x2 = cx + r * Math.cos(endAngle);
      const y2 = cy + r * Math.sin(endAngle);
      return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`;
    };

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
          <div>
            <p className="font-display text-xl font-bold text-[#1F3528]">{ch.label}</p>
            <p className="text-sm font-semibold text-[#4D6656]">
              Shaded now: <strong>{activeCount}/{ch.denom}</strong> ({Math.round((activeCount / ch.denom) * 100)}%)
            </p>
          </div>
          {isEquivalent && (
            <button
              type="button"
              onPointerDown={() => {
                playCelebration();
                onComplete();
                setFracIdx((i) => (i + 1) % FRAC_CHALLENGES.length);
                setShadedSlices(Array(8).fill(false));
              }}
              className="tactile-btn rounded-2xl bg-[#2F6F4E] px-5 py-3 text-sm font-bold text-white"
            >
              🎉 Exact Match ({activeCount}/{ch.denom} = {ch.targetNum}/{ch.targetDen})! Next Pie →
            </button>
          )}
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-around">
          <svg viewBox="0 0 200 200" className="h-60 w-60 cursor-pointer drop-shadow-md">
            <circle cx="100" cy="100" r="95" fill="#E3C391" stroke="#B6864C" strokeWidth="4" />
            {Array.from({ length: ch.denom }, (_, i) => (
              <path
                key={i}
                d={describeSlice(i, ch.denom)}
                fill={shadedSlices[i] ? '#D96B43' : '#FDF9F0'}
                stroke="#8A5E35"
                strokeWidth="2.5"
                onPointerDown={() => {
                  playTapPop();
                  setShadedSlices((prev) => {
                    const next = [...prev];
                    next[i] = !next[i];
                    const cnt = next.slice(0, ch.denom).filter(Boolean).length;
                    if (cnt * ch.targetDen === ch.targetNum * ch.denom) {
                      playCelebration();
                      onComplete();
                    }
                    return next;
                  });
                }}
              />
            ))}
          </svg>

          <div className="max-w-xs space-y-2 rounded-3xl border-2 border-[#E4D9C0] bg-[#FDF5E6] p-5">
            <h5 className="font-display text-lg font-bold text-[#1F3528]">🥧 Kitchen Scaling Tip</h5>
            <p className="text-sm text-[#455F4F]">
              Tap individual slices to add berry filling! Notice how cutting a pie into twice as many slices means you need twice as many pieces to cover the exact same share!
            </p>
            <p className="text-sm font-bold text-[#C7821B]">
              Target Fraction: {ch.targetNum}/{ch.targetDen}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // === VARIANT: AGES 10-12 PROBABILITY & RATIO LAB ===
  const totalMarbles = redMarbles + blueMarbles;
  const theoRedPct = Math.round((redMarbles / totalMarbles) * 100);
  const totalTrials = trialsRed + trialsBlue;
  const empRedPct = totalTrials > 0 ? Math.round((trialsRed / totalTrials) * 100) : 0;

  const runTrials = (count: number) => {
    playTapPop();
    let r = 0;
    let b = 0;
    let last: 'red' | 'blue' = 'red';
    for (let i = 0; i < count; i++) {
      if (Math.random() < redMarbles / totalMarbles) {
        r++;
        last = 'red';
      } else {
        b++;
        last = 'blue';
      }
    }
    setTrialsRed((x) => x + r);
    setTrialsBlue((x) => x + b);
    setLastDraw(last);
    if (totalTrials + count >= 20) {
      playCelebration();
      onComplete();
    }
  };

  return (
    <div className="space-y-5">
      <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
        <h4 className="font-display text-xl font-bold text-[#1F3528]">
          🧪 Probability &amp; Ratio Lab — Theoretical Math vs. Real Luck!
        </h4>
        <p className="mt-1 text-sm text-[#4D6656]">
          Adjust the Red : Blue marble ratio in the bag, then draw 1 marble vs. 50 marbles to discover the Law of Large Numbers!
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-4 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
          <div>
            <label className="flex justify-between font-bold text-[#D96B43]">
              <span>🔴 Terracotta Marbles</span>
              <span>{redMarbles}</span>
            </label>
            <input
              type="range"
              min={1}
              max={10}
              value={redMarbles}
              onChange={(e) => {
                setRedMarbles(Number(e.target.value));
                setTrialsRed(0);
                setTrialsBlue(0);
              }}
              className="mt-1 w-full accent-[#D96B43]"
            />
          </div>
          <div>
            <label className="flex justify-between font-bold text-[#3B82A6]">
              <span>🔵 Pond Blue Marbles</span>
              <span>{blueMarbles}</span>
            </label>
            <input
              type="range"
              min={1}
              max={10}
              value={blueMarbles}
              onChange={(e) => {
                setBlueMarbles(Number(e.target.value));
                setTrialsRed(0);
                setTrialsBlue(0);
              }}
              className="mt-1 w-full accent-[#3B82A6]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-2xl bg-[#F5EFE1] p-3">
            {Array.from({ length: redMarbles }).map((_, i) => (
              <span key={`r${i}`} className="h-6 w-6 rounded-full bg-[#D96B43] shadow-inner" />
            ))}
            {Array.from({ length: blueMarbles }).map((_, i) => (
              <span key={`b${i}`} className="h-6 w-6 rounded-full bg-[#3B82A6] shadow-inner" />
            ))}
          </div>

          <p className="text-sm font-bold text-[#1F3528]">
            Ratio: {redMarbles}:{blueMarbles} • Theoretical Odds of Red:{' '}
            <span className="text-[#D96B43]">{redMarbles}/{totalMarbles} ({theoRedPct}%)</span>
          </p>
        </div>

        <div className="flex flex-col justify-between space-y-4 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onPointerDown={() => runTrials(1)}
              className="tactile-btn inline-flex items-center gap-1.5 rounded-2xl bg-[#3B82A6] px-4 py-2.5 text-sm font-bold text-white"
            >
              <Play className="h-4 w-4" /> Draw 1
            </button>
            <button
              type="button"
              onPointerDown={() => runTrials(10)}
              className="tactile-btn rounded-2xl bg-[#2F6F4E] px-4 py-2.5 text-sm font-bold text-white"
            >
              Draw 10
            </button>
            <button
              type="button"
              onPointerDown={() => runTrials(50)}
              className="tactile-btn rounded-2xl bg-[#D96B43] px-4 py-2.5 text-sm font-bold text-white"
            >
              Draw 50!
            </button>
            <button
              type="button"
              onPointerDown={() => {
                setTrialsRed(0);
                setTrialsBlue(0);
                setLastDraw(null);
              }}
              className="tactile-btn rounded-2xl bg-[#F5EFE1] px-3 py-2.5 text-sm font-bold text-[#1F3528]"
            >
              Reset
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm font-bold">
              <span>Total Draws: {totalTrials}</span>
              {lastDraw && (
                <span>Last Pick: {lastDraw === 'red' ? '🔴 Red' : '🔵 Blue'}</span>
              )}
            </div>
            <div>
              <div className="mb-1 flex justify-between text-xs font-bold">
                <span>Theoretical Red: {theoRedPct}%</span>
                <span>Observed Red: {empRedPct}% ({trialsRed}/{totalTrials})</span>
              </div>
              <div className="h-5 overflow-hidden rounded-full bg-[#DCEBF3]">
                <div
                  style={{ width: `${empRedPct}%` }}
                  className="h-full bg-[#D96B43] transition-all duration-300"
                />
              </div>
            </div>
            <p className="text-xs text-[#4D6656]">
              {totalTrials < 10
                ? 'Notice how small sample sizes wobble wildly! Try running 50+ draws.'
                : Math.abs(empRedPct - theoRedPct) <= 8
                  ? '✨ Law of Large Numbers in action! Your observed data converged close to the math prediction!'
                  : 'Keep sampling — watch the observed percentage drift closer to the theoretical ratio!'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
