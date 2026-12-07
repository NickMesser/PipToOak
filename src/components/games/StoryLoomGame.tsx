import React, { useState } from 'react';
import { Volume2, Sparkles } from 'lucide-react';
import { playCelebration, playGentleNudge, playTapPop, speak } from '../../utils/sound';

interface Props {
  variant: string;
  onComplete: () => void;
}

export const StoryLoomGame: React.FC<Props> = ({ variant, onComplete }) => {
  // === AGE 3: WHO / WHAT / WHERE COTTAGE ===
  const A3_SCENES = [
    {
      scene: '🦊🍎🧺',
      story: 'Little Fox is packing crunchy red apples into a woven basket in the sunny garden!',
      q: 'WHAT is Little Fox putting into the basket?',
      choices: ['🍎 Red Apples', '🥾 Rain Boots', '🚂 A Train'],
      answer: '🍎 Red Apples',
    },
    {
      scene: '🦆💧🌧️',
      story: 'Fluffy Duck splashes happily in a blue rain puddle outside the cozy cottage!',
      q: 'WHERE is Fluffy Duck splashing?',
      choices: ['🛏️ On a Bed', '💧 In a Puddle', '☁️ On a Cloud'],
      answer: '💧 In a Puddle',
    },
  ];
  const [idx, setIdx] = useState(0);
  const [msg, setMsg] = useState('');

  // === AGE 4: RHYME & FIRST-SOUND POND ===
  const A4_ROUNDS = [
    { prompt: 'Which lily pad RHYMES with CAT 🐱?', choices: ['🎩 HAT', '🐶 DOG', '☀️ SUN'], answer: '🎩 HAT' },
    { prompt: 'Which lily pad RHYMES with FROG 🐸?', choices: ['🪵 LOG', '🍎 APPLE', '🚗 CAR'], answer: '🪵 LOG' },
    { prompt: 'Which word starts with the /s/ sound like SUN ☀️?', choices: ['🐍 SNAKE', '🐻 BEAR', '🐟 FISH'], answer: '🐍 SNAKE' },
  ];

  // === AGE 5: EXPANDED CVC WORD LOOM (8 Families!) ===
  const CVC_WORDS = [
    { sounds: ['c', 'a', 't'], word: 'CAT', emoji: '🐱', choices: ['🐱 Cat', '🐶 Dog', '🐷 Pig'] },
    { sounds: ['s', 'u', 'n'], word: 'SUN', emoji: '☀️', choices: ['🌙 Moon', '☀️ Sun', '⭐ Star'] },
    { sounds: ['p', 'i', 'g'], word: 'PIG', emoji: '🐷', choices: ['🦆 Duck', '🐷 Pig', '🦊 Fox'] },
    { sounds: ['d', 'o', 'g'], word: 'DOG', emoji: '🐶', choices: ['🐶 Dog', '🐸 Frog', '🦉 Owl'] },
    { sounds: ['b', 'u', 'g'], word: 'BUG', emoji: '🐞', choices: ['🐝 Bee', '🐞 Bug', '🐟 Fish'] },
    { sounds: ['h', 'a', 't'], word: 'HAT', emoji: '🎩', choices: ['🎩 Hat', '🥾 Boot', '🧤 Glove'] },
  ];
  const [blendedIdx, setBlendedIdx] = useState(-1);

  // === AGES 13-14: LOGICAL FALLACY & ARGUMENT LAB ===
  const A1314_FALLACIES = [
    {
      badge: 'Debate Claim #1',
      quote: '“If we add a neighborhood bike lane, soon they’ll ban every single car in the entire country!”',
      verdict: 'Slippery Slope / False Extremes',
      choices: ['Slippery Slope / False Extremes', 'Strong Evidence-Based Premise', 'Fair Trade-Off Analysis'],
      why: 'Jumping from one modest local change straight to an extreme unsupported catastrophe is a classic Slippery Slope fallacy!',
    },
    {
      badge: 'Debate Claim #2',
      quote: '“Either you buy this $180 brand-name water bottle, or you clearly don’t care about staying hydrated!”',
      verdict: 'False Dichotomy (Either/Or Trap)',
      choices: ['False Dichotomy (Either/Or Trap)', 'Peer-Reviewed Data', 'Steel-Man Counterargument'],
      why: 'It pretends only 2 extreme options exist while hiding dozens of affordable, practical alternatives!',
    },
    {
      badge: 'Debate Claim #3',
      quote: '“Don’t listen to Maya’s math about solar savings — she once wore mismatched socks to school!”',
      verdict: 'Ad Hominem (Attacking the Person)',
      choices: ['Ad Hominem (Attacking the Person)', 'Valid Statistical Critique', 'Primary Source Evidence'],
      why: 'Attacking someone’s personal quirk instead of evaluating their actual math/evidence is Ad Hominem!',
    },
  ];

  // === AGES 6-7: STORY DETECTIVE INFERENCE ===
  const A67_STORIES = [
    {
      text: 'Maya hurried inside shaking wet drops off her bright yellow boots, hung up a dripping umbrella, and asked for warm cocoa.',
      q: 'What can we INFER about the weather outside?',
      choices: ['🌧️ It is raining and chilly outside', '🏖️ It is a blazing hot beach day', '🏜️ It hasn’t rained in months'],
      answer: '🌧️ It is raining and chilly outside',
      clue: 'Clues: "wet drops", "dripping umbrella", and "warm cocoa"!',
    },
    {
      text: 'Leo stared at the empty cookie jar with crumbs still sitting on his puppy’s furry nose and a guilty wagging tail.',
      q: 'Who most likely ate the missing cookie?',
      choices: ['🐶 Leo’s puppy!', '🦉 An owl outside', '🐻 A brown bear'],
      answer: '🐶 Leo’s puppy!',
      clue: 'Clues: "crumbs on the puppy’s nose" + "guilty wagging tail"!',
    },
  ];

  // === AGES 8-9: WORD ROOT FORGE ===
  const A89_ROOTS = [
    {
      parts: 'bio (life) + graph (write)',
      q: 'What does a BIOGRAPHY mean?',
      choices: ['The written story of someone’s life', 'A drawing of outer space', 'A machine that measures wind'],
      answer: 'The written story of someone’s life',
    },
    {
      parts: 'tele (far) + scope (look/see)',
      q: 'What does a TELESCOPE help us do?',
      choices: ['See faraway stars and planets', 'Hear whispers underground', 'Measure water temperature'],
      answer: 'See faraway stars and planets',
    },
    {
      parts: 're- (again) + cycle (circle/wheel)',
      q: 'What does RECYCLE literally mean?',
      choices: ['Send materials around again to be reused', 'Throw things away forever', 'Ride a bicycle uphill'],
      answer: 'Send materials around again to be reused',
    },
  ];

  // === AGES 10-12: CLAIM & SOURCE FACT-CHECKER ===
  const A1012_CLAIMS = [
    {
      badge: 'Sponsored Post • CandyCrunch Co.',
      headline: '“DOCTORS HATE THIS! One Gummy Vitamin Replaces All Vegetables Forever!”',
      source: 'Paid advertisement from CandyCrunch Co. — zero scientific citations.',
      verdict: 'Disguised Ad / Unsupported Claim',
      choices: ['Verified Scientific Fact', 'Disguised Ad / Unsupported Claim', 'Local Weather Report'],
      why: 'Red flags: emotional clickbait ("Doctors hate this!"), paid commercial motive, and extraordinary claim with zero independent evidence.',
    },
    {
      badge: 'National Weather & Forestry Observatory',
      headline: '“Urban Tree Canopy Lowers Neighborhood Street Heat by 2–5°C”',
      source: 'Published dataset measuring 40 city blocks with calibrated thermometers, peer-reviewed & replicated.',
      verdict: 'Evidence-Backed Finding',
      choices: ['Evidence-Backed Finding', 'Disguised Ad / Unsupported Claim', 'Pure Rumor'],
      why: 'Strong epistemic signals: transparent measurement method, named public scientific body, realistic measured range, and independent replication!',
    },
  ];

  const handleChoice = (chosen: string, answer: string, total: number, extraWhy?: string) => {
    if (chosen === answer) {
      playCelebration();
      setMsg(`✨ Spot on! ${extraWhy || 'Awesome reading and thinking!'}`);
      speak('Awesome job!');
      onComplete();
      setTimeout(() => {
        setIdx((i) => (i + 1) % total);
        setBlendedIdx(-1);
      }, 1800);
    } else {
      playGentleNudge();
      setMsg('Take another calm look at the clues — you’ve got this!');
    }
  };

  if (variant === 'age3-cottage-wh') {
    const s = A3_SCENES[idx % A3_SCENES.length];
    return (
      <div className="space-y-5 text-center">
        <div className="rounded-[32px] border-2 border-[#E4D9C0] bg-[#FFFDF8] p-6">
          <div className="text-6xl">{s.scene}</div>
          <p className="mt-3 font-display text-xl font-bold text-[#1F3528]">{s.story}</p>
          <p className="mt-2 font-display text-2xl font-bold text-[#D96B43]">{s.q}</p>
          <button
            type="button"
            onPointerDown={() => speak(`${s.story} ${s.q}`)}
            className="tactile-btn mt-3 inline-flex items-center gap-2 rounded-2xl bg-[#E9A825]/30 px-4 py-2 text-sm font-bold"
          >
            <Volume2 className="h-4 w-4" /> Read Aloud
          </button>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {s.choices.map((c) => (
            <button
              key={c}
              type="button"
              onPointerDown={() => handleChoice(c, s.answer, A3_SCENES.length)}
              className="tactile-btn rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] py-5 font-display text-xl font-bold text-[#1F3528]"
            >
              {c}
            </button>
          ))}
        </div>
        {msg && <p className="font-display text-lg font-bold text-[#2F6F4E]">{msg}</p>}
      </div>
    );
  }

  if (variant === 'age4-rhymes') {
    const r = A4_ROUNDS[idx % A4_ROUNDS.length];
    return (
      <div className="space-y-5 text-center">
        <div className="rounded-3xl border-2 border-[#BDDCEB] bg-[#ECF5F9] p-6">
          <p className="font-display text-2xl font-bold text-[#1F3528]">{r.prompt}</p>
          <button
            type="button"
            onPointerDown={() => speak(r.prompt)}
            className="tactile-btn mt-3 inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-sm font-bold"
          >
            <Volume2 className="h-4 w-4" /> Hear Words
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {r.choices.map((c) => (
            <button
              key={c}
              type="button"
              onPointerDown={() => handleChoice(c, r.answer, A4_ROUNDS.length)}
              className="tactile-btn rounded-full border-4 border-[#9ECDA6] bg-[#EBF5EE] py-7 font-display text-2xl font-bold text-[#1F3528]"
            >
              🪷 {c}
            </button>
          ))}
        </div>
        {msg && <p className="font-display text-lg font-bold text-[#2F6F4E]">{msg}</p>}
      </div>
    );
  }

  if (variant === 'age5-cvc-arc') {
    const w = CVC_WORDS[idx % CVC_WORDS.length];
    return (
      <div className="space-y-5 text-center">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-6">
          <p className="text-sm font-bold uppercase tracking-wider text-[#D96B43]">Tap each sound tile, then blend!</p>
          <div className="mt-4 flex justify-center gap-3">
            {w.sounds.map((s, i) => (
              <button
                key={i}
                type="button"
                onPointerDown={() => {
                  playTapPop();
                  setBlendedIdx(i);
                  speak(s, 0.85);
                }}
                className={`tactile-btn flex h-20 w-20 items-center justify-center rounded-3xl border-[3px] font-display text-4xl font-bold uppercase ${
                  blendedIdx >= i ? 'border-[#D96B43] bg-[#FDF1EB] text-[#D96B43]' : 'border-[#E4D9C0] bg-[#FDF9F0]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            type="button"
            onPointerDown={() => {
              setBlendedIdx(2);
              speak(`${w.sounds.join('... ')}... ${w.word}!`);
            }}
            className="tactile-btn mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#2F6F4E] px-5 py-2.5 text-sm font-bold text-white"
          >
            <Volume2 className="h-4 w-4" /> Blend All Sounds!
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {w.choices.map((c) => (
            <button
              key={c}
              type="button"
              onPointerDown={() => handleChoice(c, `${w.emoji} ${w.word[0] + w.word.slice(1).toLowerCase()}`, CVC_WORDS.length)}
              className="tactile-btn rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] py-6 font-display text-2xl font-bold"
            >
              {c}
            </button>
          ))}
        </div>
        {msg && <p className="font-display text-lg font-bold text-[#2F6F4E]">{msg}</p>}
      </div>
    );
  }

  if (variant === 'age67-inference') {
    const st = A67_STORIES[idx % A67_STORIES.length];
    return (
      <div className="space-y-5">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-6">
          <p className="text-xs font-extrabold uppercase text-[#D96B43]">🔍 Detective Case File</p>
          <p className="mt-2 text-xl font-bold leading-relaxed text-[#1F3528]">“{st.text}”</p>
          <p className="mt-4 font-display text-xl font-bold text-[#2F6F4E]">{st.q}</p>
        </div>
        <div className="space-y-3">
          {st.choices.map((c) => (
            <button
              key={c}
              type="button"
              onPointerDown={() => handleChoice(c, st.answer, A67_STORIES.length, st.clue)}
              className="story-card story-card-interactive w-full rounded-2xl p-4 text-left font-display text-lg font-bold text-[#1F3528]"
            >
              {c}
            </button>
          ))}
        </div>
        {msg && <p className="font-display text-base font-bold text-[#2F6F4E]">{msg}</p>}
      </div>
    );
  }

  if (variant === 'age89-morphology') {
    const r = A89_ROOTS[idx % A89_ROOTS.length];
    return (
      <div className="space-y-5">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FDF5E6] p-6 text-center">
          <p className="text-xs font-extrabold uppercase text-[#C7821B]">⚒️ Greek &amp; Latin Word Forge</p>
          <p className="mt-2 font-display text-3xl font-bold text-[#1F3528]">{r.parts}</p>
          <p className="mt-2 text-lg font-bold text-[#455F4F]">{r.q}</p>
        </div>
        <div className="space-y-3">
          {r.choices.map((c) => (
            <button
              key={c}
              type="button"
              onPointerDown={() => handleChoice(c, r.answer, A89_ROOTS.length)}
              className="story-card story-card-interactive w-full rounded-2xl p-4 text-left font-bold text-[#1F3528]"
            >
              {c}
            </button>
          ))}
        </div>
        {msg && <p className="font-display text-base font-bold text-[#2F6F4E]">{msg}</p>}
      </div>
    );
  }

  // === AGES 13-14: LOGICAL FALLACY LAB ===
  if (variant === 'age1314-fallacies') {
    const fl = A1314_FALLACIES[idx % A1314_FALLACIES.length];
    return (
      <div className="space-y-5">
        <div className="rounded-3xl border-2 border-[#D8CCB4] bg-[#FFFDF8] p-6 shadow-sm">
          <span className="inline-block rounded-full bg-[#F3EFFA] px-3 py-1 text-xs font-extrabold uppercase text-[#7357A0]">
            🏛️ {fl.badge}
          </span>
          <h4 className="mt-3 font-display text-2xl font-bold text-[#1F3528]">{fl.quote}</h4>
          <p className="mt-2 text-sm font-semibold text-[#526B5C]">
            Identify the rhetorical pattern beneath this argument:
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {fl.choices.map((c) => (
            <button
              key={c}
              type="button"
              onPointerDown={() => handleChoice(c, fl.verdict, A1314_FALLACIES.length, fl.why)}
              className="tactile-btn rounded-2xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4 font-display text-base font-bold text-[#1F3528] hover:border-[#2F6F4E]"
            >
              {c}
            </button>
          ))}
        </div>

        {msg && (
          <div className="flex items-start gap-2 rounded-2xl bg-[#EBF5EE] p-4 text-sm font-bold text-[#1F3528]">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#2F6F4E]" />
            <span>{msg}</span>
          </div>
        )}
      </div>
    );
  }

  // === AGES 10-12: FACT CHECKER ===
  const cl = A1012_CLAIMS[idx % A1012_CLAIMS.length];
  return (
    <div className="space-y-5">
      <div className="rounded-3xl border-2 border-[#D8CCB4] bg-[#FFFDF8] p-6 shadow-sm">
        <span className="inline-block rounded-full bg-[#F5EFE1] px-3 py-1 text-xs font-extrabold uppercase text-[#526B5C]">
          {cl.badge}
        </span>
        <h4 className="mt-3 font-display text-2xl font-bold text-[#1F3528]">{cl.headline}</h4>
        <div className="mt-3 rounded-2xl bg-[#FDF9F0] p-3 text-sm font-semibold text-[#455F4F]">
          <strong>Source &amp; Evidence Note:</strong> {cl.source}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {cl.choices.map((c) => (
          <button
            key={c}
            type="button"
            onPointerDown={() => handleChoice(c, cl.verdict, A1012_CLAIMS.length, cl.why)}
            className="tactile-btn rounded-2xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4 font-display text-base font-bold text-[#1F3528] hover:border-[#2F6F4E]"
          >
            {c}
          </button>
        ))}
      </div>

      {msg && (
        <div className="flex items-start gap-2 rounded-2xl bg-[#EBF5EE] p-4 text-sm font-bold text-[#1F3528]">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#2F6F4E]" />
          <span>{msg}</span>
        </div>
      )}
    </div>
  );
};
