import React from 'react';
import { BookOpenCheck, Compass, Scale } from 'lucide-react';
import { RESEARCH_LIBRARY } from '../../data/researchLibrary';
import { DOMAINS } from '../../data/domains';

const PROGRESSION_MATRIX = [
  {
    age: 'Age 1 (12–24m)',
    language: 'Joint attention, pointing, first 3–15 words',
    math: 'Big vs. little, cup nesting, stacking 2+',
    science: 'Sensorimotor tap/drop switches & peekaboo',
    sel: 'Social referencing, imitating cozy faces',
    executive: 'Object permanence & emerging pause cues',
    life: 'Imitating wiping tray, pushing arm in sleeve',
    creative: 'First pentatonic palm chimes & songs',
    motor: 'Walking, climbing low step, body boops',
  },
  {
    age: '24–30m (Early 2)',
    language: '2-word pairs, book pointing, PEER expansion',
    math: 'Big/small, one/many, Montessori shape nesting',
    science: 'Deterministic cloud/sun/switch cause-effect',
    sel: 'Coregulation, basic feelings, noticing upset',
    executive: 'Stop-and-Go Freeze Dance inhibition',
    life: 'Veggie washing, toy vs. laundry sorting',
    creative: 'Pentatonic xylophone & free sensory play',
    motor: 'Body-part pointing, running, ball kicking',
  },
  {
    age: '30–36m (Late 2)',
    language: '~50 words, noun+verb, pronouns I/me/we',
    math: 'First color mastery, size & sorting pairs',
    science: 'Symbolic pretend play & splash float/sink',
    sel: 'Parallel-to-associative play & "Look at me!"',
    executive: 'Following 2-step instructions (CDC 30m!)',
    life: 'Clean-up routines, twisting lids, loose clothes',
    creative: 'Botanical meadow stamping & rhythms',
    motor: 'Two-foot jumping, page turning, finger trace',
  },
  {
    age: 'Age 3',
    language: 'Who/What/Where/Why, 2+ conversational turns',
    math: 'Perceptual subitizing (1–3), AB patterns',
    science: 'Predict & test (sink/float, animal homes)',
    sel: 'Comforting peers, associative pretend play',
    executive: 'Cognitive rule-switching (color → size)',
    life: 'Weather dressing, hot safety, loose clothes',
    creative: '2–3 beat wooden drum rhythm echoing',
    motor: '1-foot balance, 2-step animal yoga',
  },
  {
    age: 'Age 4',
    language: 'Rhymes, first sounds, story prediction',
    math: 'Subitizing to 4, AAB/ABC patterns, tangrams',
    science: '"What-if" sunlight/water plant tests',
    sel: 'Early Theory of Mind (different likes)',
    executive: 'Pip Says (Simon Says) inhibitory brakes',
    life: 'Table setting, pouring, hot/sharp & 911 basics',
    creative: '2D geometric shape critter composition',
    motor: 'Room treasure maps & spatial prepositions',
  },
  {
    age: 'Age 5',
    language: 'CVC phonics blending & 3-part stories',
    math: 'Conceptual subitizing (5/10-frames part-whole)',
    science: 'Push/pull ramps & surface friction (NGSS)',
    sel: 'Peace Table turn-taking & cooperative rules',
    executive: 'Visual-spatial working memory sequences',
    life: 'Needs vs. Wants, morning/night/yesterday',
    creative: 'Mirror symmetry art & 4-beat melody looms',
    motor: 'One-foot hopping & midline figure-8s',
  },
  {
    age: 'Ages 6–7',
    language: 'Fluent decoding → reading inference',
    math: 'Rows × columns spatial arrays, 90° rotation',
    science: 'Pollinator food-chain interdependence',
    sel: 'Size of the Problem & calm tool matching',
    executive: 'Opposite Day (overriding autopilot)',
    life: 'Spend/Save/Give coin jars & analog clocks',
    creative: 'Mental rotation puzzles & groove grids',
    motor: 'Compass Rose (N/S/E/W) village navigation',
  },
  {
    age: 'Ages 8–9',
    language: 'Greek/Latin roots & evidence sleuthing',
    math: 'Equivalent fractions & kitchen recipe scaling',
    science: 'Fair-Test variable isolation (1 variable!)',
    sel: 'Tone/body cues & cognitive thought reframing',
    executive: 'Dual-rule trail shifting (1→A→2→B)',
    life: 'Grocery unit-price & opportunity cost',
    creative: 'Polyphonic 8-beat chord & groove studio',
    motor: 'Elapsed-time analog schedule planning',
  },
  {
    age: 'Ages 10–12',
    language: 'Epistemic vigilance, ads & fact-checking',
    math: 'Ratios & empirical vs. theoretical probability',
    science: 'Multi-variable watershed systems modeling',
    sel: 'Neutral 3-party conflict mediation prism',
    executive: 'Dependency project planning + curveballs',
    life: 'First-aid triage, home safety & $15 budgeting',
    creative: 'Scaled coordinate eco-park architecture',
    motor: 'Map scale conversion (cm→km) & trail pack',
  },
  {
    age: 'Ages 13–14',
    language: 'Logical fallacies, rhetoric & primary sources',
    math: 'Exponential compound interest & expected value',
    science: 'Clean energy grid & carbon sustainability trade-offs',
    sel: 'Digital boundaries, peer integrity & self-advocacy',
    executive: 'Active recall, spaced repetition & deep work',
    life: 'Paychecks/taxes, full meal cooking & risk',
    creative: 'Walkable civic eco-district urban design',
    motor: 'Backcountry route pacing & offline navigation',
  },
];

