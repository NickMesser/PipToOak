import React, { useState, useEffect, useMemo } from 'react';
import {
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  Lock,
  Unlock,
  Sparkles,
  BookOpen,
  Gamepad2,
  CheckSquare,
  Compass,
  Clock,
  Play,
  HeartHandshake,
} from 'lucide-react';
import { AGE_GROUPS, AGE_MAP } from './data/ages';
import { DOMAINS, DOMAIN_MAP } from './data/domains';
import { ACTIVITIES } from './data/activities';
import { OFF_SCREEN_QUESTS } from './data/quests';
import { ActivityItem, AgeGroupId, DomainId, ProgressState } from './types';
import { playTapPop, setSoundEnabled, setVoiceEnabled } from './utils/sound';
import { GameStageModal } from './components/games/GameStageModal';
import { MilestoneChecklist } from './components/parent/MilestoneChecklist';
import { OffScreenQuestsView } from './components/parent/OffScreenQuestsView';
import { ParentResearchAtlas } from './components/parent/ParentResearchAtlas';

const STORAGE_KEY = 'piptooak_progress_v1';

const DEFAULT_PROGRESS: ProgressState = {
  completedActivities: {},
  checkedMilestones: {},
  completedQuests: {},
  selectedAge: 'age-2',
  toddlerLock: false,
  sessionMinutesCap: 15,
};

type MainTab = 'play' | 'quests' | 'milestones' | 'research';

