export type AgeGroupId =
  | 'age-1'
  | 'age-2-early'
  | 'age-2-late'
  | 'age-3'
  | 'age-4'
  | 'age-5'
  | 'age-6-7'
  | 'age-8-9'
  | 'age-10-12'
  | 'age-13-14';

export type DomainId =
  | 'language'
  | 'math'
  | 'science'
  | 'sel'
  | 'executive'
  | 'life'
  | 'creative'
  | 'motor';

export type GameEngineId =
  | 'living-book'
  | 'toddler-meadow'
  | 'two-word-story'
  | 'body-bounce'
  | 'practical-life'
  | 'math-garden'
  | 'brain-boss'
  | 'story-loom'
  | 'wonder-lab'
  | 'heart-garden'
  | 'music-atelier'
  | 'wiggle-map'
  | 'shape-builder';

export type BilingualLang = 'none' | 'es' | 'fr' | 'zh';

export interface AccessibilityPrefs {
  reducedMotion: boolean;
  calmPalette: boolean;
  dyslexiaFont: boolean;
  highContrast: boolean;
  waitSeconds: number; // 2 to 7 seconds auditory processing buffer
  bilingualLang: BilingualLang;
}

export interface JournalEntry {
  id: string;
  date: string; // YYYY-MM-DD
  domain: DomainId;
  title: string;
  note: string;
}

export interface ChildProfile {
  id: string;
  name: string;
  birthdate: string; // YYYY-MM-DD (optional or used to auto-match age stage)
  avatar: string;
  selectedAge: AgeGroupId;
  completedActivities: Record<string, number>;
  checkedMilestones: Record<string, boolean>;
  completedQuests: Record<string, boolean>;
  journal: JournalEntry[];
  zpdLevels: Record<string, number>; // engineId -> 1 | 2 | 3
}

export interface FamilyAppState {
  version: 2;
  activeChildId: string;
  children: ChildProfile[];
  toddlerLock: boolean;
  sessionMinutesCap: number;
  a11y: AccessibilityPrefs;
}

export interface DomainMeta {
  id: DomainId;
  name: string;
  shortName: string;
  tagline: string;
  color: string;
  bgSoft: string;
  borderSoft: string;
  icon: string;
  researchAnchor: string;
}

export interface AgeMilestone {
  id: string;
  subStage: string;
  domain: DomainId;
  statement: string;
  source: string;
  practiceTip: string;
}

export interface OffScreenQuest {
  id: string;
  ageId: AgeGroupId;
  domain: DomainId;
  title: string;
  duration: string;
  setting: 'Kitchen' | 'Living Room' | 'Outdoors' | 'Storytime' | 'Neighborhood';
  materials: string[];
  steps: string[];
  zpdPrompt: string;
  whyItWorks: string;
}

export interface ActivityItem {
  id: string;
  ageId: AgeGroupId;
  domain: DomainId;
  engine: GameEngineId;
  variant: string;
  title: string;
  subtitle: string;
  emoji: string;
  durationMinutes: number;
  isToddlerTouch?: boolean;
  coPlayPrompt: string;
  realWorldBridge: string;
  milestoneLinked: string;
  researchBacking: string;
  fourPillarsNote: string;
}

export interface AgeGroupProfile {
  id: AgeGroupId;
  label: string;
  shortLabel: string;
  stageTitle: string;
  monthsOrGrades: string;
  heroImage: string;
  accentColor: string;
  isCurrentChildDefault?: boolean;
  developmentalSummary: string;
  brainFocus: string;
  aapGuidance: string;
  bedtimePrompts: string[];
  pedagogySynthesis: string[];
  whatHelpsExcel: string[];
  milestones: AgeMilestone[];
}