export const ParentResearchAtlas: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Unbiased Whole-Child Charter */}
      <div className="story-card rounded-[30px] bg-gradient-to-br from-[#FFFDF8] via-[#F7F3E6] to-[#EBF5EE] p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2F6F4E] px-3.5 py-1 text-xs font-extrabold uppercase text-white">
            <Scale className="h-3.5 w-3.5" /> Zero-Bias Whole-Child Manifesto
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-[#1F3528]">
            <Compass className="h-3.5 w-3.5 text-[#D96B43]" /> 12+ Peer-Reviewed &amp; Institutional Frameworks
          </span>
        </div>
        <h3 className="mt-3 font-display text-3xl font-bold text-[#1F3528]">
          Why PipToOak Balances All 8 Domains Equally
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed font-semibold text-[#3F5748]">
          Decades of longitudinal research (HighScope Perry Preschool, Finnish ECEC, Montessori RCTs, Harvard Executive Function, Hirsh-Pasek &amp; Golinkoff, and Uttal’s 217-study spatial meta-analysis) point to one clear truth: <strong>narrow early academic hothousing fades by Grade 3, while balanced whole-child capability compounds for life.</strong> Cooking, empathy, rhythm, climbing, executive self-control, and curiosity reinforce math and reading rather than competing with them.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {DOMAINS.map((d) => (
            <div
              key={d.id}
              style={{ backgroundColor: d.bgSoft, borderColor: d.borderSoft }}
              className="rounded-2xl border p-3"
            >
              <div className="font-display text-base font-bold text-[#1F3528]">
                {d.icon} {d.shortName}
              </div>
              <p className="mt-1 text-[11px] font-semibold leading-snug text-[#455F4F]">{d.researchAnchor}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Complete Age 2 -> Age 12 Developmental Progression Table */}
      <div className="story-card overflow-hidden rounded-[30px]">
        <div className="border-b border-[#E8DFCA] bg-[#FFFDF8] p-5">
          <h4 className="font-display text-2xl font-bold text-[#1F3528]">
            🗺️ Complete Whole-Child Trajectory Matrix (Ages 1 → 14)
          </h4>
          <p className="text-sm font-semibold text-[#4D6656]">
            How every single real-life skill grows organically from a tiny pip into a resilient oak.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse text-left text-xs">
            <thead>
              <tr className="bg-[#F5EFE1] text-[#1F3528]">
                <th className="p-3 font-extrabold">Stage</th>
                {DOMAINS.map((d) => (
                  <th key={d.id} className="p-3 font-extrabold">
                    {d.icon} {d.shortName}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE7D6]">
              {PROGRESSION_MATRIX.map((row, idx) => (
                <tr key={row.age} className={idx === 1 ? 'bg-[#EBF5EE]/70 font-bold' : 'bg-[#FFFDF8]'}>
                  <td className="p-3 font-display text-sm font-bold text-[#2F6F4E] whitespace-nowrap">
                    {row.age}
                    {idx === 1 && <span className="ml-1.5 rounded-full bg-[#2F6F4E] px-2 py-0.5 text-[10px] text-white">Now</span>}
                  </td>
                  <td className="p-3 text-[#2E4638]">{row.language}</td>
                  <td className="p-3 text-[#2E4638]">{row.math}</td>
                  <td className="p-3 text-[#2E4638]">{row.science}</td>
                  <td className="p-3 text-[#2E4638]">{row.sel}</td>
                  <td className="p-3 text-[#2E4638]">{row.executive}</td>
                  <td className="p-3 text-[#2E4638]">{row.life}</td>
                  <td className="p-3 text-[#2E4638]">{row.creative}</td>
                  <td className="p-3 text-[#2E4638]">{row.motor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Peer-Reviewed Evidence Cards */}
      <div>
        <h4 className="mb-4 flex items-center gap-2 font-display text-2xl font-bold text-[#1F3528]">
          <BookOpenCheck className="h-6 w-6 text-[#2F6F4E]" />
          The 12 Scientific Pillars Behind PipToOak
        </h4>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {RESEARCH_LIBRARY.map((item) => (
            <div key={item.id} className="story-card rounded-[26px] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#EBF5EE] px-2.5 py-0.5 text-[11px] font-extrabold text-[#2F6F4E]">
                  {item.ageSpan}
                </span>
                <span className="text-[11px] font-bold text-[#6E8276]">{item.authorsOrOrg}</span>
              </div>
              <h5 className="mt-2 font-display text-lg font-bold text-[#1F3528]">{item.title}</h5>
              <p className="mt-2 text-xs leading-relaxed font-semibold text-[#3F5748]">{item.coreFinding}</p>
              <div className="mt-3 space-y-1 rounded-2xl bg-[#FDF9F0] p-3 text-xs">
                <p className="font-semibold text-[#4D6656]">
                  <strong className="text-[#D96B43]">Why Unbiased:</strong> {item.whyUnbiased}
                </p>
                <p className="font-semibold text-[#4D6656]">
                  <strong className="text-[#2F6F4E]">Built into PipToOak:</strong> {item.appliedInPipToOak}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
