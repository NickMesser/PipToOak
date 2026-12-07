import React from 'react';
import { CheckCircle2, Circle, Lightbulb, ShieldCheck } from 'lucide-react';
import { AgeGroupProfile } from '../../types';
import { DOMAIN_MAP } from '../../data/domains';
import { playTapPop } from '../../utils/sound';

interface Props {
  age: AgeGroupProfile;
  checkedMilestones: Record<string, boolean>;
  onToggleMilestone: (id: string) => void;
}

export const MilestoneChecklist: React.FC<Props> = ({ age, checkedMilestones, onToggleMilestone }) => {
  const checkedCount = age.milestones.filter((m) => checkedMilestones[m.id]).length;

  return (
    <div className="space-y-6">
      {/* Stage Summary & Excel Playbook */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="story-card rounded-[28px] p-6 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[#EBF5EE] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#2F6F4E]">
              {age.monthsOrGrades}
            </span>
            <span className="text-sm font-extrabold text-[#2F6F4E]">
              {checkedCount} / {age.milestones.length} Milestones Observed
            </span>
          </div>
          <h3 className="mt-3 font-display text-2xl font-bold text-[#1F3528]">
            What Helps a {age.label} Child Truly Excel
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#3F5748]">{age.developmentalSummary}</p>

          <ul className="mt-4 space-y-2.5">
            {age.whatHelpsExcel.map((tip, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm font-semibold text-[#1F3528]">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#C7821B]" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="story-card flex flex-col justify-between rounded-[28px] bg-[#FEF8E8] p-6">
          <div>
            <div className="flex items-center gap-2 font-display text-lg font-bold text-[#1F3528]">
              <ShieldCheck className="h-5 w-5 text-[#2F6F4E]" />
              Research-Backed Screen &amp; Brain Guidance
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#4A3F2D]">{age.aapGuidance}</p>
            <div className="mt-4">
              <p className="text-xs font-extrabold uppercase tracking-wide text-[#8A6728]">Frameworks Synthesized</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {age.pedagogySynthesis.map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-[#E7D5AA] bg-white px-2.5 py-1 text-xs font-bold text-[#3F5748]"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-4 rounded-2xl bg-white/80 p-3 text-xs font-semibold text-[#526B5C]">
            <strong>CDC “Act Early” Note:</strong> Milestones are a helpful conversation starter, not a clinical test. Every child develops on a unique curve—share observations with your pediatrician at well-child visits (including the AAP 30-month check!).
          </p>
        </div>
      </div>

      {/* Interactive Milestone Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {age.milestones.map((m) => {
          const checked = !!checkedMilestones[m.id];
          const domain = DOMAIN_MAP[m.domain];
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                playTapPop();
                onToggleMilestone(m.id);
              }}
              className={`story-card story-card-interactive flex items-start gap-4 rounded-[26px] p-5 text-left transition ${
                checked ? 'border-[#8EC29C] bg-[#F3FAF5]' : ''
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {checked ? (
                  <CheckCircle2 className="h-7 w-7 text-[#2F6F4E]" />
                ) : (
                  <Circle className="h-7 w-7 text-[#CBBFA4]" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#F5EFE1] px-2.5 py-0.5 text-xs font-extrabold text-[#1F3528]">
                    {m.subStage}
                  </span>
                  <span
                    style={{ backgroundColor: domain.bgSoft, color: domain.color }}
                    className="rounded-full px-2.5 py-0.5 text-xs font-extrabold"
                  >
                    {domain.icon} {domain.shortName}
                  </span>
                  <span className="text-[11px] font-bold text-[#6E8276]">{m.source}</span>
                </div>
                <p className="mt-2 font-display text-lg font-semibold text-[#1F3528]">{m.statement}</p>
                <p className="mt-1.5 text-xs font-semibold text-[#4D6656]">
                  <strong className="text-[#2F6F4E]">Playful Practice:</strong> {m.practiceTip}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
