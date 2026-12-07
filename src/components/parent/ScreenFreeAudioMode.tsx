import React, { useState, useEffect, useRef } from 'react';
import { Headphones, Play, Square, SkipForward, Moon, Sun, Volume2 } from 'lucide-react';
import { AgeGroupId } from '../../types';
import { getWaitSeconds, playNatureSound, playTapPop, speak, stopSpeaking } from '../../utils/sound';

interface Props {
  ageId: AgeGroupId;
  ageLabel: string;
}

interface AudioDeck {
  id: string;
  title: string;
  emoji: string;
  bestFor: string;
  prompts: string[];
}

function getDecksForAge(ageId: AgeGroupId): AudioDeck[] {
  const isYoung = ['age-1', 'age-2-early', 'age-2-late', 'age-3'].includes(ageId);
  const isOlder = ['age-8-9', 'age-10-12', 'age-13-14'].includes(ageId);

  if (isYoung) {
    return [
      {
        id: 'wiggle',
        title: 'Animal Wiggle & Freeze',
        emoji: '🐸',
        bestFor: 'Living Room / Waiting',
        prompts: [
          'Ready? Let’s stomp slow and heavy like a big friendly elephant! Stomp, stomp, stomp!',
          'Now FREEZE like a sleepy owl! Hands up high… shhhh!',
          'Boing! Bend your knees and do two little frog jumps off the rug!',
          'Stretch your arms way up tall like a green oak tree swaying in the breeze!',
          'Now take a big slow smell of a flower… and gently puff out the dandelion seeds!',
        ],
      },
      {
        id: 'ispy-tod',
        title: 'Car & Bath “I Spy” Colors',
        emoji: '👀',
        bestFor: 'Car Ride / Bath',
        prompts: [
          'Look around with your explorer eyes! Can you point to something RED?',
          'Whoa! Now look up high — do you see something BLUE or a puffy cloud?',
          'Can you touch your own NOSE? Beep beep! Now wiggle both your EARS!',
          'Listen quietly for 3 seconds… what real sound do your ears hear right now?',
          'Can you spot something BIG, and then spot something tiny and SMALL?',
        ],
      },
      {
        id: 'sounds',
        title: 'Sound & Two-Word Echo',
        emoji: '🐻',
        bestFor: 'Dinner Prep / Stroller',
        prompts: [
          'Brown Bear says grrr! Can you say: Bear sleeps!',
          'Yellow Duck says quack quack! Can you say: Duck splashes!',
          'Green Frog says ribbit! Can you say: Frog jumps!',
          'Clap your hands two times with me… clap, clap! Your turn!',
          'You did wonderful listening! Give your grown-up a high five!',
        ],
      },
    ];
  }

  if (isOlder) {
    return [
      {
        id: 'debates',
        title: 'Car-Ride Curiosity Debates',
        emoji: '🏛️',
        bestFor: 'Road Trips / Dinner',
        prompts: [
          'Thought experiment: If our town received one million dollars for ONE upgrade—a huge shady park, bike paths, or a science makerspace—which creates the most long-term value and why?',
          'Estimation challenge! Without searching, estimate how many school buses would fit end-to-end along one mile. Walk through your reasoning aloud!',
          'Media check: Think of an advertisement you saw this week. What emotion was it trying to trigger, and what evidence did it leave out?',
          'Systems question: If every roof in our neighborhood added solar panels, what problem would that solve—and what new engineering challenge (like nighttime storage) would arise?',
          'Gratitude & reflection: Name one hard thing you stuck with this week that made you stronger!',
        ],
      },
      {
        id: 'mental-math',
        title: 'Hands-Free Real-World Math',
        emoji: '🧮',
        bestFor: 'Car Ride / Errands',
        prompts: [
          'Kitchen scaling: A pancake recipe uses three-quarters of a cup of oats. How much do you need to double it?',
          'Grocery detective: Box A is 4 dollars for 20 ounces. Box B is 3 dollars for 10 ounces. Which has the lower unit price per ounce?',
          'Time math: If we start baking at 3:25 PM and the timer needs 45 minutes, what exact time do we pull the tray out?',
          'Probability check: A bag holds 3 red marbles and 7 blue marbles. What percentage chance do you have of drawing red?',
        ],
      },
    ];
  }

  return [
    {
      id: 'pip-says',
      title: 'Hands-Free Pip Says (Simon Says)',
      emoji: '🦉',
      bestFor: 'Living Room / Dinner Prep',
      prompts: [
        'Listen closely! Pip says: touch the top of your head!',
        'Pip says: reach your right hand across to tap your left knee!',
        'Clap your hands twice! Wait — did Pip say it? Freeze if you caught the trick!',
        'Pip says: balance on one foot like a flamingo for three slow counts!',
        'Pip says: take one deep calm belly breath and smile!',
      ],
    },
    {
      id: 'rhyme-hop',
      title: 'Car-Ride Rhyme & Sound Hop',
      emoji: '🐸',
      bestFor: 'Car Ride / Bath',
      prompts: [
        'Think of two words that rhyme with CAT! Take your time…',
        'Now think of two words that rhyme with FROG! Even silly nonsense rhymes count!',
        'I spy something around us that starts with the /s/ sound like SUN! What can you find?',
        'Story starter! Once upon a time, a tiny acorn rolled into a shiny yellow boot… what happened next? Tell your grown-up!',
      ],
    },
  ];
}

