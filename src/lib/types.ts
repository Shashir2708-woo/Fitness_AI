export type RankId =
  | 'E'
  | 'D'
  | 'C'
  | 'B'
  | 'A'
  | 'S'
  | 'Mythic'
  | 'Ascendant'
  | 'Monarch'
  | 'Eternal';

export interface Rank {
  id: RankId;
  name: string;
  minLevel: number;
  color: string;
  glow: string;
  aura: string;
  description: string;
}

export const RANKS: Rank[] = [
  { id: 'E', name: 'E Rank', minLevel: 1, color: '#64748b', glow: 'rgba(100,116,139,0.4)', aura: 'rgba(100,116,139,0.15)', description: 'The beginning of evolution. Every journey starts here.' },
  { id: 'D', name: 'D Rank', minLevel: 10, color: '#34d399', glow: 'rgba(52,211,153,0.4)', aura: 'rgba(52,211,153,0.15)', description: 'Foundations forming. Discipline taking root.' },
  { id: 'C', name: 'C Rank', minLevel: 25, color: '#fb923c', glow: 'rgba(251,146,60,0.4)', aura: 'rgba(251,146,60,0.15)', description: 'Rising momentum. Patterns locked in.' },
  { id: 'B', name: 'B Rank', minLevel: 50, color: '#f97316', glow: 'rgba(249,115,22,0.5)', aura: 'rgba(249,115,22,0.2)', description: 'Consistent evolution. Strength emerging.' },
  { id: 'A', name: 'A Rank', minLevel: 80, color: '#ef4444', glow: 'rgba(239,68,68,0.5)', aura: 'rgba(239,68,68,0.2)', description: 'Elite trajectory. Mind and body aligned.' },
  { id: 'S', name: 'S Rank', minLevel: 120, color: '#dc2626', glow: 'rgba(220,38,38,0.5)', aura: 'rgba(220,38,38,0.2)', description: 'Peak performer. Rare evolution achieved.' },
  { id: 'Mythic', name: 'Mythic Rank', minLevel: 170, color: '#f87171', glow: 'rgba(248,113,113,0.6)', aura: 'rgba(248,113,113,0.25)', description: 'Mythical evolution. Beyond ordinary limits.' },
  { id: 'Ascendant', name: 'Ascendant Rank', minLevel: 230, color: '#fbbf24', glow: 'rgba(251,191,36,0.6)', aura: 'rgba(251,191,36,0.25)', description: 'Ascending beyond. A new form of being.' },
  { id: 'Monarch', name: 'Monarch Rank', minLevel: 300, color: '#f59e0b', glow: 'rgba(245,158,11,0.6)', aura: 'rgba(245,158,11,0.25)', description: 'Sovereign of self. Ruling your evolution.' },
  { id: 'Eternal', name: 'Eternal Rank', minLevel: 400, color: '#fef3f2', glow: 'rgba(254,243,242,0.6)', aura: 'rgba(254,243,242,0.3)', description: 'Eternal evolution. Infinite growth realized.' },
];

export function getRankForLevel(level: number): Rank {
  let result = RANKS[0];
  for (const r of RANKS) {
    if (level >= r.minLevel) result = r;
  }
  return result;
}

export function getNextRank(level: number): Rank | null {
  for (const r of RANKS) {
    if (r.minLevel > level) return r;
  }
  return null;
}

// XP needed to go from current level to next — scales infinitely
export function xpForLevel(level: number): number {
  return Math.floor(100 * Math.pow(level, 1.5) + 50 * level);
}

export function totalXpForLevel(level: number): number {
  let total = 0;
  for (let i = 1; i < level; i++) total += xpForLevel(i);
  return total;
}

export function levelFromTotalXp(totalXp: number): { level: number; xpIntoLevel: number; xpForNext: number } {
  let level = 1;
  let remaining = totalXp;
  while (remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level);
    level++;
  }
  return { level, xpIntoLevel: remaining, xpForNext: xpForLevel(level) };
}

export type StatId =
  | 'strength'
  | 'endurance'
  | 'intelligence'
  | 'discipline'
  | 'focus'
  | 'agility'
  | 'confidence'
  | 'charisma'
  | 'creativity'
  | 'leadership';

