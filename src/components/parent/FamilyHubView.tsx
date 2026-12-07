import React, { useState } from 'react';
import {
  Users,
  Plus,
  BookHeart,
  Trash2,
  Download,
  Upload,
  Share2,
  Check,
  ShieldCheck,
  Calendar,
  Cloud,
  CloudOff,
  LogOut,
  LogIn,
} from 'lucide-react';
import { AgeGroupProfile, ChildProfile, DomainId, FamilyAppState, JournalEntry } from '../../types';
import { DOMAINS, DOMAIN_MAP } from '../../data/domains';
import { AGE_GROUPS } from '../../data/ages';
import { OFF_SCREEN_QUESTS } from '../../data/quests';
import { computeAgeMonths, createDefaultChild, formatAgeLabel, mapMonthsToAgeStage } from '../../utils/storage';
import { playCelebration, playTapPop } from '../../utils/sound';
import {
  CloudUser,
  isFirebaseConfigured,
  signInWithEmail,
  signInWithGoogle,
  signOutParent,
  signUpWithEmail,
} from '../../utils/firebase';

interface Props {
  family: FamilyAppState;
  activeChild: ChildProfile;
  currentAge: AgeGroupProfile;
  cloudUser: CloudUser | null;
  cloudSyncStatus: 'idle' | 'syncing' | 'synced' | 'error';
  onForceCloudSync: () => void;
  onSelectChild: (id: string) => void;
  onAddChild: (child: ChildProfile) => void;
  onUpdateChild: (id: string, patch: Partial<ChildProfile>) => void;
  onDeleteChild: (id: string) => void;
  onImportState: (next: FamilyAppState) => void;
}

const AVATARS = ['🌰', '🐻', '🦊', '🦆', '🐸', '🦉', '🌻', '🦋'];

