import React, { useState } from 'react';
import { Play, Sparkles, RefreshCw, Moon, Home, Gamepad2 } from 'lucide-react';
import { ActivityItem, AgeGroupProfile, OffScreenQuest } from '../../types';
import { DOMAIN_MAP } from '../../data/domains';
import { playTapPop } from '../../utils/sound';

interface Props {
  childName: string;
  age: AgeGroupProfile;
  ageActivities: ActivityItem[];
  ageQuests: OffScreenQuest[];
  completedActivities: Record<string, number>;
  onLaunchGame: (act: ActivityItem) => void;
  onJumpToQuests: () => void;
}

export const BalancedPlateCard: React.FC<Props> = ({
  childName,
  age,
  ageActivities,
  ageQuests,
  completedActivities,
  onLaunchGame,
  onJumpToQuests,
}) => {
  const [offset, setOffset] = useState(0);

  // Pick least-played activities first so all 8 domains stay naturally balanced!
  const sortedByLeastPlayed = [...ageActivities].sort(
    (a, b) => (completedActivities[a.id] || 0) - (completedActivities[b.id] || 0)
  );

  const suggestedGame = sortedByLeastPlayed[offset % Math.max(1, sortedByLeastPlayed.length)];
  const suggestedQuest =
    ageQuests.find((q) => suggestedGame && q.domain === suggestedGame.domain) ||
    ageQuests[offset % Math.max(1, ageQuests.length)];
  const bedtimePrompt = age.bedtimePrompts[offset % Math.max(1, age.bedtimePrompts.length)];

  if (!suggestedGame) return null;
  const domain = DOMAIN_MAP[suggestedGame.domain];

  return (
    <section className="story-card rounded-[32px] bg-gradient-to-r from-[#FFFDF8] via-[#FEF9EC] to-[#EBF5EE] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2F6F4E] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">
            <Sparkles className="h-3.5 w-3.5" /> Today’s 15-Min Balanced Plate for {childName}
          </span>
          <p className="mt-1 text-xs font-bold text-[#5C7365]">
            Auto-balanced toward your least-explored domain ({domain.icon} {domain.shortName}) — zero prep needed!
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            playTapPop();
            setOffset((o) => o + 1);
          }}
          className="tactile-btn inline-flex items-center gap-1.5 rounded-2xl border border-[#E4D9C0] bg-white px-3.5 py-2 text-xs font-extrabold text-[#1F3528]"
        >
          <RefreshCw className="h-3.5 w-3.5 text-[#2F6F4E]" /> Shuffle Plate
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* 1. Interactive 5-Min Play */}
        <div className="flex flex-col justify-between rounded-3xl border-2 border-[#E4D9C0] bg-white p-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase text-[#D96B43]">
              <Gamepad2 className="h-4 w-4" /> 1. Calm Screen Co-Play (~{suggestedGame.durationMinutes} min)
            </div>
            <h4 className="mt-2 font-display text-xl font-bold text-[#1F3528]">
              {suggestedGame.emoji} {suggestedGame.title}
            </h4>
            <p className="mt-1 text-xs font-semibold text-[#4D6656]">{suggestedGame.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              playTapPop();
              onLaunchGame(suggestedGame);
            }}
            className="tactile-btn mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2F6F4E] py-2.5 text-sm font-bold text-white"
          >
            <Play className="h-4 w-4 fill-current" /> Play Together Now
          </button>
        </div>

        {/* 2. Off-Screen Real-World Quest */}
        <div className="flex flex-col justify-between rounded-3xl border-2 border-[#B9DCC4] bg-[#F4FAF6] p-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase text-[#2F6F4E]">
              <Home className="h-4 w-4" /> 2. Off-Screen Quest ({suggestedQuest?.duration || '10 min'})
            </div>
            <h4 className="mt-2 font-display text-xl font-bold text-[#1F3528]">
              {suggestedQuest ? suggestedQuest.title : 'Real-World Kitchen / Park Adventure'}
            </h4>
            <p className="mt-1 text-xs font-semibold text-[#4D6656]">
              {suggestedQuest
                ? `Setting: ${suggestedQuest.setting} • Need: ${suggestedQuest.materials.slice(0, 2).join(', ')}`
                : suggestedGame.realWorldBridge}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              playTapPop();
              onJumpToQuests();
            }}
            className="tactile-btn mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#B9DCC4] bg-white py-2.5 text-sm font-bold text-[#2F6F4E]"
          >
            See Full Quest Steps →
          </button>
        </div>

        {/* 3. Bedtime Dialogic / Reflection Prompt */}
        <div className="flex flex-col justify-between rounded-3xl border-2 border-[#D1C3E8] bg-[#F7F4FC] p-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase text-[#7357A0]">
              <Moon className="h-4 w-4" /> 3. Bedtime PEER / Conversation Spark
            </div>
            <p className="mt-2 font-display text-base font-bold leading-snug text-[#1F3528]">
              “{bedtimePrompt}”
            </p>
          </div>
          <p className="mt-3 text-[11px] font-bold text-[#6E5C8A]">
            Wait 4–5 warm seconds after asking — rich back-and-forth turns wire vocabulary &amp; emotional closeness!
          </p>
        </div>
      </div>
    </section>
  );
};