export interface StatDef {
  id: StatId;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export const STAT_DEFS: StatDef[] = [
  { id: 'strength', name: 'Strength', icon: 'Dumbbell', color: '#ff3860', description: 'Physical power and muscular force' },
  { id: 'endurance', name: 'Endurance', icon: 'HeartPulse', color: '#ff6b00', description: 'Stamina and sustained energy capacity' },
  { id: 'intelligence', name: 'Intelligence', icon: 'BrainCircuit', color: '#00d4ff', description: 'Cognitive power and learning ability' },
  { id: 'discipline', name: 'Discipline', icon: 'ShieldCheck', color: '#a855f7', description: 'Consistency and self-control' },
  { id: 'focus', name: 'Focus', icon: 'Target', color: '#22d3ee', description: 'Concentration and attention depth' },
  { id: 'agility', name: 'Agility', icon: 'Zap', color: '#4ade80', description: 'Speed, mobility, and reaction time' },
  { id: 'confidence', name: 'Confidence', icon: 'Flame', color: '#ffb800', description: 'Self-assurance and boldness' },
  { id: 'charisma', name: 'Charisma', icon: 'Sparkles', color: '#e040fb', description: 'Social magnetism and influence' },
  { id: 'creativity', name: 'Creativity', icon: 'Lightbulb', color: '#ff2d92', description: 'Original thinking and ideation' },
  { id: 'leadership', name: 'Leadership', icon: 'Crown', color: '#00ffa3', description: 'Guiding and inspiring others' },
];

export type Rarity = 'Common' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic';

export const RARITY_CONFIG: Record<Rarity, { color: string; glow: string; multiplier: number; weight: number }> = {
  Common: { color: '#94a3b8', glow: 'rgba(148,163,184,0.3)', multiplier: 1, weight: 50 },
  Rare: { color: '#00d4ff', glow: 'rgba(0,212,255,0.4)', multiplier: 1.5, weight: 25 },
  Epic: { color: '#a855f7', glow: 'rgba(168,85,247,0.4)', multiplier: 2, weight: 15 },
  Legendary: { color: '#ffb800', glow: 'rgba(255,184,0,0.5)', multiplier: 3, weight: 7 },
  Mythic: { color: '#ff2d92', glow: 'rgba(255,45,146,0.5)', multiplier: 5, weight: 3 },
};

export type QuestCategory =
  | 'fitness'
  | 'bodybuilding'
  | 'study'
  | 'productivity'
  | 'social'
  | 'focus'
  | 'recovery'
  | 'financial'
  | 'exploration'
  | 'mental';

export type QuestPhase = 'morning' | 'afternoon' | 'evening' | 'night';

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  target: string;
  instructions: string;
}

export interface Quest {
  id: string;
  title: string;
  category: QuestCategory;
  rarity: Rarity;
  phase: QuestPhase;
  startTime: string;
  deadline: string;
  duration: number;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  xpReward: number;
  statRewards: Partial<Record<StatId, number>>;
  exercises: Exercise[];
  targets: string[];
  description: string;
  completed: boolean;
  isBoss?: boolean;
  isShadow?: boolean;
  isDungeon?: boolean;
}

export interface UserProfile {
  name: string;
  age: number;
  country: string;
  height: string;
  weight: string;
  bodyType: string;
  fitnessLevel: string;
  workoutExperience: string;
  dailyRoutine: string;
  schedule: string;
  freeTime: string;
  goals: string[];
  sleepSchedule: string;
  habits: string[];
  dietPreference: string;
  stressLevel: number;
  confidenceLevel: number;
  moodPatterns: string;
  skillInterests: string[];
  financialGoals: string[];
  avatarSeed: string;
  specialization: string;
}

export interface UserState {
  profile: UserProfile | null;
  totalXp: number;
  stats: Record<StatId, number>;
  streak: number;
  lastActiveDate: string;
  completedQuests: number;
  quests: Quest[];
  awakenings: number;
  prestige: number;
  titles: string[];
  activeEffects: string[];
  dailyLuck: number;
  combo: number;
  waterIntake: number;
  proteinIntake: number;
  calorieTarget: number;
  caloriesConsumed: number;
  mood: number;
  energy: number;
  burnoutRisk: number;
  onboarded: boolean;
}
