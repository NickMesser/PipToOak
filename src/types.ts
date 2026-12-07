export type AgeGroupId = 'age-2' | 'age-3' | 'age-4' | 'age-5' | 'age-6-7' | 'age-8-9' | 'age-10-12';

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
  subStage: string; // e.g. "24 Months", "30 Months", "36 Months", "Age 4"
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
  coPlayPrompt: string; // Bridges AAP video deficit!
  realWorldBridge: string; // Immediate offline transfer idea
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
  pedagogySynthesis: string[];
  whatHelpsExcel: string[];
  milestones: AgeMilestone[];
}

export interface ProgressState {
  completedActivities: Record<string, number>; // activityId -> times explored
  checkedMilestones: Record<string, boolean>;
  completedQuests: Record<string, boolean>;
  selectedAge: AgeGroupId;
  toddlerLock: boolean;
  sessionMinutesCap: number;
}
