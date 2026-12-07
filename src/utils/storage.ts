import { AgeGroupId, ChildProfile, FamilyAppState } from '../types';

const STORAGE_KEY_V2 = 'piptooak_family_v2';
const LEGACY_KEY_V1 = 'piptooak_progress_v1';

export function computeAgeMonths(birthdate: string): number | null {
  if (!birthdate) return null;
  const dob = new Date(birthdate + 'T00:00:00');
  if (Number.isNaN(dob.getTime())) return null;
  const now = new Date();
  const months = (now.getFullYear() - dob.getFullYear()) * 12 + (now.getMonth() - dob.getMonth());
  return Math.max(0, months);
}

export function mapMonthsToAgeStage(months: number): AgeGroupId {
  if (months < 24) return 'age-1';
  if (months < 30) return 'age-2-early';
  if (months < 36) return 'age-2-late';
  if (months < 48) return 'age-3';
  if (months < 60) return 'age-4';
  if (months < 72) return 'age-5';
  if (months < 96) return 'age-6-7';
  if (months < 120) return 'age-8-9';
  if (months < 156) return 'age-10-12';
  return 'age-13-14';
}

export function createDefaultChild(name = 'Little Explorer', ageId: AgeGroupId = 'age-2-early', avatar = '🌰'): ChildProfile {
  // Default birthdate ~26 months ago so auto-age displays naturally
  const d = new Date();
  d.setMonth(d.getMonth() - 26);
  const birthdate = d.toISOString().slice(0, 10);

  return {
    id: `child-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    birthdate,
    avatar,
    selectedAge: ageId,
    completedActivities: {},
    checkedMilestones: {},
    completedQuests: {},
    journal: [
      {
        id: 'j-welcome',
        date: new Date().toISOString().slice(0, 10),
        domain: 'language',
        title: 'Started our PipToOak journey!',
        note: 'Exploring whole-child play, real-world kitchen quests, and joyful curiosity together.',
      },
    ],
    zpdLevels: {},
  };
}

export function createDefaultFamilyState(): FamilyAppState {
  const firstChild = createDefaultChild('Little Pip (Age 2)', 'age-2-early', '🌰');
  return {
    version: 2,
    activeChildId: firstChild.id,
    children: [firstChild],
    toddlerLock: false,
    sessionMinutesCap: 15,
    a11y: {
      reducedMotion: false,
      calmPalette: false,
      dyslexiaFont: false,
      highContrast: false,
      waitSeconds: 3,
      bilingualLang: 'none',
    },
  };
}

export function loadFamilyState(): FamilyAppState {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as FamilyAppState;
      if (parsed && Array.isArray(parsed.children) && parsed.children.length > 0) {
        return {
          ...createDefaultFamilyState(),
          ...parsed,
          a11y: { ...createDefaultFamilyState().a11y, ...(parsed.a11y || {}) },
        };
      }
    }

    // Graceful migration from v1 single-child progress
    const rawV1 = localStorage.getItem(LEGACY_KEY_V1);
    if (rawV1) {
      const v1 = JSON.parse(rawV1);
      const base = createDefaultFamilyState();
      const mappedAge: AgeGroupId = v1.selectedAge === 'age-2' ? 'age-2-early' : (v1.selectedAge || 'age-2-early');
      base.children[0] = {
        ...base.children[0],
        selectedAge: mappedAge,
        completedActivities: v1.completedActivities || {},
        checkedMilestones: v1.checkedMilestones || {},
        completedQuests: v1.completedQuests || {},
      };
      base.toddlerLock = !!v1.toddlerLock;
      return base;
    }
  } catch {
    // fallback to clean state
  }
  return createDefaultFamilyState();
}

export function saveFamilyState(state: FamilyAppState) {
  try {
    localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(state));
  } catch {
    // ignore quota error
  }
}

export function formatAgeLabel(birthdate: string): string {
  const m = computeAgeMonths(birthdate);
  if (m === null) return '';
  if (m < 36) return `${m} months`;
  const yrs = Math.floor(m / 12);
  const rem = m % 12;
  return rem > 0 ? `${yrs}y ${rem}m` : `${yrs} years`;
}
