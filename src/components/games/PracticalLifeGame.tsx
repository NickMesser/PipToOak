import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { playCelebration, playGentleNudge, playNatureSound, playTapPop, speak } from '../../utils/sound';

interface Props {
  variant: string;
  onComplete: () => void;
}

export const PracticalLifeGame: React.FC<Props> = ({ variant, onComplete }) => {
  // === AGE 2: VEGGIE WASH & TIDY BASKET ===
  const [veggies, setVeggies] = useState([
    { id: 'carrot', emoji: '🥕', name: 'Carrot', clean: false },
    { id: 'apple', emoji: '🍎', name: 'Apple', clean: false },
    { id: 'potato', emoji: '🥔', name: 'Potato', clean: false },
    { id: 'broccoli', emoji: '🥦', name: 'Broccoli', clean: false },
  ]);
  const [tidyItems, setTidyItems] = useState([
    { id: 'block', emoji: '🧱', name: 'Block', bin: 'toys', done: false },
    { id: 'sock', emoji: '🧦', name: 'Sock', bin: 'hamper', done: false },
    { id: 'duck', emoji: '🦆', name: 'Toy Duck', bin: 'toys', done: false },
    { id: 'shirt', emoji: '👕', name: 'Shirt', bin: 'hamper', done: false },
  ]);
  const [a2Tab, setA2Tab] = useState<'wash' | 'tidy'>('wash');
  const [a2Msg, setA2Msg] = useState('Tap each muddy veggie to scrub it shiny clean!');

  // === AGE 3: WEATHER WARDROBE ===
  const WEATHERS = [
    { id: 'rain', sky: '🌧️ Rainy Puddles!', need: 'Rain Boots & Coat', good: '🥾🧥', choices: [{ id: 'a', label: '🥾 Rain Boots & Coat', ok: true }, { id: 'b', label: '🩳 Swim Trunks', ok: false }, { id: 'c', label: '🧤 Heavy Mittens', ok: false }] },
    { id: 'snow', sky: '❄️ Chilly Snow!', need: 'Warm Coat & Mittens', good: '🧤🧣', choices: [{ id: 'a', label: '🩴 Flip Flops', ok: false }, { id: 'b', label: '🧤 Warm Coat & Mittens', ok: true }, { id: 'c', label: '🕶️ Sunglasses Only', ok: false }] },
    { id: 'sun', sky: '☀️ Bright Warm Sun!', need: 'Sun Hat & Water', good: '👒💧', choices: [{ id: 'a', label: '👒 Sun Hat & Sneakers', ok: true }, { id: 'b', label: '⛄ Snow Boots', ok: false }, { id: 'c', label: '☂️ Rain Slicker', ok: false }] },
  ];
  const [wIdx, setWIdx] = useState(0);
  const [wMsg, setWMsg] = useState('Peek out the window! What should Pip wear today?');

  // === AGE 4: TABLE SETTER & SAFETY SPOTTER ===
  const [tableParts, setTableParts] = useState<Record<string, boolean>>({});
  const [safetyScore, setSafetyScore] = useState(0);
  const [a4Tab, setA4Tab] = useState<'table' | 'safety'>('table');
  const [a4Msg, setA4Msg] = useState('Tap each item to set a cozy dinner spot!');

  // === AGE 5: NEEDS VS WANTS ===
  const MARKET_ITEMS = [
    { name: 'Fresh Apples & Oats', emoji: '🍎', kind: 'need', why: 'Healthy food gives growing bodies real energy!' },
    { name: 'Warm Winter Coat', emoji: '🧥', kind: 'need', why: 'Clothing keeps us warm and safe in cold weather!' },
    { name: 'Glitter Sticker Pack', emoji: '✨', kind: 'want', why: 'Stickers are fun to enjoy, though our bodies don’t need them to survive!' },
    { name: 'Clean Drinking Water', emoji: '💧', kind: 'need', why: 'Every living human needs clean water every day!' },
    { name: 'Sparkly Toy Drone', emoji: '🚁', kind: 'want', why: 'A joyful special Want we can save up for!' },
  ];
  const [mIdx, setMIdx] = useState(0);
  const [mMsg, setMMsg] = useState('Is this a NEED (for health & safety) or a fun WANT?');

  // === AGES 6-7: SPEND-SAVE-GIVE & CLOCK ===
  const [spendJar, setSpendJar] = useState(0);
  const [saveJar, setSaveJar] = useState(0);
  const [giveJar, setGiveJar] = useState(0);
  const [coinsLeft, setCoinsLeft] = useState(10);
  const [clockHour, setClockHour] = useState(3);
  const [clockMin, setClockMin] = useState(0);

  // === AGES 8-9: UNIT PRICE MARKET ===
  const UNIT_ROUNDS = [
    {
      title: 'Granola Oats Showdown',
      optA: { label: 'Small Box: $3.00 for 10 oz', unit: 0.3, math: '$3.00 ÷ 10 oz = $0.30 / oz' },
      optB: { label: 'Family Box: $4.00 for 20 oz', unit: 0.2, math: '$4.00 ÷ 20 oz = $0.20 / oz' },
      best: 'B',
      tip: 'Checking price per ounce saves 33% — as long as your family eats it before it gets stale!',
    },
    {
      title: 'Crisp Apples Comparison',
      optA: { label: 'Bag of 6 Apples for $3.00', unit: 0.5, math: '$3.00 ÷ 6 = $0.50 / apple' },
      optB: { label: 'Single Apples: $0.75 each', unit: 0.75, math: '$0.75 / apple' },
      best: 'A',
      tip: 'Buying the 6-pack drops each apple from 75¢ to 50¢!',
    },
  ];
  const [uIdx, setUIdx] = useState(0);
  const [uMsg, setUMsg] = useState('Compare the unit price! Which pack gives better value per ounce/item?');

  // === AGES 10-12: FIRST-AID TRIAGE & BUDGET ===
  const TRIAGE_CASES = [
    {
      title: 'Minor Kitchen Burn (Red finger touched a warm pan)',
      choices: [
        { label: 'Run cool (not ice-cold) tap water over it for 10–15 min & tell an adult', ok: true, note: 'Spot on! Cool running water pulls heat safely. Never put butter or direct ice on burns!' },
        { label: 'Rub butter or toothpaste over the burn', ok: false, note: 'Careful! Butter traps heat inside skin and can cause infection.' },
        { label: 'Press an ice cube straight onto the skin', ok: false, note: 'Direct ice can freeze-damage already sensitive skin—use cool running water!' },
      ],
    },
    {
      title: 'Sudden Nosebleed at Home',
      choices: [
        { label: 'Tilt head far backward and lie flat', ok: false, note: 'Tilting back makes blood trickle down the throat—always lean FORWARD!' },
        { label: 'Sit upright, lean slightly FORWARD, pinch soft lower nose for 10 min', ok: true, note: 'Exactly right! Leaning forward keeps airways clear while gentle pinching helps clotting.' },
        { label: 'Jump up and down to shake it off', ok: false, note: 'Staying calm and still lowers pressure so bleeding stops faster.' },
      ],
    },
    {
      title: 'Meal Budget Choice ($15 for Family Pasta Dinner)',
      choices: [
        { label: 'Whole-wheat pasta ($2) + marinara ($3) + spinach & beans ($4) + apples ($4) = $13 ($2 saved!)', ok: true, note: 'Balanced protein, fiber, fruit, AND $2 under budget!' },
        { label: 'Three bags of chips ($14) + candy ($4) = $18 (Over budget)', ok: false, note: 'Over budget and misses protein & real vegetables for lasting energy!' },
      ],
    },
  ];
  const [tIdx, setTIdx] = useState(0);
  const [tMsg, setTMsg] = useState('Choose the calm, science-backed real-life action:');

  // --- VARIANT: AGE 2 ---
  if (variant === 'age2-tidy-wash') {
    const nextTidy = tidyItems.find((i) => !i.done);
    return (
      <div className="space-y-5">
        <div className="flex gap-2">
          <button
            type="button"
            onPointerDown={() => {
              playTapPop();
              setA2Tab('wash');
              setA2Msg('Tap each muddy veggie to scrub it shiny clean!');
            }}
            className={`tactile-btn rounded-2xl px-5 py-3 text-base font-bold ${
              a2Tab === 'wash' ? 'bg-[#2F6F4E] text-white' : 'bg-[#F5EFE1] text-[#1F3528]'
            }`}
          >
            🫧 Wash Veggies
          </button>
          <button
            type="button"
            onPointerDown={() => {
              playTapPop();
              setA2Tab('tidy');
              setA2Msg('Help tidy up! Toys go in the Toy Bin, clothes go in the Laundry Hamper!');
            }}
            className={`tactile-btn rounded-2xl px-5 py-3 text-base font-bold ${
              a2Tab === 'tidy' ? 'bg-[#C7821B] text-white' : 'bg-[#F5EFE1] text-[#1F3528]'
            }`}
          >
            🧺 Tidy Up Basket
          </button>
        </div>

        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4 text-center">
          <p className="font-display text-xl font-bold text-[#1F3528] sm:text-2xl">{a2Msg}</p>
        </div>

        {a2Tab === 'wash' ? (
          <div className="grid grid-cols-2 gap-4 rounded-[32px] border-2 border-[#A6CFE3] bg-[#E5F3FA] p-5">
            {veggies.map((v) => (
              <button
                key={v.id}
                type="button"
                onPointerDown={() => {
                  playNatureSound('splash');
                  setVeggies((prev) => {
                    const next = prev.map((x) => (x.id === v.id ? { ...x, clean: true } : x));
                    if (next.every((x) => x.clean)) {
                      playCelebration();
                      setA2Msg('Sparkly clean veggies! Ready for dinner—great helping!');
                      speak('All clean! Great helping!');
                      onComplete();
                    } else {
                      setA2Msg(`Scrub, scrub! Shiny clean ${v.name}!`);
                      speak(`Clean ${v.name}!`);
                    }
                    return next;
                  });
                }}
                className={`tactile-btn flex flex-col items-center rounded-3xl border-[3px] p-6 transition ${
                  v.clean ? 'border-[#78A85A] bg-[#FFFDF8]' : 'border-[#C6A27E] bg-[#EFE3D2]'
                }`}
              >
                <span className="text-6xl">{v.clean ? `${v.emoji}✨` : `${v.emoji}🟤`}</span>
                <span className="mt-2 font-display text-2xl font-bold text-[#1F3528]">
                  {v.clean ? `Clean ${v.name}!` : `Wash ${v.name}`}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-4 text-center">
            {nextTidy ? (
              <>
                <div className="mx-auto flex h-36 w-48 flex-col items-center justify-center rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8]">
                  <span className="text-6xl">{nextTidy.emoji}</span>
                  <span className="mt-1 font-display text-xl font-bold">{nextTidy.name}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { bin: 'toys', label: '🧸 Toy Bin', bg: '#EBF5EE', border: '#8EC29C' },
                    { bin: 'hamper', label: '🧺 Laundry Hamper', bg: '#FDF5E6', border: '#E9C483' },
                  ].map((b) => (
                    <button
                      key={b.bin}
                      type="button"
                      onPointerDown={() => {
                        if (nextTidy.bin === b.bin) {
                          playCelebration();
                          speak(`Great! ${nextTidy.name} put away!`);
                          setTidyItems((prev) => {
                            const next = prev.map((x) => (x.id === nextTidy.id ? { ...x, done: true } : x));
                            if (next.every((x) => x.done)) onComplete();
                            return next;
                          });
                        } else {
                          playGentleNudge();
                          setA2Msg(`Oops, try putting the ${nextTidy.name} in the other basket!`);
                        }
                      }}
                      style={{ backgroundColor: b.bg, borderColor: b.border }}
                      className="tactile-btn rounded-3xl border-[3px] py-8 font-display text-2xl font-bold text-[#1F3528]"
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="rounded-3xl bg-[#EBF5EE] p-8 font-display text-2xl font-bold text-[#2F6F4E]">
                ✨ Everything is tidy! You are an awesome home helper!
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // --- VARIANT: AGE 3 WEATHER WARDROBE ---
  if (variant === 'age3-weather') {
    const w = WEATHERS[wIdx % WEATHERS.length];
    return (
      <div className="space-y-5 text-center">
        <div className="rounded-[32px] border-4 border-[#BDDCEB] bg-gradient-to-b from-[#E5F3FA] to-[#FFFDF8] p-6">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#3B82A6]">Look Outside the Window!</p>
          <p className="mt-2 font-display text-4xl font-bold text-[#1F3528]">{w.sky}</p>
          <p className="mt-2 font-display text-lg font-semibold text-[#4D6656]">{wMsg}</p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {w.choices.map((c) => (
            <button
              key={c.id}
              type="button"
              onPointerDown={() => {
                if (c.ok) {
                  playCelebration();
                  setWMsg(`Smart choice! ${w.need} keeps Pip comfy outside!`);
                  speak(`Yay! ${w.need}!`);
                  onComplete();
                  setTimeout(() => {
                    setWIdx((i) => (i + 1) % WEATHERS.length);
                    setWMsg('Peek out the window again! What’s today’s weather?');
                  }, 1450);
                } else {
                  playGentleNudge();
                  setWMsg('Hmm, look at the sky again — what will keep Pip dry and cozy?');
                }
              }}
              className="tactile-btn rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-6 font-display text-xl font-bold text-[#1F3528] hover:border-[#2F6F4E]"
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // --- VARIANT: AGE 4 TABLE SETTER & SAFETY ---
  if (variant === 'age4-table-safety') {
    const ITEMS = [
      { id: 'plate', emoji: '🍽️', label: 'Plate (Center)' },
      { id: 'napkin', emoji: '🧻', label: 'Napkin (Left)' },
      { id: 'fork', emoji: '🍴', label: 'Fork (On Napkin)' },
      { id: 'cup', emoji: '🥤', label: 'Water Cup (Top Right)' },
    ];
    const SAFETY = [
      { emoji: '🔥', name: 'Hot Stove Burner', safe: false, why: 'Hot! Hands stay back and tell a grown-up!' },
      { emoji: '🥕', name: 'Washing Carrots', safe: true, why: 'Safe & helpful kid job!' },
      { emoji: '🔪', name: 'Sharp Chef Knife', safe: false, why: 'Sharp! Grown-up tool only.' },
      { emoji: '🧻', name: 'Folding Napkins', safe: true, why: 'Safe & super helpful!' },
    ];
    return (
      <div className="space-y-5">
        <div className="flex gap-2">
          <button
            type="button"
            onPointerDown={() => setA4Tab('table')}
            className={`tactile-btn rounded-2xl px-5 py-3 text-sm font-bold ${a4Tab === 'table' ? 'bg-[#2F6F4E] text-white' : 'bg-[#F5EFE1]'}`}
          >
            🍽️ Set the Table
          </button>
          <button
            type="button"
            onPointerDown={() => setA4Tab('safety')}
            className={`tactile-btn rounded-2xl px-5 py-3 text-sm font-bold ${a4Tab === 'safety' ? 'bg-[#D96B43] text-white' : 'bg-[#F5EFE1]'}`}
          >
            🛡️ Safe vs. Hot/Sharp
          </button>
        </div>

        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4 font-display text-xl font-bold text-[#1F3528]">
          {a4Msg}
        </div>

        {a4Tab === 'table' ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {ITEMS.map((it) => {
              const placed = tableParts[it.id];
              return (
                <button
                  key={it.id}
                  type="button"
                  onPointerDown={() => {
                    playTapPop();
                    const next = { ...tableParts, [it.id]: true };
                    setTableParts(next);
                    if (Object.keys(next).length === ITEMS.length) {
                      playCelebration();
                      setA4Msg('Beautifully set dinner place! Now try Safety Spotter!');
                      onComplete();
                    }
                  }}
                  className={`tactile-btn flex flex-col items-center rounded-3xl border-2 p-5 ${
                    placed ? 'border-[#2F6F4E] bg-[#EBF5EE]' : 'border-[#E4D9C0] bg-[#FFFDF8]'
                  }`}
                >
                  <span className="text-5xl">{it.emoji}</span>
                  <span className="mt-2 font-display text-base font-bold">{placed ? '✓ Placed!' : it.label}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SAFETY.map((s) => (
              <div key={s.name} className="flex items-center justify-between rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{s.emoji}</span>
                  <span className="font-display text-lg font-bold">{s.name}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onPointerDown={() => {
                      if (s.safe) {
                        playCelebration();
                        setA4Msg(`Yes! ${s.why}`);
                        setSafetyScore((n) => {
                          if (n + 1 >= 2) onComplete();
                          return n + 1;
                        });
                      } else {
                        playGentleNudge();
                        setA4Msg(`Careful! ${s.why}`);
                      }
                    }}
                    className="tactile-btn rounded-xl bg-[#EBF5EE] px-3 py-2 text-xs font-bold text-[#2F6F4E]"
                  >
                    Safe ✓
                  </button>
                  <button
                    type="button"
                    onPointerDown={() => {
                      if (!s.safe) {
                        playCelebration();
                        setA4Msg(`Smart safety eyes! ${s.why}`);
                        setSafetyScore((n) => {
                          if (n + 1 >= 2) onComplete();
                          return n + 1;
                        });
                      } else {
                        playGentleNudge();
                        setA4Msg(`Actually, ${s.name} IS safe for kid helpers!`);
                      }
                    }}
                    className="tactile-btn rounded-xl bg-[#FDF1EB] px-3 py-2 text-xs font-bold text-[#D96B43]"
                  >
                    Grown-Up Only ⚠️
                  </button>
                </div>
              </div>
            ))}
            {safetyScore > 0 && (
              <p className="col-span-full text-center text-sm font-bold text-[#2F6F4E]">
                Safety Spotter Checks Passed: {safetyScore} 🛡️
              </p>
            )}
          </div>
        )}
      </div>
    );
  }

  // --- VARIANT: AGE 5 NEEDS VS WANTS ---
  if (variant === 'age5-needs-wants') {
    const item = MARKET_ITEMS[mIdx % MARKET_ITEMS.length];
    const pickKind = (k: 'need' | 'want') => {
      if (item.kind === k) {
        playCelebration();
        setMMsg(`Spot on! ${item.why}`);
        if (mIdx >= 2) onComplete();
        setTimeout(() => setMIdx((i) => (i + 1) % MARKET_ITEMS.length), 1450);
      } else {
        playGentleNudge();
        setMMsg(`Think kindly: do our bodies need ${item.name} to stay healthy and safe, or is it an extra fun treat?`);
      }
    };

    return (
      <div className="space-y-5 text-center">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-6">
          <span className="text-7xl">{item.emoji}</span>
          <h4 className="mt-2 font-display text-3xl font-bold text-[#1F3528]">{item.name}</h4>
          <p className="mt-2 text-base font-semibold text-[#4D6656]">{mMsg}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onPointerDown={() => pickKind('need')}
            className="tactile-btn rounded-3xl bg-[#2F6F4E] py-6 font-display text-2xl font-bold text-white"
          >
            🌿 NEED (Health &amp; Safety)
          </button>
          <button
            type="button"
            onPointerDown={() => pickKind('want')}
            className="tactile-btn rounded-3xl bg-[#E9A825] py-6 font-display text-2xl font-bold text-[#1F3528]"
          >
            🎁 WANT (Fun Extra!)
          </button>
        </div>
      </div>
    );
  }

  // --- VARIANT: AGES 6-7 COIN JARS & ANALOG CLOCK ---
  if (variant === 'age67-coin-clock') {
    const addCoin = (jar: 'spend' | 'save' | 'give') => {
      if (coinsLeft <= 0) return;
      playTapPop();
      setCoinsLeft((c) => c - 1);
      if (jar === 'spend') setSpendJar((x) => x + 1);
      if (jar === 'save') setSaveJar((x) => x + 1);
      if (jar === 'give') setGiveJar((x) => x + 1);
      if (coinsLeft === 1) {
        playCelebration();
        onComplete();
      }
    };

    const hourDeg = ((clockHour % 12) + clockMin / 60) * 30;
    const minDeg = clockMin * 6;

    return (
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* 3-Jar Allowance */}
        <div className="space-y-4 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
          <div className="flex items-center justify-between">
            <h4 className="font-display text-xl font-bold text-[#1F3528]">🪙 3-Jar Money Plan</h4>
            <span className="rounded-full bg-[#FEF6DF] px-3 py-1 text-sm font-extrabold text-[#C7821B]">
              {coinsLeft} Coins Left
            </span>
          </div>
          <p className="text-sm text-[#4D6656]">
            Tap each jar to divide $10 of allowance thoughtfully across Spend, Save, and Give!
          </p>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { id: 'spend' as const, label: 'Spend', val: spendJar, color: '#D96B43', emoji: '🛍️' },
              { id: 'save' as const, label: 'Save', val: saveJar, color: '#2F6F4E', emoji: '🚲' },
              { id: 'give' as const, label: 'Give', val: giveJar, color: '#3B82A6', emoji: '💛' },
            ].map((j) => (
              <button
                key={j.id}
                type="button"
                onPointerDown={() => addCoin(j.id)}
                className="tactile-btn flex flex-col items-center rounded-2xl border-2 border-[#E4D9C0] bg-[#FDF9F0] p-3"
              >
                <span className="text-3xl">{j.emoji}</span>
                <span className="mt-1 font-display text-base font-bold">{j.label}</span>
                <span style={{ color: j.color }} className="font-display text-2xl font-bold">
                  ${j.val}
                </span>
              </button>
            ))}
          </div>
          {coinsLeft === 0 && (
            <p className="flex items-center gap-1.5 text-sm font-bold text-[#2F6F4E]">
              <Sparkles className="h-4 w-4" /> Awesome budget! You planned every single dollar!
            </p>
          )}
        </div>

        {/* Interactive Analog Clock */}
        <div className="flex flex-col items-center space-y-3 rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
          <h4 className="font-display text-xl font-bold text-[#1F3528]">🕰️ Analog Clock Explorer</h4>
          <svg viewBox="0 0 160 160" className="h-40 w-40">
            <circle cx="80" cy="80" r="74" fill="#FDF9F0" stroke="#2F6F4E" strokeWidth="5" />
            {[12, 3, 6, 9].map((n, i) => {
              const ang = (i * 90 - 90) * (Math.PI / 180);
              return (
                <text key={n} x={80 + Math.cos(ang) * 56} y={85 + Math.sin(ang) * 56} textAnchor="middle" className="fill-[#1F3528] text-sm font-bold">
                  {n}
                </text>
              );
            })}
            <line
              x1="80"
              y1="80"
              x2={80 + Math.sin((hourDeg * Math.PI) / 180) * 36}
              y2={80 - Math.cos((hourDeg * Math.PI) / 180) * 36}
              stroke="#1F3528"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <line
              x1="80"
              y1="80"
              x2={80 + Math.sin((minDeg * Math.PI) / 180) * 52}
              y2={80 - Math.cos((minDeg * Math.PI) / 180) * 52}
              stroke="#D96B43"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="80" cy="80" r="4" fill="#1F3528" />
          </svg>
          <p className="font-display text-2xl font-bold text-[#3B82A6]">
            {clockHour}:{clockMin.toString().padStart(2, '0')}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onPointerDown={() => {
                playTapPop();
                setClockHour((h) => (h % 12) + 1);
                onComplete();
              }}
              className="tactile-btn rounded-xl bg-[#2F6F4E] px-4 py-2 text-xs font-bold text-white"
            >
              +1 Hour
            </button>
            <button
              type="button"
              onPointerDown={() => {
                playTapPop();
                setClockMin((m) => (m + 15) % 60);
                onComplete();
              }}
              className="tactile-btn rounded-xl bg-[#D96B43] px-4 py-2 text-xs font-bold text-white"
            >
              +15 Min (Quarter Hour)
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- VARIANT: AGES 8-9 UNIT PRICE ---
  if (variant === 'age89-unit-price') {
    const r = UNIT_ROUNDS[uIdx % UNIT_ROUNDS.length];
    const choose = (pick: 'A' | 'B') => {
      if (pick === r.best) {
        playCelebration();
        setUMsg(`🎉 Sharp shopper! ${r.tip}`);
        onComplete();
        setTimeout(() => setUIdx((i) => (i + 1) % UNIT_ROUNDS.length), 2200);
      } else {
        playGentleNudge();
        setUMsg(`Compare the unit price carefully: Option A is ${r.optA.math}, Option B is ${r.optB.math}!`);
      }
    };

    return (
      <div className="space-y-5">
        <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
          <h4 className="font-display text-2xl font-bold text-[#1F3528]">🏷️ {r.title}</h4>
          <p className="mt-1 text-base font-semibold text-[#4D6656]">{uMsg}</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <button
            type="button"
            onPointerDown={() => choose('A')}
            className="story-card story-card-interactive rounded-3xl p-6 text-left"
          >
            <span className="text-xs font-extrabold uppercase text-[#3B82A6]">Option A</span>
            <p className="mt-1 font-display text-2xl font-bold text-[#1F3528]">{r.optA.label}</p>
            <p className="mt-2 text-sm text-[#526B5C]">Hint: Divide total cost by ounces/count!</p>
          </button>
          <button
            type="button"
            onPointerDown={() => choose('B')}
            className="story-card story-card-interactive rounded-3xl p-6 text-left"
          >
            <span className="text-xs font-extrabold uppercase text-[#D96B43]">Option B</span>
            <p className="mt-1 font-display text-2xl font-bold text-[#1F3528]">{r.optB.label}</p>
            <p className="mt-2 text-sm text-[#526B5C]">Hint: Check whether the larger pack lowers unit cost!</p>
          </button>
        </div>
      </div>
    );
  }

  // --- VARIANT: AGES 10-12 FIRST-AID & BUDGET ---
  const curCase = TRIAGE_CASES[tIdx % TRIAGE_CASES.length];
  return (
    <div className="space-y-5">
      <div className="rounded-3xl border-2 border-[#E4D9C0] bg-[#FFFDF8] p-5">
        <span className="rounded-full bg-[#D96B43]/15 px-3 py-1 text-xs font-extrabold uppercase text-[#D96B43]">
          Real-World Scenario {(tIdx % TRIAGE_CASES.length) + 1} / {TRIAGE_CASES.length}
        </span>
        <h4 className="mt-2 font-display text-2xl font-bold text-[#1F3528]">🩹 {curCase.title}</h4>
        <p className="mt-2 text-sm font-semibold text-[#455F4F]">{tMsg}</p>
      </div>
      <div className="space-y-3">
        {curCase.choices.map((ch) => (
          <button
            key={ch.label}
            type="button"
            onPointerDown={() => {
              if (ch.ok) {
                playCelebration();
                setTMsg(`✅ ${ch.note}`);
                onComplete();
                setTimeout(() => setTIdx((i) => (i + 1) % TRIAGE_CASES.length), 2400);
              } else {
                playGentleNudge();
                setTMsg(`💡 Good thing we practiced! ${ch.note}`);
              }
            }}
            className="story-card story-card-interactive flex w-full items-center gap-3 rounded-2xl p-4 text-left font-bold text-[#1F3528]"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2F6F4E]" />
            <span>{ch.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