export const FamilyHubView: React.FC<Props> = ({
  family,
  activeChild,
  currentAge,
  cloudUser,
  cloudSyncStatus,
  onForceCloudSync,
  onSelectChild,
  onAddChild,
  onUpdateChild,
  onDeleteChild,
  onImportState,
}) => {
  // New Child form
  const [newName, setNewName] = useState('');
  const [newDob, setNewDob] = useState('');
  const [newAvatar, setNewAvatar] = useState(AVATARS[1]);

  // Journal form
  const [jTitle, setJTitle] = useState('');
  const [jNote, setJNote] = useState('');
  const [jDomain, setJDomain] = useState<DomainId>('language');

  // Firebase Parent Cloud Auth form
  const [authEmail, setAuthEmail] = useState('');
  const [authPass, setAuthPass] = useState('');
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [copiedCoop, setCopiedCoop] = useState(false);
  const [importStatus, setImportStatus] = useState('');

  const firebaseReady = isFirebaseConfigured();

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setAuthBusy(true);
    try {
      await signInWithGoogle();
      playCelebration();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google sign-in failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail.trim() || authPass.length < 6) {
      setAuthError('Please enter a valid email and a password of at least 6 characters.');
      return;
    }
    setAuthError('');
    setAuthBusy(true);
    try {
      if (authMode === 'signup') {
        await signUpWithEmail(authEmail.trim(), authPass);
      } else {
        await signInWithEmail(authEmail.trim(), authPass);
      }
      setAuthPass('');
      playCelebration();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleCreateChild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    playCelebration();
    const months = computeAgeMonths(newDob);
    const stage = months !== null ? mapMonthsToAgeStage(months) : 'age-2-early';
    const created = createDefaultChild(newName.trim(), stage, newAvatar);
    if (newDob) created.birthdate = newDob;
    onAddChild(created);
    setNewName('');
    setNewDob('');
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jTitle.trim()) return;
    playCelebration();
    const entry: JournalEntry = {
      id: `j-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      domain: jDomain,
      title: jTitle.trim(),
      note: jNote.trim() || 'Captured in our PipToOak Firsts Journal!',
    };
    onUpdateChild(activeChild.id, { journal: [entry, ...activeChild.journal] });
    setJTitle('');
    setJNote('');
  };

  const handleCopyCoopSummary = async () => {
    playTapPop();
    const ageQuests = OFF_SCREEN_QUESTS.filter((q) => q.ageId === currentAge.id).slice(0, 2);
    const nextMilestones = currentAge.milestones
      .filter((m) => !activeChild.checkedMilestones[m.id])
      .slice(0, 3);
    const summary = [
      `🌰 PipToOak Weekly Co-Op & Grandparent Focus — ${activeChild.name} (${currentAge.label}: ${currentAge.stageTitle})`,
      '',
      `Brain Focus: ${currentAge.brainFocus}`,
      '',
      'Top Milestones We Are Practicing Playfully:',
      ...nextMilestones.map((m) => `• [${m.subStage}] ${m.statement}`),
      '',
      'Hands-On Off-Screen Quests Anyone Can Do Together:',
      ...ageQuests.map((q) => `• ${q.title} (${q.setting}, ${q.duration}): ${q.steps[0]}`),
      '',
      `Bedtime / Snack-Time Prompt: "${currentAge.bedtimePrompts[0]}"`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedCoop(true);
      setTimeout(() => setCopiedCoop(false), 2500);
    } catch {
      // fallback
    }
  };

  const handleExportJson = () => {
    playTapPop();
    const blob = new Blob([JSON.stringify(family, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `piptooak-family-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as FamilyAppState;
        if (parsed && parsed.version === 2 && Array.isArray(parsed.children) && parsed.children.length > 0) {
          onImportState(parsed);
          setImportStatus('✅ Family backup restored cleanly!');
          playCelebration();
        } else {
          setImportStatus('⚠️ File did not look like a valid PipToOak v2 backup.');
        }
      } catch {
        setImportStatus('⚠️ Could not read JSON file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      {/* Optional Firebase Parent Cloud Sync Card */}
      <div className="story-card rounded-[28px] bg-gradient-to-r from-[#ECF5F9] via-[#FFFDF8] to-[#EBF5EE] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-[#1F3528]">
              {cloudUser ? <Cloud className="h-6 w-6 text-[#2F6F4E]" /> : <CloudOff className="h-6 w-6 text-[#3B82A6]" />}
              Parent Cloud Sync (Firebase)
            </h3>
            <p className="mt-1 text-xs font-semibold text-[#4D6656]">
              Optional! Keep everything 100% local on this device, OR sign in as a parent to sync milestones, Living Oak &amp; Firsts Journal automatically across phone, partner’s phone, and tablet.
            </p>
          </div>

          {cloudUser && (
            <span className="rounded-full bg-[#EBF5EE] px-3 py-1 text-xs font-extrabold text-[#2F6F4E]">
              {cloudSyncStatus === 'syncing'
                ? '☁️ Syncing…'
                : cloudSyncStatus === 'error'
                  ? '⚠️ Offline (saved locally)'
                  : '☁️ Synced across devices'}
            </span>
          )}
        </div>

        {!firebaseReady ? (
          <div className="mt-4 rounded-2xl border border-[#BDDCEB] bg-white/90 p-4 text-xs font-semibold text-[#3D5647]">
            <strong>Local-Only Mode Active:</strong> PipToOak works completely offline with zero account required. To enable cross-device Firebase Auth &amp; Firestore sync, add your 6 Firebase Web App keys to <code>.env.local</code> (or GitHub Actions secrets) following <code>docs/FIREBASE_DEPLOY.md</code>.
          </div>
        ) : cloudUser ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B9DCC4] bg-white p-4">
            <div>
              <p className="font-display text-base font-bold text-[#1F3528]">
                Signed in as {cloudUser.displayName || cloudUser.email}
              </p>
              <p className="text-xs font-semibold text-[#526B5C]">
                Private family vault locked strictly to your parent account (<code>firestore.rules</code>).
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onForceCloudSync}
                className="tactile-btn rounded-xl bg-[#2F6F4E] px-4 py-2 text-xs font-bold text-white"
              >
                Sync Now
              </button>
              <button
                type="button"
                onClick={() => signOutParent()}
                className="tactile-btn inline-flex items-center gap-1.5 rounded-xl border border-[#E4D9C0] bg-[#FDF9F0] px-4 py-2 text-xs font-bold text-[#1F3528]"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="flex flex-col justify-center rounded-2xl border border-[#E4D9C0] bg-white p-4 md:col-span-5">
              <p className="text-xs font-bold text-[#4D6656]">Fastest 1-Click Parent Sign-In:</p>
              <button
                type="button"
                disabled={authBusy}
                onClick={handleGoogleSignIn}
                className="tactile-btn mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1F3528] py-3 font-display text-sm font-bold text-white disabled:opacity-60"
              >
                <LogIn className="h-4 w-4" /> Continue with Google
              </button>
            </div>

            <form onSubmit={handleEmailAuth} className="space-y-2 rounded-2xl border border-[#E4D9C0] bg-white p-4 md:col-span-7">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-[#3B82A6]">
                  {authMode === 'signin' ? 'Or Sign In with Email' : 'Create Parent Account'}
                </span>
                <button
                  type="button"
                  onClick={() => setAuthMode((m) => (m === 'signin' ? 'signup' : 'signin'))}
                  className="text-xs font-bold text-[#2F6F4E] underline"
                >
                  {authMode === 'signin' ? 'Need an account? Sign up' : 'Already have one? Sign in'}
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="email"
                  placeholder="Parent email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="rounded-xl border border-[#E4D9C0] bg-[#FDF9F0] px-3 py-2 text-xs font-bold outline-none focus:border-[#2F6F4E]"
                />
                <input
                  type="password"
                  placeholder="Password (6+ chars)"
                  value={authPass}
                  onChange={(e) => setAuthPass(e.target.value)}
                  className="rounded-xl border border-[#E4D9C0] bg-[#FDF9F0] px-3 py-2 text-xs font-bold outline-none focus:border-[#2F6F4E]"
                />
              </div>
              <button
                type="submit"
                disabled={authBusy}
                className="tactile-btn rounded-xl bg-[#3B82A6] px-4 py-2 text-xs font-bold text-white disabled:opacity-60"
              >
                {authMode === 'signin' ? 'Sign In & Sync' : 'Create Parent Account'}
              </button>
              {authError && <p className="text-xs font-bold text-[#D96B43]">{authError}</p>}
            </form>
          </div>
        )}
      </div>

      {/* Multi-Child Profile Manager */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="story-card rounded-[28px] p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-[#1F3528]">
              <Users className="h-6 w-6 text-[#2F6F4E]" /> Family Profiles
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF5EE] px-3 py-1 text-xs font-extrabold text-[#2F6F4E]">
              <ShieldCheck className="h-3.5 w-3.5" /> 100% Local &amp; COPPA-Safe
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {family.children.map((ch) => {
              const active = ch.id === activeChild.id;
              const ageStr = formatAgeLabel(ch.birthdate);
              const stageObj = AGE_GROUPS.find((a) => a.id === ch.selectedAge);
              return (
                <div
                  key={ch.id}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 p-4 transition ${
                    active ? 'border-[#2F6F4E] bg-[#EBF5EE]' : 'border-[#E8DFCA] bg-[#FFFDF8]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      playTapPop();
                      onSelectChild(ch.id);
                    }}
                    className="flex flex-1 items-center gap-3 text-left"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">
                      {ch.avatar}
                    </span>
                    <div>
                      <p className="font-display text-lg font-bold text-[#1F3528]">
                        {ch.name} {active && <span className="ml-1 text-xs text-[#2F6F4E]">(Active)</span>}
                      </p>
                      <p className="text-xs font-bold text-[#526B5C]">
                        {ageStr ? `${ageStr} • ` : ''}
                        Stage: {stageObj?.label} ({stageObj?.stageTitle}) • {Object.keys(ch.completedActivities).length} games explored
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-2">
                    <label className="flex items-center gap-1 rounded-xl border border-[#E4D9C0] bg-white px-2.5 py-1.5 text-xs font-bold text-[#455F4F]">
                      <Calendar className="h-3.5 w-3.5 text-[#2F6F4E]" />
                      <input
                        type="date"
                        value={ch.birthdate}
                        onChange={(e) => {
                          const dob = e.target.value;
                          const m = computeAgeMonths(dob);
                          onUpdateChild(ch.id, {
                            birthdate: dob,
                            ...(m !== null ? { selectedAge: mapMonthsToAgeStage(m) } : {}),
                          });
                        }}
                        className="bg-transparent text-xs font-bold outline-none"
                      />
                    </label>
                    {family.children.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onDeleteChild(ch.id)}
                        aria-label={`Remove ${ch.name}`}
                        className="rounded-xl bg-[#FDF1EB] p-2 text-[#D96B43] hover:bg-[#FADFD4]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Add Sibling Form */}
        <form onSubmit={handleCreateChild} className="story-card flex flex-col justify-between rounded-[28px] bg-[#FEF8E8] p-6 lg:col-span-5">
          <div className="space-y-3">
            <h4 className="flex items-center gap-2 font-display text-xl font-bold text-[#1F3528]">
              <Plus className="h-5 w-5 text-[#D96B43]" /> Add Child / Sibling
            </h4>
            <p className="text-xs font-semibold text-[#5C4E37]">
              Enter a birthdate and PipToOak automatically selects their exact developmental stage (from 12–24m through Ages 13–14)!
            </p>
            <input
              type="text"
              placeholder="Child’s name or nickname"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full rounded-2xl border-2 border-[#E4D9C0] bg-white px-4 py-2.5 text-sm font-bold text-[#1F3528] outline-none focus:border-[#2F6F4E]"
            />
            <div>
              <label className="text-xs font-extrabold text-[#5C4E37]">Birthdate (auto-matches stage)</label>
              <input
                type="date"
                value={newDob}
                onChange={(e) => setNewDob(e.target.value)}
                className="mt-1 w-full rounded-2xl border-2 border-[#E4D9C0] bg-white px-4 py-2 text-sm font-bold text-[#1F3528] outline-none focus:border-[#2F6F4E]"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {AVATARS.map((av) => (
                <button
                  key={av}
                  type="button"
                  onClick={() => setNewAvatar(av)}
                  className={`h-10 w-10 rounded-xl border-2 text-xl ${
                    newAvatar === av ? 'border-[#2F6F4E] bg-[#EBF5EE]' : 'border-[#E4D9C0] bg-white'
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="tactile-btn mt-4 w-full rounded-2xl bg-[#D96B43] py-3 font-display text-base font-bold text-white"
          >
            + Create Child Profile
          </button>
        </form>
      </div>

      {/* "Firsts" Memory Journal */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <form onSubmit={handleAddMemory} className="story-card space-y-3 rounded-[28px] p-6 lg:col-span-5">
          <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-[#1F3528]">
            <BookHeart className="h-6 w-6 text-[#B84B6E]" /> Log a “Firsts” Memory
          </h3>
          <p className="text-xs font-semibold text-[#4D6656]">
            Capture sweet milestones &amp; quotes for {activeChild.name} — automatically included in your printable Pediatrician Visit Summary!
          </p>
          <input
            type="text"
            placeholder='e.g., Said "Yellow duck splash!" all by himself'
            value={jTitle}
            onChange={(e) => setJTitle(e.target.value)}
            className="w-full rounded-2xl border-2 border-[#E4D9C0] bg-[#FDF9F0] px-4 py-2.5 text-sm font-bold outline-none focus:border-[#2F6F4E]"
          />
          <textarea
            rows={2}
            placeholder="Optional moment detail (where it happened, how they smiled…)"
            value={jNote}
            onChange={(e) => setJNote(e.target.value)}
            className="w-full rounded-2xl border-2 border-[#E4D9C0] bg-[#FDF9F0] px-4 py-2.5 text-sm font-semibold outline-none focus:border-[#2F6F4E]"
          />
          <select
            value={jDomain}
            onChange={(e) => setJDomain(e.target.value as DomainId)}
            className="w-full rounded-2xl border-2 border-[#E4D9C0] bg-[#FDF9F0] px-4 py-2.5 text-sm font-bold"
          >
            {DOMAINS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.icon} {d.name}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="tactile-btn w-full rounded-2xl bg-[#B84B6E] py-3 font-display text-base font-bold text-white"
          >
            💛 Save to {activeChild.name}’s Journal
          </button>
        </form>

        <div className="story-card rounded-[28px] p-6 lg:col-span-7">
          <h4 className="font-display text-xl font-bold text-[#1F3528]">
            {activeChild.name}’s Memory Timeline ({activeChild.journal.length})
          </h4>
          <div className="mt-3 max-h-72 space-y-2.5 overflow-y-auto pr-1">
            {activeChild.journal.map((entry) => {
              const dom = DOMAIN_MAP[entry.domain];
              return (
                <div key={entry.id} className="flex items-start justify-between gap-3 rounded-2xl border border-[#E8DFCA] bg-[#FDF9F0] p-3.5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#526B5C]">
                        {entry.date}
                      </span>
                      <span
                        style={{ backgroundColor: dom.bgSoft, color: dom.color }}
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
                      >
                        {dom.icon} {dom.shortName}
                      </span>
                    </div>
                    <p className="mt-1 font-display text-base font-bold text-[#1F3528]">{entry.title}</p>
                    <p className="text-xs font-semibold text-[#4D6656]">{entry.note}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateChild(activeChild.id, {
                        journal: activeChild.journal.filter((x) => x.id !== entry.id),
                      })
                    }
                    className="rounded-lg p-1.5 text-[#9AA99F] hover:text-[#D96B43]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Co-Op / Grandparent Weekly Share + Privacy-First Local Backup */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="story-card rounded-[28px] bg-[#EBF5EE] p-6">
          <h4 className="flex items-center gap-2 font-display text-xl font-bold text-[#1F3528]">
            <Share2 className="h-5 w-5 text-[#2F6F4E]" /> Grandparent &amp; Preschool Co-Op Share
          </h4>
          <p className="mt-1 text-xs font-semibold text-[#3D5647]">
            Copy a warm 1-paragraph summary of {activeChild.name}’s current stage, top milestones, and 2 off-screen quests to text to grandparents, babysitters, or a Montessori guide!
          </p>
          <button
            type="button"
            onClick={handleCopyCoopSummary}
            className="tactile-btn mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#2F6F4E] px-5 py-3 text-sm font-bold text-white"
          >
            {copiedCoop ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
            {copiedCoop ? 'Copied Weekly Co-Op Note!' : 'Copy Weekly Focus Note'}
          </button>
        </div>

        <div className="story-card rounded-[28px] p-6">
          <h4 className="flex items-center gap-2 font-display text-xl font-bold text-[#1F3528]">
            <ShieldCheck className="h-5 w-5 text-[#3B82A6]" /> Private Local Backup (COPPA-First)
          </h4>
          <p className="mt-1 text-xs font-semibold text-[#4D6656]">
            Zero ads, zero trackers, zero cloud accounts required. Your family’s milestones and journal live privately on this device—export or transfer between tablets anytime!
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="tactile-btn inline-flex items-center gap-2 rounded-2xl bg-[#3B82A6] px-4 py-2.5 text-xs font-bold text-white"
            >
              <Download className="h-4 w-4" /> Export Family JSON
            </button>
            <label className="tactile-btn inline-flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#E4D9C0] bg-[#FDF9F0] px-4 py-2.5 text-xs font-bold text-[#1F3528]">
              <Upload className="h-4 w-4 text-[#2F6F4E]" /> Restore Backup JSON
              <input type="file" accept="application/json" onChange={handleImportJson} className="hidden" />
            </label>
          </div>
          {importStatus && <p className="mt-2 text-xs font-bold text-[#2F6F4E]">{importStatus}</p>}
        </div>
      </div>
    </div>
  );
};
