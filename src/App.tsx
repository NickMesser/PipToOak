import React, { useState, useEffect, useMemo, useRef } from 'react';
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
  Headphones,
  Printer,
  Users,
  SlidersHorizontal,
  Cloud,
} from 'lucide-react';
import { AGE_GROUPS, AGE_MAP } from './data/ages';
import { DOMAINS, DOMAIN_MAP } from './data/domains';
import { ACTIVITIES } from './data/activities';
import { OFF_SCREEN_QUESTS } from './data/quests';
import {
  AccessibilityPrefs,
  ActivityItem,
  AgeGroupId,
  ChildProfile,
  DomainId,
  FamilyAppState,
} from './types';
import {
  BILINGUAL_META,
  playTapPop,
  setBilingualLang,
  setSoundEnabled,
  setVoiceEnabled,
  setWaitSeconds,
} from './utils/sound';
import { formatAgeLabel, loadFamilyState, saveFamilyState } from './utils/storage';
import {
  CloudUser,
  loadCloudFamilyState,
  saveCloudFamilyState,
  subscribeAuth,
  subscribeCloudFamilyState,
} from './utils/firebase';
import { GameStageModal } from './components/games/GameStageModal';
import { MilestoneChecklist } from './components/parent/MilestoneChecklist';
import { OffScreenQuestsView } from './components/parent/OffScreenQuestsView';
import { ParentResearchAtlas } from './components/parent/ParentResearchAtlas';
import { LivingOakTree } from './components/parent/LivingOakTree';
import { BalancedPlateCard } from './components/parent/BalancedPlateCard';
import { ScreenFreeAudioMode } from './components/parent/ScreenFreeAudioMode';
import { PrintableKitsView } from './components/parent/PrintableKitsView';
import { FamilyHubView } from './components/parent/FamilyHubView';
import { AccessibilityModal } from './components/parent/AccessibilityModal';

type MainTab = 'play' | 'audio' | 'quests' | 'milestones' | 'print' | 'family' | 'research';

