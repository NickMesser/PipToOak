import React from 'react';
import { CheckCircle2, Clock, Sparkles, Home } from 'lucide-react';
import { OffScreenQuest } from '../../types';
import { DOMAIN_MAP } from '../../data/domains';
import { playCelebration, playTapPop } from '../../utils/sound';

interface Props {
  quests: OffScreenQuest[];
  ageLabel: string;
  completedQuests: Record<string, boolean>;
  onToggleQuest: (id: string) => void;
}

export const OffScreenQuestsView: React.FC<Props> = ({
  quests,
  ageLabel,
  completedQuests,
  onToggleQuest,
}) => {
  return (
    <div className="space-y-5">
      <div className="story-card flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-gradient-to-r from-[#EBF5EE] to-[#FDF9F0] p-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold uppercase text-[#2F6F4E]">
            <Home className="h-3.5 w-3.5" /> Screen-to-World Bridge (AAP &amp; Montessori Aligned)
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold text-[#1F3528]">
            Real-World Hands-On Quests for {ageLabel}
          </h3>
          <p className="mt-1 text-sm font-semibold text-[#455F4F]">
            Developmental science is unanimous: real hands, kitchen bowls, picture books, and muddy puddles cement neural pathways deeper than any screen alone. Use simple items already in your home!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {quests.map((q) => {
          const domain = DOMAIN_MAP[q.domain];
          const done = !!completedQuests[q.id];
          return (
            <div
              key={q.id}
              className={`story-card flex flex-col justify-between rounded-[28px] p-6 ${
                done ? 'border-[#8EC29C] bg-[#F5FBF7]' : ''
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      style={{ backgroundColor: domain.bgSoft, color: domain.color }}
                      className="rounded-full px-3 py-1 text-xs font-extrabold"
                    >
                      {domain.icon} {domain.shortName}
                    </span>
                    <span className="rounded-full bg-[#F5EFE1] px-2.5 py-1 text-xs font-bold text-[#455F4F]">
                      📍 {q.setting}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#6E8276]">
                      <Clock className="h-3.5 w-3.5" /> {q.duration}
                    </span>
                  </div>
                </div>

                <h4 className="mt-3 font-display text-2xl font-bold text-[#1F3528]">{q.title}</h4>

                <div className="mt-3">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-[#6E8276]">What You Need</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {q.materials.map((mat) => (
                      <span
                        key={mat}
                        className="rounded-xl border border-[#E8DFCA] bg-[#FDF9F0] px-2.5 py-1 text-xs font-bold text-[#3D5647]"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>

                <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-sm font-semibold text-[#2E4638]">
                  {q.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ol>

                <div className="mt-4 space-y-2 rounded-2xl bg-[#FEF8E8] p-3.5 text-xs">
                  <p className="font-bold text-[#4A3F2D]">
                    <span className="text-[#D96B43]">Vygotsky ZPD Scaffolding Tip:</span> {q.zpdPrompt}
                  </p>
                  <p className="font-semibold text-[#526B5C]">
                    <span className="text-[#2F6F4E]">Research Why:</span> {q.whyItWorks}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!done) playCelebration();
                  else playTapPop();
                  onToggleQuest(q.id);
                }}
                className={`tactile-btn mt-5 flex w-full items-center justify-center gap-2 rounded-2xl py-3 font-display text-base font-bold ${
                  done
                    ? 'bg-[#2F6F4E] text-white'
                    : 'border-2 border-[#E4D9C0] bg-[#F5EFE1] text-[#1F3528] hover:bg-[#EAE0CB]'
                }`}
              >
                {done ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" /> We Did This Together! ✨
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5 text-[#C7821B]" /> Mark Real-World Quest Done
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