export function App() {
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
    } catch {
      // ignore storage failure
    }
    return DEFAULT_PROGRESS;
  });

  const [activeTab, setActiveTab] = useState<MainTab>('play');
  const [selectedDomain, setSelectedDomain] = useState<DomainId | 'all'>('all');
  const [activeActivity, setActiveActivity] = useState<ActivityItem | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const [voiceOn, setVoiceOn] = useState(true);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [showWindDown, setShowWindDown] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  // Gentle AAP Session Wind-Down Awareness Timer
  useEffect(() => {
    const id = window.setInterval(() => {
      setSessionSeconds((s) => {
        const next = s + 1;
        if (next === progress.sessionMinutesCap * 60) {
          setShowWindDown(true);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [progress.sessionMinutesCap]);

  const currentAge = AGE_MAP[progress.selectedAge] || AGE_GROUPS[0];

  const ageActivities = useMemo(
    () => ACTIVITIES.filter((a) => a.ageId === currentAge.id),
    [currentAge.id]
  );

  const visibleActivities = useMemo(
    () =>
      selectedDomain === 'all'
        ? ageActivities
        : ageActivities.filter((a) => a.domain === selectedDomain),
    [ageActivities, selectedDomain]
  );

  const ageQuests = useMemo(
    () => OFF_SCREEN_QUESTS.filter((q) => q.ageId === currentAge.id),
    [currentAge.id]
  );

  // Whole-child domain balance counts for selected age
  const domainBalance = useMemo(() => {
    return DOMAINS.map((d) => {
      const acts = ageActivities.filter((a) => a.domain === d.id);
      const done = acts.filter((a) => (progress.completedActivities[a.id] || 0) > 0).length;
      return { domain: d, total: acts.length, done };
    });
  }, [ageActivities, progress.completedActivities]);

  const totalExploredForAge = ageActivities.filter(
    (a) => (progress.completedActivities[a.id] || 0) > 0
  ).length;

  const handleSelectAge = (ageId: AgeGroupId) => {
    playTapPop();
    setSelectedDomain('all');
    setProgress((p) => ({ ...p, selectedAge: ageId }));
  };

  const handleCompleteActivity = (activityId: string) => {
    setProgress((p) => ({
      ...p,
      completedActivities: {
        ...p.completedActivities,
        [activityId]: (p.completedActivities[activityId] || 0) + 1,
      },
    }));
  };

  const handleToggleMilestone = (id: string) => {
    setProgress((p) => ({
      ...p,
      checkedMilestones: {
        ...p.checkedMilestones,
        [id]: !p.checkedMilestones[id],
      },
    }));
  };

  const handleToggleQuest = (id: string) => {
    setProgress((p) => ({
      ...p,
      completedQuests: {
        ...p.completedQuests,
        [id]: !p.completedQuests[id],
      },
    }));
  };

  const formatSession = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="paper-bg min-h-screen pb-16">
      {/* Sticky Warm Header */}
      <header className="sticky top-0 z-30 border-b-2 border-[#E8DFCA] bg-[#FFFDF8]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <img
              src="/images/pip-mascot.jpg"
              alt="Pip the acorn mascot"
              className="h-12 w-12 rounded-2xl border-2 border-[#E4D9C0] object-cover shadow-sm"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-2xl font-bold tracking-tight text-[#1F3528]">
                  Pip<span className="text-[#2F6F4E]">To</span><span className="text-[#D96B43]">Oak</span>
                </h1>
                <span className="hidden rounded-full bg-[#EBF5EE] px-2.5 py-0.5 text-[11px] font-extrabold text-[#2F6F4E] sm:inline-block">
                  Ages 2 → 12 Whole-Child Atlas
                </span>
              </div>
              <p className="text-xs font-bold text-[#5C7365]">
                Research-backed play, milestones &amp; real-life skills — zero bias, zero dark patterns
              </p>
            </div>
          </div>

          {/* Controls: Audio, Voice, Toddler Lock, Calm Timer */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              title="AAP gentle session pacing indicator"
              className="hidden items-center gap-1.5 rounded-2xl border border-[#E8DFCA] bg-[#FDF9F0] px-3 py-2 text-xs font-extrabold text-[#4D6656] md:inline-flex"
            >
              <Clock className="h-3.5 w-3.5 text-[#2F6F4E]" />
              {formatSession(sessionSeconds)} / {progress.sessionMinutesCap}m calm pace
            </span>

            <button
              type="button"
              onClick={() => {
                const next = !soundOn;
                setSoundOn(next);
                setSoundEnabled(next);
              }}
              aria-label="Toggle sound effects"
              className={`tactile-btn inline-flex items-center gap-1.5 rounded-2xl px-3 py-2 text-xs font-extrabold ${
                soundOn ? 'bg-[#EBF5EE] text-[#2F6F4E]' : 'bg-[#F5EFE1] text-[#7A877D]'
              }`}
            >
              {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              <span className="hidden sm:inline">Sounds</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const next = !voiceOn;
                setVoiceOn(next);
                setVoiceEnabled(next);
              }}
              aria-label="Toggle spoken voice prompts"
              className={`tactile-btn inline-flex items-center gap-1.5 rounded-2xl px-3 py-2 text-xs font-extrabold ${
                voiceOn ? 'bg-[#ECF5F9] text-[#3B82A6]' : 'bg-[#F5EFE1] text-[#7A877D]'
              }`}
            >
              {voiceOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
              <span className="hidden sm:inline">Voice</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTapPop();
                setProgress((p) => ({ ...p, toddlerLock: !p.toddlerLock }));
              }}
              title="When ON, games require holding Exit for 1.2s so a 2-year-old gripping the screen doesn't accidentally leave!"
              className={`tactile-btn inline-flex items-center gap-1.5 rounded-2xl px-3 py-2 text-xs font-extrabold ${
                progress.toddlerLock
                  ? 'bg-[#D96B43] text-white'
                  : 'border border-[#E4D9C0] bg-[#FDF9F0] text-[#1F3528]'
              }`}
            >
              {progress.toddlerLock ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
              <span>Toddler Lock {progress.toddlerLock ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Optional AAP Gentle Wind-Down Banner */}
      {showWindDown && (
        <div className="mx-auto mt-4 max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[#E9C483] bg-[#FEF8E8] px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🦉</span>
              <div>
                <p className="font-display text-lg font-bold text-[#1F3528]">
                  Pip is ready to stretch &amp; explore the real world! (15-min AAP gentle check-in)
                </p>
                <p className="text-xs font-semibold text-[#5B4F37]">
                  Short, intentional digital bursts paired with hands-on kitchen, nature, or story play build the strongest brains.
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('quests');
                  setShowWindDown(false);
                }}
                className="tactile-btn rounded-2xl bg-[#2F6F4E] px-4 py-2 text-xs font-bold text-white"
              >
                Try an Off-Screen Quest →
              </button>
              <button
                type="button"
                onClick={() => setShowWindDown(false)}
                className="rounded-2xl bg-white px-3 py-2 text-xs font-bold text-[#455F4F]"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-7xl space-y-7 px-4 pt-6 sm:px-6">
        {/* Clean Age Journey Selector (Pip -> Oak!) */}
        <section aria-label="Choose developmental age stage">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#5C7365]">
              Choose Developmental Stage (Pip → Oak)
            </h2>
            <span className="text-xs font-bold text-[#2F6F4E]">
              🌱 60 Interactive Games • 24+ Real-World Quests • 8 Balanced Curriculums
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
            {AGE_GROUPS.map((age) => {
              const selected = age.id === currentAge.id;
              return (
                <button
                  key={age.id}
                  type="button"
                  onClick={() => handleSelectAge(age.id)}
                  className={`tactile-btn relative flex flex-col items-start rounded-2xl border-2 px-3.5 py-3 text-left transition ${
                    selected
                      ? 'border-[#1F3528] bg-[#1F3528] text-white'
                      : 'border-[#E4D9C0] bg-[#FFFDF8] text-[#1F3528] hover:border-[#2F6F4E]'
                  }`}
                >
                  {age.isCurrentChildDefault && (
                    <span
                      className={`absolute -top-2.5 right-2 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                        selected ? 'bg-[#E9A825] text-[#1F3528]' : 'bg-[#2F6F4E] text-white'
                      }`}
                    >
                      ★ Your 2yo
                    </span>
                  )}
                  <span className="font-display text-lg font-bold leading-tight">{age.label}</span>
                  <span
                    className={`mt-0.5 text-[11px] font-bold ${
                      selected ? 'text-[#DCEADF]' : 'text-[#5C7365]'
                    }`}
                  >
                    {age.stageTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Illustrated Age World Hero Card */}
        <section className="story-card overflow-hidden rounded-[34px]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Hand-Painted Gouache World Scene */}
            <div className="relative min-h-[240px] lg:col-span-5">
              <img
                src={currentAge.heroImage}
                alt={`${currentAge.label} — ${currentAge.stageTitle}`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F3528]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#FFFDF8]/25" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#FFFDF8]/95 px-3.5 py-1 font-display text-sm font-bold text-[#1F3528] shadow">
                  {currentAge.label} • {currentAge.stageTitle}
                </span>
                <span className="rounded-full bg-[#2F6F4E]/95 px-3 py-1 text-xs font-extrabold text-white shadow">
                  {currentAge.monthsOrGrades}
                </span>
              </div>
            </div>

            {/* Developmental Science Summary & Primary Tabs */}
            <div className="flex flex-col justify-between p-6 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF6DF] px-3 py-1 text-xs font-extrabold text-[#9A6513]">
                    <HeartHandshake className="h-3.5 w-3.5" /> Whole-Child Brain Focus
                  </span>
                  <span className="text-xs font-extrabold text-[#2F6F4E]">
                    {totalExploredForAge} / {ageActivities.length} Games Explored at {currentAge.label}
                  </span>
                </div>

                <h2 className="mt-2 font-display text-3xl font-bold text-[#1F3528]">
                  {currentAge.label}: {currentAge.stageTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed font-semibold text-[#3D5647]">
                  {currentAge.brainFocus}
                </p>

                {/* Whole-Child Balance Garden Strip (Zero Bias!) */}
                <div className="mt-4 rounded-2xl border border-[#E8DFCA] bg-[#FDF9F0] p-3">
                  <div className="mb-2 flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wide text-[#5C7365]">
                    <span>Whole-Child Balance Across All 8 Domains</span>
                    <span>Non-competitive curiosity tracker</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
                    {domainBalance.map(({ domain, total, done }) => (
                      <button
                        key={domain.id}
                        type="button"
                        onClick={() => {
                          setActiveTab('play');
                          setSelectedDomain(selectedDomain === domain.id ? 'all' : domain.id);
                        }}
                        title={`${domain.name}: ${done}/${total} explored`}
                        style={{
                          backgroundColor: done > 0 ? domain.bgSoft : '#FFFDF8',
                          borderColor: done > 0 ? domain.color : '#E4D9C0',
                        }}
                        className="flex flex-col items-center rounded-xl border py-1.5 text-center transition hover:scale-105"
                      >
                        <span className="text-base">{domain.icon}</span>
                        <span className="text-[10px] font-extrabold text-[#1F3528]">
                          {done}/{total}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  { id: 'play' as const, label: `Play Games (${ageActivities.length})`, icon: Gamepad2 },
                  { id: 'quests' as const, label: `Real-World Quests (${ageQuests.length})`, icon: Sparkles },
                  { id: 'milestones' as const, label: `Milestones (${currentAge.milestones.length})`, icon: CheckSquare },
                  { id: 'research' as const, label: 'Deep Research Atlas', icon: BookOpen },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        playTapPop();
                        setActiveTab(tab.id);
                      }}
                      className={`tactile-btn inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold transition ${
                        active
                          ? 'bg-[#2F6F4E] text-white'
                          : 'border border-[#E4D9C0] bg-[#F5EFE1] text-[#1F3528] hover:bg-[#EAE0CB]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* TAB 1: INTERACTIVE GAMES SORTED BY DOMAIN */}
        {activeTab === 'play' && (
          <section className="space-y-5">
            {/* Domain Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playTapPop();
                  setSelectedDomain('all');
                }}
                className={`tactile-btn rounded-2xl px-4 py-2.5 text-xs font-extrabold uppercase tracking-wide ${
                  selectedDomain === 'all'
                    ? 'bg-[#1F3528] text-white'
                    : 'border border-[#E4D9C0] bg-[#FFFDF8] text-[#1F3528]'
                }`}
              >
                <Compass className="mr-1.5 inline h-3.5 w-3.5" />
                All 8 Domains ({ageActivities.length})
              </button>
              {DOMAINS.map((d) => {
                const active = selectedDomain === d.id;
                const count = ageActivities.filter((a) => a.domain === d.id).length;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      playTapPop();
                      setSelectedDomain(d.id);
                    }}
                    style={
                      active
                        ? { backgroundColor: d.color, color: '#FFFFFF', borderColor: d.color }
                        : { backgroundColor: d.bgSoft, color: '#1F3528', borderColor: d.borderSoft }
                    }
                    className="tactile-btn rounded-2xl border px-3.5 py-2 text-xs font-extrabold transition"
                  >
                    {d.icon} {d.shortName} ({count})
                  </button>
                );
              })}
            </div>

            {/* Activity Cards Grid */}
            <div
              className={`grid grid-cols-1 gap-5 ${
                currentAge.id === 'age-2'
                  ? 'sm:grid-cols-2 lg:grid-cols-3'
                  : 'sm:grid-cols-2 lg:grid-cols-4'
              }`}
            >
              {visibleActivities.map((act) => {
                const domain = DOMAIN_MAP[act.domain];
                const timesPlayed = progress.completedActivities[act.id] || 0;
                return (
                  <article
                    key={act.id}
                    onClick={() => {
                      playTapPop();
                      setActiveActivity(act);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveActivity(act);
                      }
                    }}
                    className="story-card story-card-interactive group flex cursor-pointer flex-col justify-between rounded-[30px] p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div
                          style={{ backgroundColor: domain.bgSoft, borderColor: domain.borderSoft }}
                          className={`flex items-center justify-center rounded-3xl border-2 transition-transform group-hover:scale-105 ${
                            currentAge.id === 'age-2' ? 'h-16 w-16 text-4xl' : 'h-14 w-14 text-3xl'
                          }`}
                        >
                          {act.emoji}
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span
                            style={{ backgroundColor: domain.bgSoft, color: domain.color }}
                            className="rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
                          >
                            {domain.shortName}
                          </span>
                          {timesPlayed > 0 && (
                            <span className="rounded-full bg-[#EBF5EE] px-2 py-0.5 text-[10px] font-extrabold text-[#2F6F4E]">
                              ✓ Played {timesPlayed}×
                            </span>
                          )}
                        </div>
                      </div>

                      <h3
                        className={`mt-4 font-display font-bold text-[#1F3528] ${
                          currentAge.id === 'age-2' ? 'text-2xl' : 'text-xl'
                        }`}
                      >
                        {act.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-semibold leading-snug text-[#4D6656]">
                        {act.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 space-y-3 border-t border-[#EFE7D6] pt-3">
                      <p className="text-[11px] font-bold leading-snug text-[#6E8276]">
                        🔬 {act.milestoneLinked}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-[#5C7365]">
                          ~{act.durationMinutes} min • {act.isToddlerTouch ? 'Big-Tap Safe' : 'Interactive'}
                        </span>
                        <span
                          style={{ backgroundColor: domain.color }}
                          className="inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-extrabold text-white shadow-sm"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" /> Play
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 2: OFF-SCREEN REAL-WORLD QUESTS */}
        {activeTab === 'quests' && (
          <OffScreenQuestsView
            quests={ageQuests}
            ageLabel={currentAge.label}
            completedQuests={progress.completedQuests}
            onToggleQuest={handleToggleQuest}
          />
        )}

        {/* TAB 3: DEVELOPMENTAL MILESTONES */}
        {activeTab === 'milestones' && (
          <MilestoneChecklist
            age={currentAge}
            checkedMilestones={progress.checkedMilestones}
            onToggleMilestone={handleToggleMilestone}
          />
        )}

        {/* TAB 4: DEEP RESEARCH ATLAS */}
        {activeTab === 'research' && <ParentResearchAtlas />}
      </main>

      {/* Active Game Play Stage Modal */}
      {activeActivity && (
        <GameStageModal
          activity={activeActivity}
          toddlerLock={progress.toddlerLock}
          onClose={() => setActiveActivity(null)}
          onComplete={handleCompleteActivity}
        />
      )}
    </div>
  );
}

export default App;