export const ScreenFreeAudioMode: React.FC<Props> = ({ ageId, ageLabel }) => {
  const decks = getDecksForAge(ageId);
  const [deckIdx, setDeckIdx] = useState(0);
  const [promptIdx, setPromptIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [pocketDim, setPocketDim] = useState(false);
  const timerRef = useRef<number | null>(null);

  const deck = decks[deckIdx % decks.length];
  const currentPrompt = deck.prompts[promptIdx % deck.prompts.length];
  const pauseSec = Math.max(4, getWaitSeconds() + 3);

  const stopAll = () => {
    setPlaying(false);
    stopSpeaking();
    if (timerRef.current) window.clearTimeout(timerRef.current);
  };

  useEffect(() => {
    return () => {
      stopSpeaking();
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    playNatureSound('sparkle');
    speak(currentPrompt, 0.9);
    timerRef.current = window.setTimeout(() => {
      setPromptIdx((i) => {
        const next = i + 1;
        if (next >= deck.prompts.length) {
          setPlaying(false);
          return 0;
        }
        return next;
      });
    }, (pauseSec + 5) * 1000);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [playing, promptIdx, deckIdx]);

  return (
    <div
      className={`space-y-6 rounded-[34px] border-2 p-6 transition-colors ${
        pocketDim
          ? 'border-[#334A3C] bg-[#16241C] text-[#E9F2EC]'
          : 'story-card bg-gradient-to-br from-[#FFFDF8] to-[#F3EFFA]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold uppercase ${
              pocketDim ? 'bg-[#284234] text-[#BEE3CB]' : 'bg-[#7357A0]/15 text-[#7357A0]'
            }`}
          >
            <Headphones className="h-3.5 w-3.5" /> Screen-Free Audio Play ({ageLabel})
          </span>
          <h3 className={`mt-2 font-display text-2xl font-bold ${pocketDim ? 'text-white' : 'text-[#1F3528]'}`}>
            Car Ride, Bath &amp; Dinner-Prep Voice Player
          </h3>
          <p className={`text-sm font-semibold ${pocketDim ? 'text-[#B2C7BA]' : 'text-[#4D6656]'}`}>
            Place the phone face-down or switch on Pocket Dim Mode — Pip speaks paced prompts with a {pauseSec}s thinking buffer!
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playTapPop();
            setPocketDim((d) => !d);
          }}
          className={`tactile-btn inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-extrabold ${
            pocketDim ? 'bg-[#E9A825] text-[#1F3528]' : 'bg-[#1F3528] text-white'
          }`}
        >
          {pocketDim ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          {pocketDim ? 'Light Mode' : 'Pocket Dim Mode'}
        </button>
      </div>

      {/* Deck Picker */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {decks.map((d, i) => (
          <button
            key={d.id}
            type="button"
            onClick={() => {
              stopAll();
              playTapPop();
              setDeckIdx(i);
              setPromptIdx(0);
            }}
            className={`tactile-btn rounded-2xl border-2 p-4 text-left transition ${
              deckIdx === i
                ? pocketDim
                  ? 'border-[#E9A825] bg-[#243B2E]'
                  : 'border-[#7357A0] bg-[#F3EFFA]'
                : pocketDim
                  ? 'border-[#2E4638] bg-[#1C2E24]'
                  : 'border-[#E4D9C0] bg-white'
            }`}
          >
            <div className="text-3xl">{d.emoji}</div>
            <p className={`mt-1 font-display text-lg font-bold ${pocketDim ? 'text-white' : 'text-[#1F3528]'}`}>
              {d.title}
            </p>
            <p className={`text-xs font-bold ${pocketDim ? 'text-[#9CB6A6]' : 'text-[#5C7365]'}`}>
              Best for: {d.bestFor}
            </p>
          </button>
        ))}
      </div>

      {/* Live Spoken Prompt Stage */}
      <div
        className={`rounded-3xl border-2 p-6 text-center ${
          pocketDim ? 'border-[#2E4638] bg-[#1E3327]' : 'border-[#E4D9C0] bg-white'
        }`}
      >
        <p className={`text-xs font-extrabold uppercase tracking-wider ${pocketDim ? 'text-[#E9A825]' : 'text-[#7357A0]'}`}>
          Prompt {(promptIdx % deck.prompts.length) + 1} of {deck.prompts.length}
        </p>
        <p className={`mt-3 font-display text-2xl font-bold leading-snug ${pocketDim ? 'text-white' : 'text-[#1F3528]'}`}>
          “{currentPrompt}”
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (playing) {
                stopAll();
              } else {
                setPlaying(true);
              }
            }}
            className="tactile-btn inline-flex items-center gap-2 rounded-2xl bg-[#2F6F4E] px-6 py-3.5 font-display text-lg font-bold text-white"
          >
            {playing ? <Square className="h-5 w-5" /> : <Play className="h-5 w-5 fill-current" />}
            {playing ? 'Pause Auto-Play' : 'Start Hands-Free Session'}
          </button>

          <button
            type="button"
            onClick={() => speak(currentPrompt, 0.9)}
            className="tactile-btn inline-flex items-center gap-2 rounded-2xl bg-[#E9A825] px-5 py-3.5 font-display text-base font-bold text-[#1F3528]"
          >
            <Volume2 className="h-5 w-5" /> Speak This Now
          </button>

          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setPromptIdx((i) => (i + 1) % deck.prompts.length);
            }}
            className={`tactile-btn inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 font-display text-base font-bold ${
              pocketDim ? 'bg-[#2C4738] text-white' : 'bg-[#F5EFE1] text-[#1F3528]'
            }`}
          >
            <SkipForward className="h-5 w-5" /> Next Prompt
          </button>
        </div>
      </div>
    </div>
  );
};