export function App() {
  const [family, setFamily] = useState<FamilyAppState>(() => loadFamilyState());
  const [activeTab, setActiveTab] = useState<MainTab>('play');
  const [selectedDomain, setSelectedDomain] = useState<DomainId | 'all'>('all');
  const [activeActivity, setActiveActivity] = useState<ActivityItem | null>(null);
  const [showA11yModal, setShowA11yModal] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [voiceOn, setVoiceOn] = useState(true);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [showWindDown, setShowWindDown] = useState(false);

  // Optional Firebase Cloud Sync state (no-op unless VITE_FIREBASE_* keys are set)
  const [cloudUser, setCloudUser] = useState<CloudUser | null>(null);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle');
  const clientIdRef = useRef(`client-${Math.random().toString(36).slice(2, 10)}`);
  const applyingRemoteRef = useRef(false);
  const saveTimerRef = useRef<number | null>(null);

  // Subscribe to Firebase Parent Auth
  useEffect(() => {
    return subscribeAuth((u) => {
      setCloudUser(u);
      if (!u) setCloudSyncStatus('idle');
    });
  }, []);

  // Load initial cloud family state & subscribe to real-time updates from partner/tablet
  useEffect(() => {
    if (!cloudUser) return;
    let active = true;
    setCloudSyncStatus('syncing');

    loadCloudFamilyState(cloudUser.uid)
      .then((remote) => {
        if (!active) return;
        if (remote) {
          applyingRemoteRef.current = true;
          setFamily(remote);
          setTimeout(() => {
            applyingRemoteRef.current = false;
          }, 50);
          setCloudSyncStatus('synced');
        } else {
          // First sign-in: upload current local family state to establish cloud vault
          saveCloudFamilyState(cloudUser.uid, family, clientIdRef.current)
            .then(() => active && setCloudSyncStatus('synced'))
            .catch(() => active && setCloudSyncStatus('error'));
        }
      })
      .catch(() => active && setCloudSyncStatus('error'));

    const unsub = subscribeCloudFamilyState(cloudUser.uid, clientIdRef.current, (remote) => {
      applyingRemoteRef.current = true;
      setFamily(remote);
      setTimeout(() => {
        applyingRemoteRef.current = false;
      }, 50);
      setCloudSyncStatus('synced');
    });

    return () => {
      active = false;
      unsub();
    };
  }, [cloudUser?.uid]);

  // Sync persistence locally + debounced cloud save (1.5s) when signed in
  useEffect(() => {
    saveFamilyState(family);
    setBilingualLang(family.a11y.bilingualLang);
    setWaitSeconds(family.a11y.waitSeconds);

    if (cloudUser && !applyingRemoteRef.current) {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
      setCloudSyncStatus('syncing');
      saveTimerRef.current = window.setTimeout(() => {
        saveCloudFamilyState(cloudUser.uid, family, clientIdRef.current)
          .then(() => setCloudSyncStatus('synced'))
          .catch(() => setCloudSyncStatus('error'));
      }, 1400);
    }
    return () => {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    };
  }, [family, cloudUser]);

  const handleForceCloudSync = () => {
    if (!cloudUser) return;
    setCloudSyncStatus('syncing');
    saveCloudFamilyState(cloudUser.uid, family, clientIdRef.current)
      .then(() => setCloudSyncStatus('synced'))
      .catch(() => setCloudSyncStatus('error'));
  };

  // Gentle AAP Session Wind-Down Awareness Timer
  useEffect(() => {
    const id = window.setInterval(() => {
      setSessionSeconds((s) => {
        const next = s + 1;
        if (next === family.sessionMinutesCap * 60) {
          setShowWindDown(true);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [family.sessionMinutesCap]);

  const activeChild: ChildProfile =
    family.children.find((c) => c.id === family.activeChildId) || family.children[0];

  const currentAge = AGE_MAP[activeChild.selectedAge] || AGE_GROUPS[1];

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

  // Domain counts across ALL played games + completed quests for the Living Oak Tree!
  const overallDomainCounts = useMemo(() => {
    const counts: Record<DomainId, number> = {
      language: 0,
      math: 0,
      science: 0,
      sel: 0,
      executive: 0,
      life: 0,
      creative: 0,
      motor: 0,
    };
    ACTIVITIES.forEach((a) => {
      if ((activeChild.completedActivities[a.id] || 0) > 0) {
        counts[a.domain] += activeChild.completedActivities[a.id];
      }
    });
    OFF_SCREEN_QUESTS.forEach((q) => {
      if (activeChild.completedQuests[q.id]) {
        counts[q.domain] += 1;
      }
    });
    return counts;
  }, [activeChild.completedActivities, activeChild.completedQuests]);

  const domainBalanceForAge = useMemo(() => {
    return DOMAINS.map((d) => {
      const acts = ageActivities.filter((a) => a.domain === d.id);
      const done = acts.filter((a) => (activeChild.completedActivities[a.id] || 0) > 0).length;
      return { domain: d, total: acts.length, done };
    });
  }, [ageActivities, activeChild.completedActivities]);

  const totalExploredForAge = ageActivities.filter(
    (a) => (activeChild.completedActivities[a.id] || 0) > 0
  ).length;

  const updateChild = (id: string, patch: Partial<ChildProfile>) => {
    setFamily((f) => ({
      ...f,
      children: f.children.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  };

  const handleSelectAge = (ageId: AgeGroupId) => {
    playTapPop();
    setSelectedDomain('all');
    updateChild(activeChild.id, { selectedAge: ageId });
  };

  const handleCompleteActivity = (activityId: string) => {
    updateChild(activeChild.id, {
      completedActivities: {
        ...activeChild.completedActivities,
        [activityId]: (activeChild.completedActivities[activityId] || 0) + 1,
      },
    });
  };

  const handleToggleMilestone = (id: string) => {
    updateChild(activeChild.id, {
      checkedMilestones: {
        ...activeChild.checkedMilestones,
        [id]: !activeChild.checkedMilestones[id],
      },
    });
  };

  const handleToggleQuest = (id: string) => {
    updateChild(activeChild.id, {
      completedQuests: {
        ...activeChild.completedQuests,
        [id]: !activeChild.completedQuests[id],
      },
    });
  };

  const handleAddChild = (child: ChildProfile) => {
    setFamily((f) => ({
      ...f,
      activeChildId: child.id,
      children: [...f.children, child],
    }));
  };

  const handleDeleteChild = (id: string) => {
    setFamily((f) => {
      const remaining = f.children.filter((c) => c.id !== id);
      if (remaining.length === 0) return f;
      return {
        ...f,
        children: remaining,
        activeChildId: f.activeChildId === id ? remaining[0].id : f.activeChildId,
      };
    });
  };

  const formatSession = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const a11yClasses = [
    family.a11y.reducedMotion ? 'a11y-reduced-motion' : '',
    family.a11y.calmPalette ? 'a11y-calm-palette' : '',
    family.a11y.dyslexiaFont ? 'a11y-dyslexia-font' : '',
    family.a11y.highContrast ? 'a11y-high-contrast' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const isToddlerStage = ['age-1', 'age-2-early', 'age-2-late'].includes(currentAge.id);

  return (
    <div className={`paper-bg min-h-screen pb-16 ${a11yClasses}`}>
      {/* Sticky Warm Header */}
      <header className="no-print sticky top-0 z-30 border-b-2 border-[#E8DFCA] bg-[#FFFDF8]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <img
              src="/images/pip-mascot.jpg"
              alt="Pip the acorn mascot"
              className="h-12 w-12 rounded-2xl border-2 border-[#E4D9C0] object-cover shadow-sm"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-bold tracking-tight text-[#1F3528]">
                  Pip<span className="text-[#2F6F4E]">To</span><span className="text-[#D96B43]">Oak</span>
                </h1>
                <button
                  type="button"
                  onClick={() => {
                    playTapPop();
                    setActiveTab('family');
                  }}
                  title="Switch child profile or open Firsts Journal"
                  className="inline-flex items-center gap-1 rounded-full border border-[#B9DCC4] bg-[#EBF5EE] px-2.5 py-0.5 text-xs font-extrabold text-[#2F6F4E] hover:bg-[#DDF0E3]"
                >
                  <span>{activeChild.avatar}</span>
                  <span>{activeChild.name}</span>
                  {formatAgeLabel(activeChild.birthdate) && (
                    <span className="hidden opacity-75 sm:inline">• {formatAgeLabel(activeChild.birthdate)}</span>
                  )}
                </button>
                {cloudUser && (
                  <span
                    title={`Synced via Firebase (${cloudUser.email})`}
                    className="hidden items-center gap-1 rounded-full bg-[#ECF5F9] px-2 py-0.5 text-[10px] font-extrabold text-[#3B82A6] md:inline-flex"
                  >
                    <Cloud className="h-3 w-3" />
                    {cloudSyncStatus === 'syncing' ? 'Syncing…' : 'Synced'}
                  </span>
                )}
              </div>
              <p className="text-xs font-bold text-[#5C7365]">
                Ages 1 → 14 whole-child play, real-life skills &amp; offline PWA atlas
              </p>
            </div>
          </div>

          {/* Controls: Bilingual/A11y, Audio, Voice, Toddler Lock, Calm Timer */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              title="AAP gentle session pacing indicator"
              className="hidden items-center gap-1.5 rounded-2xl border border-[#E8DFCA] bg-[#FDF9F0] px-3 py-2 text-xs font-extrabold text-[#4D6656] xl:inline-flex"
            >
              <Clock className="h-3.5 w-3.5 text-[#2F6F4E]" />
              {formatSession(sessionSeconds)} / {family.sessionMinutesCap}m
            </span>

            <button
              type="button"
              onClick={() => {
                playTapPop();
                setShowA11yModal(true);
              }}
              className="tactile-btn inline-flex items-center gap-1.5 rounded-2xl border border-[#D1C3E8] bg-[#F3EFFA] px-3 py-2 text-xs font-extrabold text-[#5E4388]"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>
                {family.a11y.bilingualLang !== 'none'
                  ? `${BILINGUAL_META[family.a11y.bilingualLang].flag} ${family.a11y.bilingualLang.toUpperCase()}`
                  : 'Bilingual & Comfort'}
              </span>
            </button>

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
              <span className="hidden md:inline">Sound</span>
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
              <span className="hidden md:inline">Voice</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTapPop();
                setFamily((f) => ({ ...f, toddlerLock: !f.toddlerLock }));
              }}
              title="When ON, games require holding Exit for 1.2s so a toddler gripping the screen doesn't accidentally leave!"
              className={`tactile-btn inline-flex items-center gap-1.5 rounded-2xl px-3 py-2 text-xs font-extrabold ${
                family.toddlerLock
                  ? 'bg-[#D96B43] text-white'
                  : 'border border-[#E4D9C0] bg-[#FDF9F0] text-[#1F3528]'
              }`}
            >
              {family.toddlerLock ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
              <span>Lock {family.toddlerLock ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Optional AAP Gentle Wind-Down Banner */}
      {showWindDown && (
        <div className="no-print mx-auto mt-4 max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[#E9C483] bg-[#FEF8E8] px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🦉</span>
              <div>
                <p className="font-display text-lg font-bold text-[#1F3528]">
                  Pip is ready to stretch &amp; explore the real world! (15-min AAP gentle check-in)
                </p>
                <p className="text-xs font-semibold text-[#5B4F37]">
                  Switch to a hands-on Kitchen/Outdoor Quest or Screen-Free Audio Play!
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
                Off-Screen Quests →
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('audio');
                  setShowWindDown(false);
                }}
                className="tactile-btn rounded-2xl bg-[#7357A0] px-4 py-2 text-xs font-bold text-white"
              >
                Screen-Free Audio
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

      <main className="mx-auto max-w-7xl space-y-6 px-4 pt-6 sm:px-6">
        {/* Clean 10-Stage Developmental Age Selector (Ages 1 → 14) */}
        <section aria-label="Choose developmental age stage">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#5C7365]">
              Developmental Journey: Seed (Age 1) → Pip (24–30m / 30–36m) → Mighty Oak (Ages 13–14)
            </h2>
            <span className="text-xs font-bold text-[#2F6F4E]">
              🌱 {ACTIVITIES.length} Playable Games • {OFF_SCREEN_QUESTS.length} Real-World Quests • 10 Stages
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 lg:grid-cols-10">
            {AGE_GROUPS.map((age) => {
              const selected = age.id === currentAge.id;
              return (
                <button
                  key={age.id}
                  type="button"
                  onClick={() => handleSelectAge(age.id)}
                  className={`tactile-btn relative flex flex-col items-start rounded-2xl border-2 px-3 py-2.5 text-left transition ${
                    selected
                      ? 'border-[#1F3528] bg-[#1F3528] text-white'
                      : 'border-[#E4D9C0] bg-[#FFFDF8] text-[#1F3528] hover:border-[#2F6F4E]'
                  }`}
                >
                  {age.isCurrentChildDefault && (
                    <span
                      className={`absolute -top-2.5 right-1.5 rounded-full px-1.5 py-0.5 text-[9px] font-extrabold ${
                        selected ? 'bg-[#E9A825] text-[#1F3528]' : 'bg-[#2F6F4E] text-white'
                      }`}
                    >
                      ★ 2yo
                    </span>
                  )}
                  <span className="font-display text-base font-bold leading-tight">{age.label}</span>
                  <span
                    className={`mt-0.5 line-clamp-1 text-[10px] font-bold ${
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
            <div className="relative min-h-[220px] lg:col-span-5">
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

            <div className="flex flex-col justify-between p-6 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF6DF] px-3 py-1 text-xs font-extrabold text-[#9A6513]">
                    <HeartHandshake className="h-3.5 w-3.5" /> Whole-Child Brain Focus
                  </span>
                  <span className="text-xs font-extrabold text-[#2F6F4E]">
                    {totalExploredForAge} / {ageActivities.length} Explored at {currentAge.label}
                  </span>
                </div>

                <h2 className="mt-2 font-display text-3xl font-bold text-[#1F3528]">
                  {currentAge.label}: {currentAge.stageTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed font-semibold text-[#3D5647]">
                  {currentAge.brainFocus}
                </p>

                {/* Whole-Child Balance Garden Strip */}
                <div className="mt-4 rounded-2xl border border-[#E8DFCA] bg-[#FDF9F0] p-3">
                  <div className="mb-2 flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wide text-[#5C7365]">
                    <span>Balanced 8-Domain Curiosity ({currentAge.label})</span>
                    <span>Tap any icon to filter</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
                    {domainBalanceForAge.map(({ domain, total, done }) => (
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

              {/* Complete 7-Tab Primary Navigation */}
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  { id: 'play' as const, label: `Play (${ageActivities.length})`, icon: Gamepad2 },
                  { id: 'audio' as const, label: 'Screen-Free Audio', icon: Headphones },
                  { id: 'quests' as const, label: `Quests (${ageQuests.length})`, icon: Sparkles },
                  { id: 'milestones' as const, label: `Oak & Milestones`, icon: CheckSquare },
                  { id: 'print' as const, label: 'Printables', icon: Printer },
                  { id: 'family' as const, label: 'Family & Journal', icon: Users },
                  { id: 'research' as const, label: 'Research', icon: BookOpen },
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
                      className={`tactile-btn inline-flex items-center gap-1.5 rounded-2xl px-3.5 py-2.5 text-xs font-extrabold transition sm:text-sm ${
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

        {/* TAB 1: TODAY'S BALANCED PLATE + INTERACTIVE GAMES */}
        {activeTab === 'play' && (
          <div className="space-y-6">
            <BalancedPlateCard
              childName={activeChild.name}
              age={currentAge}
              ageActivities={ageActivities}
              ageQuests={ageQuests}
              completedActivities={activeChild.completedActivities}
              onLaunchGame={(act) => setActiveActivity(act)}
              onJumpToQuests={() => setActiveTab('quests')}
            />

            <section className="space-y-4">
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
                  isToddlerStage ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'
                }`}
              >
                {visibleActivities.map((act) => {
                  const domain = DOMAIN_MAP[act.domain];
                  const timesPlayed = activeChild.completedActivities[act.id] || 0;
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
                              isToddlerStage ? 'h-16 w-16 text-4xl' : 'h-14 w-14 text-3xl'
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
                            isToddlerStage ? 'text-2xl' : 'text-xl'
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
          </div>
        )}

        {/* TAB 2: SCREEN-FREE AUDIO MODE */}
        {activeTab === 'audio' && <ScreenFreeAudioMode ageId={currentAge.id} ageLabel={currentAge.label} />}

        {/* TAB 3: OFF-SCREEN REAL-WORLD QUESTS */}
        {activeTab === 'quests' && (
          <OffScreenQuestsView
            quests={ageQuests}
            ageLabel={currentAge.label}
            completedQuests={activeChild.completedQuests}
            onToggleQuest={handleToggleQuest}
          />
        )}

        {/* TAB 4: LIVING OAK TREE + DEVELOPMENTAL MILESTONES */}
        {activeTab === 'milestones' && (
          <div className="space-y-6">
            <LivingOakTree childName={activeChild.name} domainCounts={overallDomainCounts} />
            <MilestoneChecklist
              age={currentAge}
              checkedMilestones={activeChild.checkedMilestones}
              onToggleMilestone={handleToggleMilestone}
            />
          </div>
        )}

        {/* TAB 5: ONE-CLICK PRINTABLE COMPANION KITS & PEDIATRICIAN SUMMARY */}
        {activeTab === 'print' && <PrintableKitsView child={activeChild} age={currentAge} />}

        {/* TAB 6: MULTI-CHILD FAMILY PROFILES, FIRSTS JOURNAL & CO-OP SHARE */}
        {activeTab === 'family' && (
          <FamilyHubView
            family={family}
            activeChild={activeChild}
            currentAge={currentAge}
            cloudUser={cloudUser}
            cloudSyncStatus={cloudSyncStatus}
            onForceCloudSync={handleForceCloudSync}
            onSelectChild={(id) => setFamily((f) => ({ ...f, activeChildId: id }))}
            onAddChild={handleAddChild}
            onUpdateChild={updateChild}
            onDeleteChild={handleDeleteChild}
            onImportState={(next) => setFamily(next)}
          />
        )}

        {/* TAB 7: DEEP RESEARCH ATLAS */}
        {activeTab === 'research' && <ParentResearchAtlas />}
      </main>

      {/* Active Game Play Stage Modal */}
      {activeActivity && (
        <GameStageModal
          activity={activeActivity}
          toddlerLock={family.toddlerLock}
          onClose={() => setActiveActivity(null)}
          onComplete={handleCompleteActivity}
        />
      )}

      {/* Bilingual & Sensory Comfort Modal */}
      {showA11yModal && (
        <AccessibilityModal
          prefs={family.a11y}
          onChange={(next: AccessibilityPrefs) => setFamily((f) => ({ ...f, a11y: next }))}
          onClose={() => setShowA11yModal(false)}
        />
      )}
    </div>
  );
}

export default App;
