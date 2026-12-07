import React, { useState, useEffect, useRef } from 'react';
import { Bell, Play, Sparkles, RotateCcw } from 'lucide-react';
import { playCelebration, playGentleNudge, playTapPop, playTone, playWoodDrum, speak } from '../../utils/sound';

interface Props {
  variant: string;
  onComplete: () => void;
}

export const BrainBossGame: React.FC<Props> = ({ variant, onComplete }) => {
  // === AGE 2 LATE (30-36m): TWO-STEP HELPER QUEST (CDC 30m!) ===
  const TWO_STEPS = [
    { prompt: 'Step 1: Tap the RED APPLE 🍎, then Step 2: Tap the BASKET 🧺!', seq: ['🍎', '🧺'] },
    { prompt: 'Step 1: Tap the YELLOW DUCK 🦆, then Step 2: Tap the WATER 💧!', seq: ['🦆', '💧'] },
    { prompt: 'Step 1: Tap the BLUE SOCK 🧦, then Step 2: Tap the HAMPER 🧺!', seq: ['🧦', '🧺'] },
  ];
  const [tsIdx, setTsIdx] = useState(0);
  const [tsStep, setTsStep] = useState(0);
  const [tsMsg, setTsMsg] = useState(TWO_STEPS[0].prompt);

  // === AGES 13-14: DEEP-WORK & SPACED-RECALL ARCHITECT ===
  const STUDY_CASES = [
    {
      q: 'You have a Biology exam in 7 days. Research (Dunlosky meta-analysis) shows which plan produces ~2× stronger retention?',
      choices: [
        { label: 'Three 20-min Active Recall + Spaced-Repetition sessions (Days 1, 3, 6) with phone in another room', ok: true, why: 'Spot on! Retrieving from memory + spacing over days forces deep synaptic consolidation!' },
        { label: 'Re-reading and highlighting the chapter 4 times straight the night before while checking texts', ok: false, why: 'Passive re-reading creates an "illusion of fluency" while multitasking splits working memory!' },
      ],
    },
    {
      q: 'You feel overwhelmed starting a big 2-week history project. What unlocks momentum fastest?',
      choices: [
        { label: 'Wait until the night before for "adrenaline motivation"', ok: false, why: 'Stress spikes narrow creativity and sabotage sleep consolidation!' },
        { label: 'Shrink Step 1 to a tiny 5-minute action (open doc + list 3 questions) & set a 20-min timer', ok: true, why: 'Yes! Lowering activation energy bypasses procrastination cleanly.' },
      ],
    },
  ];
  const [studyIdx, setStudyIdx] = useState(0);
  const [studyMsg, setStudyMsg] = useState('Choose the neuroscience-backed study strategy:');

  // === AGE 2: FREEZE DANCE ===
  const [freezeState, setFreezeState] = useState<'go' | 'freeze'>('go');
  const [drumHits, setDrumHits] = useState(0);
  const [goodFreezes, setGoodFreezes] = useState(0);
  const [freezeMsg, setFreezeMsg] = useState('SUNNY GO! Tap the big drum & dance!');
  const [freezeActive, setFreezeActive] = useState(false);

  // === AGE 3: SWITCHEROO COLOR -> SIZE ===
  const CRITTERS = [
    { id: 1, emoji: '🐞', color: 'red', size: 'small', label: 'Small Red Ladybug' },
    { id: 2, emoji: '🦀', color: 'red', size: 'big', label: 'Big Red Crab' },
    { id: 3, emoji: '🐳', color: 'blue', size: 'big', label: 'Big Blue Whale' },
    { id: 4, emoji: '🦋', color: 'blue', size: 'small', label: 'Small Blue Butterfly' },
  ];
  const [sortRule, setSortRule] = useState<'color' | 'size'>('color');
  const [critterIdx, setCritterIdx] = useState(0);
  const [switchScore, setSwitchScore] = useState(0);
  const [switchMsg, setSwitchMsg] = useState('Rule 1: Sort by COLOR (Red basket vs. Blue basket)!');

  // === AGE 4: PIP SAYS ===
  const PIP_PROMPTS = [
    { pipSays: true, action: 'Tap the Sun!', target: '☀️' },
    { pipSays: false, action: 'Touch the Frog!', target: '🐸' },
    { pipSays: true, action: 'Tap the Star!', target: '⭐' },
    { pipSays: false, action: 'Tap the Drum!', target: '🥁' },
    { pipSays: true, action: 'Tap the Frog!', target: '🐸' },
  ];
  const [pipIdx, setPipIdx] = useState(0);
  const [pipScore, setPipScore] = useState(0);
  const [pipMsg, setPipMsg] = useState('Listen closely! ONLY tap if the card starts with "Pip Says!" Otherwise tap "Hold Still!"');

  // === AGE 5: LILY PAD MEMORY PATH ===
  const PADS = [
    { id: 0, label: 'Moss', color: '#2F6F4E', freq: 523.25 },
    { id: 1, label: 'Honey', color: '#E9A825', freq: 659.25 },
    { id: 2, label: 'Pond', color: '#3B82A6', freq: 783.99 },
    { id: 3, label: 'Berry', color: '#D96B43', freq: 880.0 },
  ];
  const [memSeq, setMemSeq] = useState<number[]>([0, 2]);
  const [memLit, setMemLit] = useState<number | null>(null);
  const [memShowing, setMemShowing] = useState(false);
  const [memInput, setMemInput] = useState<number[]>([]);
  const [memMsg, setMemMsg] = useState('Tap "Watch Lily Pads" — then hop across in the exact same order!');

  // === AGES 6-7: OPPOSITE DAY ===
  const OPPOSITES = [
    { show: '☀️ SUN (Day)', correct: '🌙 MOON', choices: ['☀️ SUN', '🌙 MOON'] },
    { show: '⬆️ UP Arrow', correct: '⬇️ DOWN', choices: ['⬆️ UP', '⬇️ DOWN'] },
    { show: '🔥 HOT Flame', correct: '❄️ COLD', choices: ['🔥 HOT', '❄️ COLD'] },
    { show: '🐢 SLOW Turtle', correct: '🐇 FAST', choices: ['🐢 SLOW', '🐇 FAST'] },
    { show: '🌙 MOON (Night)', correct: '☀️ SUN', choices: ['☀️ SUN', '🌙 MOON'] },
  ];
  const [oppIdx, setOppIdx] = useState(0);
  const [oppScore, setOppScore] = useState(0);
  const [oppMsg, setOppMsg] = useState('Opposite Day! Tap the EXACT OPPOSITE of what you see!');

  // === AGES 8-9: DUAL-RULE TRAIL (1 -> A -> 2 -> B -> 3 -> C -> 4 -> D) ===
  const TRAIL_ORDER = ['1', 'A', '2', 'B', '3', 'C', '4', 'D'];
  const TRAIL_NODES = ['3', 'B', '1', 'D', 'A', '4', '2', 'C'];
  const [trailStep, setTrailStep] = useState(0);
  const [trailMsg, setTrailMsg] = useState('Alternate smoothly: Number → Letter → Number → Letter (1 → A → 2 → B…)');

  // === AGES 10-12: PROJECT ARCHITECT ===
  const PROJECT_TASKS = [
    { id: 'plan', label: '1. Budget & Write Ingredient List', dep: null },
    { id: 'shop', label: '2. Buy Fresh Produce & Oats', dep: 'plan' },
    { id: 'prep', label: '3. Wash, Chop & Preheat Oven', dep: 'shop' },
    { id: 'bake', label: '4. Bake & Set 25-Min Timer', dep: 'prep' },
    { id: 'serve', label: '5. Serve Warm & Clean Kitchen', dep: 'bake' },
  ];
  const [pickedOrder, setPickedOrder] = useState<string[]>([]);
  const [curveballSolved, setCurveballSolved] = useState(false);
  const [planMsg, setPlanMsg] = useState('Click the tasks in valid dependency order to run a Family Bake Night!');

  // Timer for Age 2 Freeze Dance
  const freezeTimer = useRef<number | null>(null);
  useEffect(() => {
    if (variant !== 'age2-freeze' || !freezeActive) return;
    const cycle = () => {
      setFreezeState((prev) => {
        const next = prev === 'go' ? 'freeze' : 'go';
        if (next === 'freeze') {
          playTone(392, 0.35, 'sine', 0.16);
          setFreezeMsg('🦉 SLEEPY OWL! FREEZE HANDS UP! Shhh…');
          speak('Freeze! Hands up like a statue!');
          setGoodFreezes((f) => {
            const nf = f + 1;
            if (nf >= 2) onComplete();
            return nf;
          });
        } else {
          playTone(659.25, 0.25, 'triangle', 0.16);
          setFreezeMsg('☀️ SUNNY GO! Tap the big drum & wiggle!');
          speak('Go! Dance and tap the drum!');
        }
        return next;
      });
    };
    freezeTimer.current = window.setInterval(cycle, 4200);
    return () => {
      if (freezeTimer.current) window.clearInterval(freezeTimer.current);
    };
  }, [variant, freezeActive]);

  // --- AGE 2 LATE (30-36m): TWO-STEP HELPER QUEST ---
  if (variant === 'age2-late-twostep') {
    const cur = TWO_STEPS[tsIdx % TWO_STEPS.length];
    const items = ['🍎', '🧺', '🦆', '💧', '🧦', '⭐'];
    return (
      <div className="space-y-5 text-center">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
          <span className="rounded-full bg-[#EBF5EE] px-3 py-1 text-xs font-extrabold text-[#2F6F4E]">
            Step {tsStep + 1} of 2
          </span>
          <p className="mt-2 font-display text-2xl font-bold text-[#1F3528]">{tsMsg}</p>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {items.map((icon) => (
            <button
              key={icon}
              type="button"
              onPointerDown={() => {
                if (icon === cur.seq[tsStep]) {
                  if (tsStep === 0) {
                    playTapPop();
                    setTsStep(1);
                    setTsMsg(`Great Step 1 (${icon})! Now tap Step 2: ${cur.seq[1]}!`);
                    speak(`Great! Now tap the next one!`);
                  } else {
                    playCelebration();
                    setTsMsg(`🎉 Woohoo! You followed BOTH steps (${cur.seq[0]} → ${cur.seq[1]})!`);
                    speak('Yay! You did both steps!');
                    onComplete();
                    setTimeout(() => {
                      const next = (tsIdx + 1) % TWO_STEPS.length;
                      setTsIdx(next);
                      setTsStep(0);
                      setTsMsg(TWO_STEPS[next].prompt);
                    }, 1500);
                  }
                } else {
                  playGentleNudge();
                  setTsMsg(`Look gently for ${cur.seq[tsStep]} first!`);
                }
              }}
              className="story-card story-card-interactive py-7 text-5xl rounded-3xl"
            >
              {icon}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // --- AGES 13-14: DEEP-WORK & SPACED-RECALL ARCHITECT ---
  if (variant === 'age1314-study') {
    const sc = STUDY_CASES[studyIdx % STUDY_CASES.length];
    return (
      <div className="space-y-5">
        <div className="rounded-3xl border-2 border-[#D1C3E8] bg-[#F3EFFA] p-6">
          <p className="text-xs font-extrabold uppercase text-[#7357A0]">🧠 Cognitive Science Study Lab</p>
          <h4 className="mt-2 font-display text-2xl font-bold text-[#1F3528]">{sc.q}</h4>
          <p className="mt-2 text-sm font-bold text-[#4D6656]">{studyMsg}</p>
        </div>
        <div className="space-y-3">
          {sc.choices.map((c) => (
            <button
              key={c.label}
              type="button"
              onPointerDown={() => {
                if (c.ok) {
                  playCelebration();
                  setStudyMsg(`✅ ${c.why}`);
                  onComplete();
                  setTimeout(() => setStudyIdx((i) => (i + 1) % STUDY_CASES.length), 2200);
                } else {
                  playGentleNudge();
                  setStudyMsg(`💡 ${c.why}`);
                }
              }}
              className="story-card story-card-interactive w-full rounded-2xl p-5 text-left font-bold text-[#1F3528]"
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // --- AGE 2: FREEZE DANCE ---
  if (variant === 'age2-freeze') {
    return (
      <div className="space-y-5 text-center">
        <div
          className={`rounded-[32px] border-4 p-6 transition-colors duration-500 ${
            freezeState === 'go'
              ? 'border-[#78A85A] bg-[#EBF7E6]'
              : 'border-[#8C6BB1] bg-[#F2ECF8]'
          }`}
        >
          <div className="text-7xl">{freezeState === 'go' ? '☀️' : '🦉'}</div>
          <p className="mt-3 font-display text-2xl font-bold text-[#1F3528] sm:text-3xl">{freezeMsg}</p>
          <div className="mt-4 flex justify-center gap-3">
            <button
              type="button"
              onPointerDown={() => {
                playTapPop();
                setFreezeActive((a) => !a);
                if (!freezeActive) speak('Ready, set, go! Tap the drum!');
              }}
              className="tactile-btn inline-flex items-center gap-2 rounded-2xl bg-[#2F6F4E] px-6 py-3 text-base font-bold text-white"
            >
              <Play className="h-5 w-5" /> {freezeActive ? 'Pause Automatic Switch' : 'Start Freeze-Dance!'}
            </button>
            <button
              type="button"
              onPointerDown={() => {
                const next = freezeState === 'go' ? 'freeze' : 'go';
                setFreezeState(next);
                setFreezeMsg(next === 'freeze' ? '🦉 SLEEPY OWL! FREEZE HANDS UP!' : '☀️ SUNNY GO! Tap the drum!');
                speak(next === 'freeze' ? 'Freeze!' : 'Go!');
              }}
              className="tactile-btn rounded-2xl bg-[#E9A825] px-5 py-3 text-base font-bold text-[#1F3528]"
            >
              Parent Flip Now
            </button>
          </div>
        </div>

        <button
          type="button"
          onPointerDown={() => {
            if (freezeState === 'go') {
              playWoodDrum(170 + (drumHits % 4) * 35);
              setDrumHits((h) => h + 1);
            } else {
              playGentleNudge();
              setFreezeMsg('Giggle! Owl says FREEZE — hands up high till Sun returns!');
            }
          }}
          className={`tactile-btn mx-auto flex h-44 w-full max-w-md flex-col items-center justify-center rounded-[36px] border-4 text-white transition ${
            freezeState === 'go'
              ? 'border-[#F0C86B] bg-[#D96B43]'
              : 'border-[#CBBCE2] bg-[#9B8AB4] opacity-75'
          }`}
        >
          <span className="text-6xl">🥁</span>
          <span className="mt-2 font-display text-2xl font-bold">
            {freezeState === 'go' ? `TAP DRUM! (${drumHits})` : 'FREEZE! HANDS UP!'}
          </span>
        </button>

        {goodFreezes >= 2 && (
          <p className="font-display text-lg font-bold text-[#2F6F4E]">
            ✨ Amazing Brain Brakes! Your toddler practiced stopping on cue!
          </p>
        )}
      </div>
    );
  }

  // --- AGE 3: SWITCHEROO SORTER ---
  if (variant === 'age3-rule-switch') {
    const critter = CRITTERS[critterIdx % CRITTERS.length];
    const handleBucket = (bucket: string) => {
      const ok = sortRule === 'color' ? critter.color === bucket : critter.size === bucket;
      if (ok) {
        playCelebration();
        const nextScore = switchScore + 1;
        setSwitchScore(nextScore);
        if (nextScore === 2 && sortRule === 'color') {
          setSortRule('size');
          const msg = '🔔 SWITCHEROO! Now ignore color and sort by BIG vs. SMALL!';
          setSwitchMsg(msg);
          speak('Switcheroo! Now sort by big or small!');
        } else {
          setSwitchMsg(`Yes! ${critter.label} fits right in!`);
        }
        if (nextScore >= 4) onComplete();
        setCritterIdx((i) => (i + 1) % CRITTERS.length);
      } else {
        playGentleNudge();
        setSwitchMsg(
          sortRule === 'color'
            ? `Check the COLOR rule: is ${critter.label} Red or Blue?`
            : `Remember our SWITCHEROO rule: is ${critter.label} Big or Small?`
        );
      }
    };

    return (
      <div className="space-y-5 text-center">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4 text-left">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#7357A0]/15 px-3 py-1 text-xs font-extrabold uppercase text-[#7357A0]">
              <Bell className="h-3.5 w-3.5" /> Active Rule: {sortRule === 'color' ? 'COLOR' : 'SIZE (Switcheroo!)'}
            </span>
            <p className="mt-1 font-display text-xl font-bold text-[#1F3528]">{switchMsg}</p>
          </div>
          <button
            type="button"
            onPointerDown={() => {
              playTapPop();
              setSortRule((r) => (r === 'color' ? 'size' : 'color'));
            }}
            className="tactile-btn rounded-2xl bg-[#E9A825] px-4 py-2.5 text-sm font-bold text-[#1F3528]"
          >
            🔔 Flip Rule!
          </button>
        </div>

        <div className="mx-auto flex h-44 w-44 flex-col items-center justify-center rounded-[32px] border-2 border-[#E4D9C0] bg-[#FFFDF8] shadow-sm">
          <span className={critter.size === 'big' ? 'text-7xl' : 'text-4xl'}>{critter.emoji}</span>
          <span className="mt-2 text-sm font-bold text-[#455F4F]">{critter.label}</span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {sortRule === 'color' ? (
            <>
              <button
                type="button"
                onPointerDown={() => handleBucket('red')}
                className="tactile-btn rounded-3xl border-4 border-[#F3B9A6] bg-[#D96B43] py-6 font-display text-2xl font-bold text-white"
              >
                🔴 RED Basket
              </button>
              <button
                type="button"
                onPointerDown={() => handleBucket('blue')}
                className="tactile-btn rounded-3xl border-4 border-[#A6CFE3] bg-[#3B82A6] py-6 font-display text-2xl font-bold text-white"
              >
                🔵 BLUE Basket
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onPointerDown={() => handleBucket('big')}
                className="tactile-btn rounded-3xl border-4 border-[#B9DCC4] bg-[#2F6F4E] py-6 font-display text-2xl font-bold text-white"
              >
                🐘 BIG Basket
              </button>
              <button
                type="button"
                onPointerDown={() => handleBucket('small')}
                className="tactile-btn rounded-3xl border-4 border-[#F0D5A3] bg-[#E9A825] py-6 font-display text-2xl font-bold text-[#1F3528]"
              >
                🐜 SMALL Basket
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  // --- AGE 4: PIP SAYS ---
  if (variant === 'age4-pip-says') {
    const cur = PIP_PROMPTS[pipIdx % PIP_PROMPTS.length];
    const checkPip = (choice: string) => {
      const ok = cur.pipSays ? choice === cur.target : choice === 'HOLD';
      if (ok) {
        playCelebration();
        const next = pipScore + 1;
        setPipScore(next);
        setPipMsg(
          cur.pipSays
            ? `Great listening! Pip DID say "${cur.action}"!`
            : 'Whoa! Ninja impulse brakes! Pip did NOT say it, so holding still was right!'
        );
        if (next >= 3) onComplete();
        setTimeout(() => setPipIdx((i) => (i + 1) % PIP_PROMPTS.length), 1300);
      } else {
        playGentleNudge();
        setPipMsg(
          cur.pipSays
            ? `Look closely — Pip DID say "${cur.action}"!`
            : 'Hehe, sneaky Pip didn’t say "Pip Says!" Tap "Hold Still!" next time!'
        );
      }
    };

    return (
      <div className="space-y-5 text-center">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
          <div className="inline-block rounded-full bg-[#2F6F4E]/15 px-4 py-1 text-sm font-bold text-[#2F6F4E]">
            Round {(pipIdx % PIP_PROMPTS.length) + 1} • Score {pipScore}
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-[#1F3528]">
            {cur.pipSays ? `🌰 “Pip Says: ${cur.action}”` : `🤫 “${cur.action}”`}
          </p>
          <p className="mt-2 text-sm font-semibold text-[#4D6656]">{pipMsg}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {['☀️', '🐸', '⭐', '🥁'].map((icon) => (
            <button
              key={icon}
              type="button"
              onPointerDown={() => checkPip(icon)}
              className="tactile-btn rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] py-7 text-5xl hover:border-[#2F6F4E]"
            >
              {icon}
            </button>
          ))}
        </div>

        <button
          type="button"
          onPointerDown={() => checkPip('HOLD')}
          className="tactile-btn w-full rounded-3xl bg-[#7357A0] py-4 font-display text-2xl font-bold text-white"
        >
          ✋ Hold Still! (Pip didn’t say it!)
        </button>
      </div>
    );
  }

  // --- AGE 5: LILY PAD MEMORY PATH ---
  if (variant === 'age5-memory-path') {
    const showSequence = (seq: number[]) => {
      setMemShowing(true);
      setMemInput([]);
      setMemMsg('Watch the glowing lily pads…');
      seq.forEach((padId, i) => {
        setTimeout(() => {
          setMemLit(padId);
          playTone(PADS[padId].freq, 0.28, 'triangle', 0.16);
          setTimeout(() => setMemLit(null), 320);
        }, i * 580 + 250);
      });
      setTimeout(() => {
        setMemShowing(false);
        setMemMsg('Your turn! Tap the lily pads in the exact order!');
      }, seq.length * 580 + 400);
    };

    const tapPad = (padId: number) => {
      if (memShowing) return;
      playTone(PADS[padId].freq, 0.24, 'triangle', 0.16);
      setMemLit(padId);
      setTimeout(() => setMemLit(null), 200);
      const next = [...memInput, padId];
      if (memSeq[next.length - 1] !== padId) {
        playGentleNudge();
        setMemInput([]);
        setMemMsg('Almost! Whisper the colors quietly to help your memory, and watch again!');
        return;
      }
      setMemInput(next);
      if (next.length === memSeq.length) {
        playCelebration();
        setMemMsg(`Amazing working memory! You remembered ${memSeq.length} lily pads!`);
        if (memSeq.length >= 3) onComplete();
        const grown = [...memSeq, Math.floor(Math.random() * 4)];
        setTimeout(() => {
          setMemSeq(grown.length > 5 ? [0, 2, 1] : grown);
          showSequence(grown.length > 5 ? [0, 2, 1] : grown);
        }, 1200);
      }
    };

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
          <p className="font-display text-xl font-bold text-[#1F3528]">{memMsg}</p>
          <button
            type="button"
            onPointerDown={() => showSequence(memSeq)}
            disabled={memShowing}
            className="tactile-btn rounded-2xl bg-[#2F6F4E] px-5 py-3 text-sm font-bold text-white disabled:opacity-60"
          >
            🪷 Watch {memSeq.length} Lily Pads
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4 rounded-[32px] bg-[#DCEFF6] p-6">
          {PADS.map((p) => (
            <button
              key={p.id}
              type="button"
              onPointerDown={() => tapPad(p.id)}
              style={{ backgroundColor: p.color }}
              className={`tactile-btn flex h-32 flex-col items-center justify-center rounded-full border-4 border-white/70 font-display text-2xl font-bold text-white transition ${
                memLit === p.id ? 'scale-105 ring-4 ring-[#FFFDF8] brightness-125' : ''
              }`}
            >
              🪷 {p.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // --- AGES 6-7: OPPOSITE DAY ---
  if (variant === 'age67-opposite') {
    const cur = OPPOSITES[oppIdx % OPPOSITES.length];
    return (
      <div className="space-y-5 text-center">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-6">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#7357A0]">Override Your Autopilot!</p>
          <p className="mt-2 font-display text-4xl font-bold text-[#1F3528]">{cur.show}</p>
          <p className="mt-2 text-sm font-semibold text-[#4D6656]">{oppMsg}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {cur.choices.map((c) => (
            <button
              key={c}
              type="button"
              onPointerDown={() => {
                if (c === cur.correct) {
                  playCelebration();
                  const ns = oppScore + 1;
                  setOppScore(ns);
                  setOppMsg(`Yes! Brain Boss victory (${ns} streak)!`);
                  if (ns >= 3) onComplete();
                  setOppIdx((i) => (i + 1) % OPPOSITES.length);
                } else {
                  playGentleNudge();
                  setOppMsg('Aha, autopilot caught you! Tap the OPPOSITE one!');
                }
              }}
              className="tactile-btn rounded-3xl border-2 border-[#D1C3E8] bg-[#F3EFFA] py-8 font-display text-3xl font-bold text-[#1F3528]"
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // --- AGES 8-9: DUAL-RULE TRAIL ---
  if (variant === 'age89-dual-trail') {
    const expected = TRAIL_ORDER[trailStep];
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
          <div>
            <p className="font-display text-xl font-bold text-[#1F3528]">{trailMsg}</p>
            <p className="text-sm font-bold text-[#7357A0]">
              Progress: {TRAIL_ORDER.slice(0, trailStep).join(' → ') || 'Start at 1!'}
            </p>
          </div>
          <button
            type="button"
            onPointerDown={() => {
              setTrailStep(0);
              setTrailMsg('Fresh start! Alternate 1 → A → 2 → B → 3 → C → 4 → D');
            }}
            className="tactile-btn inline-flex items-center gap-1.5 rounded-2xl bg-[#F5EFE1] px-4 py-2 text-sm font-bold"
          >
            <RotateCcw className="h-4 w-4" /> Reset Trail
          </button>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {TRAIL_NODES.map((node) => {
            const done = TRAIL_ORDER.indexOf(node) < trailStep;
            return (
              <button
                key={node}
                type="button"
                disabled={done}
                onPointerDown={() => {
                  if (node === expected) {
                    playTapPop();
                    const next = trailStep + 1;
                    setTrailStep(next);
                    if (next === TRAIL_ORDER.length) {
                      playCelebration();
                      setTrailMsg('✨ Smooth dual-rule shifting! You completed 1→A→2→B→3→C→4→D!');
                      onComplete();
                    } else {
                      setTrailMsg(`Nice! Next up: switch to ${Number.isNaN(Number(TRAIL_ORDER[next])) ? 'a LETTER' : 'a NUMBER'}!`);
                    }
                  } else {
                    playGentleNudge();
                    setTrailMsg(`Pause & check your alternating rule! We need ${expected} next.`);
                  }
                }}
                className={`tactile-btn h-24 rounded-3xl border-[3px] font-display text-4xl font-bold transition ${
                  done
                    ? 'border-[#B9DCC4] bg-[#EBF5EE] text-[#2F6F4E] opacity-70'
                    : 'border-[#D1C3E8] bg-[#FFFDF8] text-[#1F3528] hover:border-[#7357A0]'
                }`}
              >
                {done ? `✓ ${node}` : node}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // --- AGES 10-12: PROJECT ARCHITECT ---
  const allPlanned = pickedOrder.length === PROJECT_TASKS.length;
  return (
    <div className="space-y-5">
      <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
        <p className="font-display text-xl font-bold text-[#1F3528]">{planMsg}</p>
        <p className="text-sm text-[#4D6656]">
          Steps locked in: {pickedOrder.length} / {PROJECT_TASKS.length}
        </p>
      </div>

      {!allPlanned ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[PROJECT_TASKS[2], PROJECT_TASKS[0], PROJECT_TASKS[4], PROJECT_TASKS[1], PROJECT_TASKS[3]].map((task) => {
            const done = pickedOrder.includes(task.id);
            return (
              <button
                key={task.id}
                type="button"
                disabled={done}
                onPointerDown={() => {
                  if (task.dep === null || pickedOrder.includes(task.dep)) {
                    playTapPop();
                    const next = [...pickedOrder, task.id];
                    setPickedOrder(next);
                    if (next.length === PROJECT_TASKS.length) {
                      playCelebration();
                      setPlanMsg('Awesome dependency sequence! Wait — a real-life CURVEBALL just arrived!');
                    } else {
                      setPlanMsg(`Great! "${task.label}" fits cleanly in sequence.`);
                    }
                  } else {
                    playGentleNudge();
                    setPlanMsg(`Wait! What prerequisite must happen BEFORE "${task.label}"?`);
                  }
                }}
                className={`tactile-btn rounded-2xl border-2 p-4 text-left font-bold transition ${
                  done
                    ? 'border-[#B9DCC4] bg-[#EBF5EE] text-[#2F6F4E]'
                    : 'border-[#E4D9C0] bg-[#FFFDF8] text-[#1F3528] hover:border-[#7357A0]'
                }`}
              >
                {done ? '✅ ' : '⬜ '}
                {task.label.replace(/^\d+\.\s/, '')}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4 rounded-3xl border-2 border-[#F0D5A3] bg-[#FDF5E6] p-5">
          <h4 className="font-display text-xl font-bold text-[#1F3528]">
            ⚡ Real-World Curveball: The store is out of apples, and guests arrive in 40 minutes!
          </h4>
          <p className="text-sm text-[#455F4F]">How does a resilient Project Architect adapt?</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { label: 'Give up & cancel Bake Night', ok: false },
              { label: 'Swap to pears or berries on hand & start preheating now!', ok: true },
              { label: 'Drive to 4 distant stores and miss dinner time', ok: false },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onPointerDown={() => {
                  if (opt.ok) {
                    playCelebration();
                    setCurveballSolved(true);
                    onComplete();
                  } else {
                    playGentleNudge();
                  }
                }}
                className="tactile-btn rounded-2xl border-2 border-[#E4D9C0] bg-white p-4 text-left text-sm font-bold text-[#1F3528] hover:border-[#2F6F4E]"
              >
                {opt.label}
              </button>
            ))}
          </div>
          {curveballSolved && (
            <p className="flex items-center gap-2 font-display text-lg font-bold text-[#2F6F4E]">
              <Sparkles className="h-5 w-5" /> Flexible, calm planning! Adapting constraints is master-level executive function!
            </p>
          )}
        </div>
      )}
    </div>
  );
};
