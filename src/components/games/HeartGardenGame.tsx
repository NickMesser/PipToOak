import React, { useState } from 'react';
import { Wind, Heart } from 'lucide-react';
import { playCelebration, playGentleNudge, playNatureSound, playTapPop, speak } from '../../utils/sound';

interface Props {
  variant: string;
  onComplete: () => void;
}

export const HeartGardenGame: React.FC<Props> = ({ variant, onComplete }) => {
  const [breathing, setBreathing] = useState(false);
  const [breathCount, setBreathCount] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [scenarioIdx, setScenarioIdx] = useState(0);

  // === AGE 2: COZY FACES + DANDELION BREATH ===
  const A2_FACES = [
    { emoji: '😊', name: 'Happy!', cue: 'Big warm smile! Show me YOUR happy smile!' },
    { emoji: '😢', name: 'Sad', cue: 'Aww, a tear fell. We can give a gentle hug!' },
    { emoji: '😴', name: 'Sleepy', cue: 'Big cozy yawn! Time for rest!' },
    { emoji: '😠', name: 'Frustrated', cue: 'Uh oh, big mad feeling! Let’s blow our dandelion slow!' },
  ];

  // === AGE 3-12 SCENARIO DECKS ===
  const SCENARIOS: Record<
    string,
    Array<{ title: string; story: string; emoji: string; choices: Array<{ label: string; ok: boolean; reply: string }> }>
  > = {
    'age3-comfort': [
      {
        emoji: '🦊🍦',
        title: 'Little Fox Dropped His Berry Cone!',
        story: 'Fox’s berry cone fell on the grass and tears are starting. What is a gentle helper choice?',
        choices: [
          { label: '🤗 Offer a hug & share your berries', ok: true, reply: 'So kind! Fox’s heart feels warm and cared for!' },
          { label: '😂 Laugh and walk away', ok: false, reply: 'Oops, laughing makes a sad friend feel even lonelier. Try a kind helper choice!' },
        ],
      },
    ],
    'age4-perspective': [
      {
        emoji: '🥦🍎',
        title: 'Mia Loves Broccoli, Sam Loves Apples!',
        story: 'Even if YOU love apples best, it is Mia’s birthday lunch. What should we pack for Mia?',
        choices: [
          { label: '🥦 Crunchy green broccoli — because MIA loves it!', ok: true, reply: 'Awesome perspective-taking! Friends can have totally different favorite foods!' },
          { label: '🍎 Only apples because I like apples', ok: false, reply: 'Wait — think about MIA’s mind! What does Mia love most?' },
        ],
      },
    ],
    'age5-peace-table': [
      {
        emoji: '🛴🤝',
        title: 'Two Friends, One Red Scooter!',
        story: 'Both Leo and Maya grabbed the scooter at the same time. Build a Peace Table plan!',
        choices: [
          { label: '⏱️ Set a 3-minute timer and take fair turns!', ok: true, reply: 'Peace Table win! Both friends feel heard and get joyful rides!' },
          { label: '😤 Tug harder until someone cries', ok: false, reply: 'Tugging can hurt someone and ends the fun—let’s try a fair turn plan!' },
        ],
      },
    ],
    'age67-problem-size': [
      {
        emoji: '🖍️📏',
        title: 'Size of the Problem: A Crayon Snapped in Half!',
        story: 'Your blue crayon snapped while coloring. What size problem is this, and which reaction fits?',
        choices: [
          { label: 'Size 1 (Tiny Glitch) → Take a breath, now I have TWO small crayons!', ok: true, reply: 'Matching a calm Size-1 reaction to a Size-1 glitch is emotional superpower!' },
          { label: 'Size 4 (Emergency) → Throw the art table', ok: false, reply: 'A snapped crayon feels annoying, yet it’s totally fixable—Size 1 glitch!' },
        ],
      },
    ],
    'age89-tone-reframe': [
      {
        emoji: '⚽💭',
        title: 'Reframe the Inner Critic',
        story: 'You missed a pass at soccer and your inner voice says: “I’m terrible and I should quit.” What would a Wise Coach say instead?',
        choices: [
          { label: '“One miss doesn’t define me—I can practice passing 10 minutes tomorrow!”', ok: true, reply: 'Growth reframing! Notice how accurate AND encouraging that thought is!' },
          { label: '“Never touch a soccer ball again.”', ok: false, reply: 'That’s all-or-nothing thinking—try a realistic coach reframe!' },
        ],
      },
    ],
    'age1012-mediator': [
      {
        emoji: '⚖️🌳',
        title: 'Perspective Prism: The Park Bench Dilemma',
        story: 'Skateboarders want smooth ramps; toddlers need a quiet safe grass zone; neighbors want calm evenings. As neutral mediator, which solution honors ALL three needs?',
        choices: [
          { label: 'Zone the park: dedicated skate pad on the far end, fenced toddler meadow, and sunset quiet hours', ok: true, reply: 'Masterful win-win mediation! You identified the real underlying need of every stakeholder!' },
          { label: 'Ban kids from the park completely', ok: false, reply: 'Banning everyone ignores community needs—look for a creative shared design!' },
        ],
      },
    ],
    'age1314-boundaries': [
      {
        emoji: '💬🧭',
        title: 'Integrity & Digital Boundaries: The Group-Chat Pile-On',
        story: 'A friend shares an embarrassing edited photo of a classmate in your group chat and tags you to laugh along. What holds both integrity AND clear boundaries?',
        choices: [
          { label: 'Refuse to pile on calmly ("Hey, that’s not cool—let’s delete that") and check in kindly with the classmate privately', ok: true, reply: 'Quiet courage! Calm, direct boundaries shift group norms faster than staying silent or starting a screaming match.' },
          { label: 'Send laughing emojis so you don’t look awkward', ok: false, reply: 'Joining a pile-on hurts someone deeply and erodes your own self-respect—try a calm firm boundary!' },
        ],
      },
    ],
  };

  // === AGE 2 SPECIAL VIEW ===
  if (variant === 'age2-feelings') {
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {A2_FACES.map((f) => (
            <button
              key={f.name}
              type="button"
              onPointerDown={() => {
                playTapPop();
                setFeedback(`${f.name} — ${f.cue}`);
                speak(`${f.name}! ${f.cue}`);
                onComplete();
              }}
              className="story-card story-card-interactive flex flex-col items-center rounded-[28px] p-5 text-center"
            >
              <span className="text-6xl">{f.emoji}</span>
              <span className="mt-2 font-display text-2xl font-bold text-[#1F3528]">{f.name}</span>
            </button>
          ))}
        </div>

        {feedback && (
          <div className="rounded-3xl border-2 border-[#ECC0CE] bg-[#FBEFF3] p-4 text-center font-display text-xl font-bold text-[#1F3528]">
            {feedback}
          </div>
        )}

        {/* Dandelion Belly Breathing Pacer */}
        <div className="flex flex-col items-center rounded-[32px] border-2 border-[#B9DCC4] bg-gradient-to-b from-[#EBF5EE] to-[#FFFDF8] p-6 text-center">
          <div
            className={`flex h-32 w-32 items-center justify-center rounded-full bg-[#E9A825]/25 text-6xl ${
              breathing ? 'animate-breathe' : ''
            }`}
          >
            🌼
          </div>
          <h4 className="mt-3 font-display text-2xl font-bold text-[#1F3528]">
            {breathing ? 'Smell the flower in… Blow the dandelion slow…' : 'Dandelion Belly Breath'}
          </h4>
          <button
            type="button"
            onPointerDown={() => {
              playNatureSound('whoosh');
              setBreathing((b) => !b);
              if (!breathing) {
                speak('Breathe in slowly... now puff the dandelion seeds!');
                setBreathCount((c) => c + 1);
                onComplete();
              }
            }}
            className="tactile-btn mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#2F6F4E] px-6 py-3 text-base font-bold text-white"
          >
            <Wind className="h-5 w-5" /> {breathing ? 'Pause Breathing' : 'Breathe Together!'}
          </button>
          {breathCount > 0 && (
            <p className="mt-2 text-xs font-bold text-[#2F6F4E]">Calm belly breaths practiced together 💛</p>
          )}
        </div>
      </div>
    );
  }

  // === AGES 3-12 CASEL SCENARIO ENGINE ===
  const deck = SCENARIOS[variant] || SCENARIOS['age3-comfort'];
  const sc = deck[scenarioIdx % deck.length];

  return (
    <div className="space-y-5">
      <div className="rounded-[30px] border-2 border-[#ECC0CE] bg-[#FBEFF3] p-6 text-center">
        <div className="text-6xl">{sc.emoji}</div>
        <h4 className="mt-2 font-display text-2xl font-bold text-[#1F3528]">{sc.title}</h4>
        <p className="mx-auto mt-2 max-w-xl text-base font-semibold text-[#4A3B43]">{sc.story}</p>
      </div>

      <div className="space-y-3">
        {sc.choices.map((c) => (
          <button
            key={c.label}
            type="button"
            onPointerDown={() => {
              if (c.ok) {
                playCelebration();
                setFeedback(`💛 ${c.reply}`);
                speak(c.reply);
                onComplete();
                setTimeout(() => setScenarioIdx((i) => (i + 1) % deck.length), 2000);
              } else {
                playGentleNudge();
                setFeedback(`🌱 ${c.reply}`);
              }
            }}
            className="story-card story-card-interactive flex w-full items-center gap-3 rounded-2xl p-5 text-left font-display text-lg font-bold text-[#1F3528]"
          >
            <Heart className="h-5 w-5 shrink-0 text-[#B84B6E]" />
            <span>{c.label}</span>
          </button>
        ))}
      </div>

      {feedback && (
        <div className="rounded-3xl border-2 border-[#B9DCC4] bg-[#EBF5EE] p-4 font-display text-lg font-bold text-[#1F3528]">
          {feedback}
        </div>
      )}
    </div>
  );
};
