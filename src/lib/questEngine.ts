import type { Quest, Exercise, QuestCategory, QuestPhase, Rarity, StatId } from './types';
import { RARITY_CONFIG } from './types';

let questIdCounter = 0;

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickN<T>(arr: T[], n: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

function rollRarity(): Rarity {
  const total = Object.values(RARITY_CONFIG).reduce((s, r) => s + r.weight, 0);
  let roll = Math.random() * total;
  for (const [key, cfg] of Object.entries(RARITY_CONFIG)) {
    roll -= cfg.weight;
    if (roll <= 0) return key as Rarity;
  }
  return 'Common';
}

function xpForQuest(baseXp: number, rarity: Rarity, combo: number, dailyLuck: number): number {
  const rarityMult = RARITY_CONFIG[rarity].multiplier;
  const comboMult = 1 + combo * 0.05;
  const luckMult = 1 + dailyLuck * 0.1;
  return Math.round(baseXp * rarityMult * comboMult * luckMult);
}

// ── Exercise pools ──────────────────────────────────────────────

const CHEST_EXERCISES: Exercise[] = [
  { name: 'Push-ups', sets: 3, reps: '10 reps', rest: '45 sec', target: 'Chest', instructions: 'Hands shoulder-width, lower until chest nearly touches floor, push up explosively.' },
  { name: 'Diamond Push-ups', sets: 3, reps: '8 reps', rest: '45 sec', target: 'Chest/Triceps', instructions: 'Form diamond with hands under chest, lower with control, push up.' },
  { name: 'Incline Push-ups', sets: 3, reps: '12 reps', rest: '40 sec', target: 'Upper Chest', instructions: 'Hands on elevated surface, lower chest to edge, push through palms.' },
  { name: 'Decline Push-ups', sets: 3, reps: '8 reps', rest: '50 sec', target: 'Lower Chest', instructions: 'Feet elevated, hands on floor, lower chest to ground, push up.' },
  { name: 'Wide Push-ups', sets: 3, reps: '10 reps', rest: '45 sec', target: 'Outer Chest', instructions: 'Hands wider than shoulders, lower with control, push up.' },
];

const BACK_EXERCISES: Exercise[] = [
  { name: 'Pull-ups', sets: 3, reps: '5 reps', rest: '60 sec', target: 'Back', instructions: 'Grip bar shoulder-width, pull chin above bar, lower with control.' },
  { name: 'Inverted Rows', sets: 3, reps: '10 reps', rest: '45 sec', target: 'Back', instructions: 'Under bar, body straight, pull chest to bar, lower slowly.' },
  { name: 'Superman Hold', sets: 3, reps: '30 sec', rest: '30 sec', target: 'Lower Back', instructions: 'Lie face down, lift arms and legs, hold tight, lower and repeat.' },
  { name: 'Scapular Pull-ups', sets: 3, reps: '8 reps', rest: '40 sec', target: 'Back', instructions: 'Hang from bar, pull shoulder blades down, hold 2 sec, release.' },
];

const LEG_EXERCISES: Exercise[] = [
  { name: 'Bodyweight Squats', sets: 3, reps: '15 reps', rest: '45 sec', target: 'Legs', instructions: 'Feet shoulder-width, lower until thighs parallel, drive through heels.' },
  { name: 'Lunges', sets: 3, reps: '12 reps each leg', rest: '45 sec', target: 'Legs', instructions: 'Step forward, lower back knee toward floor, push back to start.' },
  { name: 'Jump Squats', sets: 3, reps: '10 reps', rest: '50 sec', target: 'Legs/Power', instructions: 'Squat down, explode upward, land soft, immediately descend.' },
  { name: 'Calf Raises', sets: 3, reps: '20 reps', rest: '30 sec', target: 'Calves', instructions: 'Stand on edge of step, rise onto toes, lower below step, repeat.' },
  { name: 'Wall Sit', sets: 3, reps: '45 sec', rest: '30 sec', target: 'Quads', instructions: 'Back against wall, thighs parallel to floor, hold position.' },
];

const CORE_EXERCISES: Exercise[] = [
  { name: 'Plank', sets: 3, reps: '45 sec', rest: '30 sec', target: 'Core', instructions: 'Forearms on floor, body straight from head to heels, hold tight.' },
  { name: 'Mountain Climbers', sets: 3, reps: '20 reps', rest: '30 sec', target: 'Core/Cardio', instructions: 'Plank position, drive knees to chest alternately at speed.' },
  { name: 'Bicycle Crunches', sets: 3, reps: '20 reps', rest: '30 sec', target: 'Obliques', instructions: 'Lie back, hands by head, bring opposite elbow to knee alternately.' },
  { name: 'Leg Raises', sets: 3, reps: '12 reps', rest: '40 sec', target: 'Lower Abs', instructions: 'Lie flat, raise straight legs to 90 degrees, lower without touching floor.' },
  { name: 'Russian Twists', sets: 3, reps: '20 reps', rest: '30 sec', target: 'Obliques', instructions: 'Sit, lean back, feet up, rotate torso side to side touching floor.' },
  { name: 'Dead Bug', sets: 3, reps: '10 reps', rest: '30 sec', target: 'Deep Core', instructions: 'Lie back, opposite arm and leg extend, keep back flat on floor.' },
];

const SHOULDER_EXERCISES: Exercise[] = [
  { name: 'Pike Push-ups', sets: 3, reps: '8 reps', rest: '45 sec', target: 'Shoulders', instructions: 'Hips high, body in inverted V, lower head toward floor, push up.' },
  { name: 'Lateral Raises (water bottle)', sets: 3, reps: '12 reps', rest: '40 sec', target: 'Side Delts', instructions: 'Stand, raise arms to sides to shoulder height, lower slowly.' },
  { name: 'Shoulder Taps', sets: 3, reps: '10 reps each', rest: '30 sec', target: 'Shoulders/Core', instructions: 'Plank position, tap opposite shoulder, keep hips still.' },
];

const ARM_EXERCISES: Exercise[] = [
  { name: 'Tricep Dips (chair)', sets: 3, reps: '10 reps', rest: '40 sec', target: 'Triceps', instructions: 'Hands on chair edge, lower body by bending elbows, push back up.' },
  { name: 'Bicep Curls (water bottle)', sets: 3, reps: '12 reps', rest: '40 sec', target: 'Biceps', instructions: 'Stand, curl weight toward shoulder, lower with control.' },
  { name: 'Close-Grip Push-ups', sets: 3, reps: '8 reps', rest: '45 sec', target: 'Triceps', instructions: 'Hands narrow, elbows tucked, lower and push up.' },
];

const CARDIO_EXERCISES: Exercise[] = [
  { name: 'Jumping Jacks', sets: 3, reps: '30 reps', rest: '30 sec', target: 'Full Body/Cardio', instructions: 'Stand, jump feet wide while raising arms, return and repeat.' },
  { name: 'High Knees', sets: 3, reps: '30 sec', rest: '30 sec', target: 'Cardio', instructions: 'Run in place, drive knees to hip height, maintain pace.' },
  { name: 'Burpees', sets: 3, reps: '8 reps', rest: '50 sec', target: 'Full Body', instructions: 'Squat, kick to plank, push-up, jump feet in, stand and jump.' },
  { name: 'Running', sets: 1, reps: '15 min', rest: '—', target: 'Endurance', instructions: 'Steady pace, breathe rhythmically, maintain conversation pace.' },
];

const MOBILITY_EXERCISES: Exercise[] = [
  { name: 'Cat-Cow Stretch', sets: 2, reps: '10 reps', rest: '15 sec', target: 'Spine Mobility', instructions: 'On all fours, alternate arching and rounding spine slowly.' },
  { name: 'World\'s Greatest Stretch', sets: 2, reps: '5 reps each side', rest: '15 sec', target: 'Full Body Mobility', instructions: 'Lunge, place opposite hand down, rotate top arm to ceiling.' },
  { name: 'Hip Flexor Stretch', sets: 2, reps: '30 sec each side', rest: '15 sec', target: 'Hips', instructions: 'Kneeling lunge, push hips forward, feel stretch in front of hip.' },
  { name: 'Thoracic Rotation', sets: 2, reps: '8 reps each side', rest: '15 sec', target: 'Upper Back', instructions: 'Side-lying, rotate top arm across body, open chest to ceiling.' },
  { name: 'Hanging Stretch', sets: 3, reps: '20 sec', rest: '30 sec', target: 'Spine Decompression', instructions: 'Hang from bar, relax shoulders, let spine lengthen.' },
];

const STUDY_EXERCISES: Exercise[] = [
  { name: 'Pomodoro Focus Block', sets: 4, reps: '25 min', rest: '5 min', target: 'Deep Focus', instructions: 'Set timer for 25 min. Phone in another room. Single task only. No tabs.' },
  { name: 'Active Recall Session', sets: 3, reps: '15 min', rest: '5 min', target: 'Memory', instructions: 'Close notes. Write everything you remember about the topic. Then check.' },
  { name: 'Spaced Repetition Review', sets: 1, reps: '20 min', rest: '—', target: 'Long-term Memory', instructions: 'Review flashcards due today. Mark confidence. Reschedule failed cards.' },
  { name: 'Feynman Technique', sets: 1, reps: '15 min', rest: '—', target: 'Understanding', instructions: 'Explain the concept in simple terms as if teaching a 12-year-old.' },
  { name: 'Practice Problems', sets: 3, reps: '10 problems', rest: '5 min', target: 'Application', instructions: 'Solve problems without looking at solutions first. Check after each set.' },
];

const SOCIAL_EXERCISES: Exercise[] = [
  { name: 'Conversation Initiation', sets: 1, reps: '3 conversations', rest: '—', target: 'Social Confidence', instructions: 'Start a conversation with 3 people you wouldn\'t normally talk to today.' },
  { name: 'Eye Contact Practice', sets: 1, reps: '5 interactions', rest: '—', target: 'Confidence', instructions: 'Maintain comfortable eye contact during 5 interactions today. Don\'t look away first.' },
  { name: 'Public Speaking Rep', sets: 1, reps: '2 min speech', rest: '—', target: 'Charisma', instructions: 'Record yourself speaking on any topic for 2 minutes. Watch it back.' },
  { name: 'Compliment Mission', sets: 1, reps: '5 people', rest: '—', target: 'Social Skills', instructions: 'Give genuine compliments to 5 people today. Be specific and sincere.' },
];

const PRODUCTIVITY_EXERCISES: Exercise[] = [
  { name: 'Deep Work Block', sets: 2, reps: '60 min', rest: '15 min', target: 'Productivity', instructions: 'No phone. No notifications. Single most important task. Door closed.' },
  { name: 'Inbox Zero Sprint', sets: 1, reps: '15 min', rest: '—', target: 'Organization', instructions: 'Process all emails/messages. Reply, archive, or delete. Zero left.' },
  { name: 'Weekly Planning Session', sets: 1, reps: '30 min', rest: '—', target: 'Planning', instructions: 'Review last week. Set 3 priorities for next week. Schedule time blocks.' },
  { name: 'Task Breakdown', sets: 1, reps: '20 min', rest: '—', target: 'Execution', instructions: 'Take your biggest goal. Break it into 5 sub-tasks. Schedule each one.' },
];

const FINANCIAL_EXERCISES: Exercise[] = [
  { name: 'Expense Tracking', sets: 1, reps: '10 min', rest: '—', target: 'Financial Awareness', instructions: 'Log every expense from today. Categorize: needs, wants, savings.' },
  { name: 'Savings Transfer', sets: 1, reps: '1 transfer', rest: '—', target: 'Financial Discipline', instructions: 'Transfer 10% of today\'s income to savings. Automate if possible.' },
  { name: 'Financial Education', sets: 1, reps: '20 min', rest: '—', target: 'Financial Knowledge', instructions: 'Read or watch one educational piece on personal finance. Take notes.' },
  { name: 'No-Spend Challenge', sets: 1, reps: '1 day', rest: '—', target: 'Financial Discipline', instructions: 'No non-essential spending today. Track urges. Reflect on triggers.' },
];

const RECOVERY_EXERCISES: Exercise[] = [
  { name: 'Box Breathing', sets: 4, reps: '4 min', rest: '1 min', target: 'Nervous System', instructions: 'Inhale 4 sec, hold 4 sec, exhale 4 sec, hold 4 sec. Repeat.' },
  { name: 'Progressive Muscle Relaxation', sets: 1, reps: '15 min', rest: '—', target: 'Recovery', instructions: 'Tense each muscle group 5 sec, release. Work head to toe.' },
  { name: 'Meditation Session', sets: 1, reps: '10 min', rest: '—', target: 'Mental Recovery', instructions: 'Sit comfortably. Focus on breath. When mind wanders, return gently.' },
  { name: 'Sleep Preparation Routine', sets: 1, reps: '30 min', rest: '—', target: 'Sleep Quality', instructions: 'No screens. Dim lights. Stretch. Read. Lights out at scheduled time.' },
  { name: 'Journaling', sets: 1, reps: '10 min', rest: '—', target: 'Mental Clarity', instructions: 'Write 3 things that went well today, 1 thing to improve, 1 win.' },
];

const EXPLORATION_EXERCISES: Exercise[] = [
  { name: 'New Skill Exploration', sets: 1, reps: '30 min', rest: '—', target: 'Growth', instructions: 'Spend 30 min learning something completely new. No expectations.' },
  { name: 'Creative Walk', sets: 1, reps: '20 min', rest: '—', target: 'Creativity', instructions: 'Walk without phone. Observe surroundings. Let mind wander freely.' },
  { name: 'Perspective Shift', sets: 1, reps: '15 min', rest: '—', target: 'Openness', instructions: 'Read an article from a viewpoint you disagree with. Understand it fully.' },
];

// ── Quest templates ─────────────────────────────────────────────

interface QuestTemplate {
  title: string;
  category: QuestCategory;
  phase: QuestPhase;
  baseXp: number;
  statRewards: Partial<Record<StatId, number>>;
  exercisePool: Exercise[];
  exerciseCount: number;
  targets: string[];
  descriptions: string[];
  priority: Quest['priority'];
  duration: number;
}

const QUEST_TEMPLATES: QuestTemplate[] = [
  // Morning
  { title: 'Morning Activation Protocol', category: 'recovery', phase: 'morning', baseXp: 30, statRewards: { discipline: 3, agility: 2 }, exercisePool: MOBILITY_EXERCISES, exerciseCount: 3, targets: ['Spine', 'Mobility', 'Energy'], descriptions: ['Wake your body with a full mobility sequence. Prime your nervous system for the day ahead.'], priority: 'Medium', duration: 15 },
  { title: 'Hydration Protocol', category: 'recovery', phase: 'morning', baseXp: 20, statRewards: { discipline: 2, endurance: 1 }, exercisePool: [{ name: 'Water Intake', sets: 1, reps: '500ml', rest: '—', target: 'Hydration', instructions: 'Drink 500ml of water immediately upon waking. Then continue sipping throughout the morning.' }], exerciseCount: 1, targets: ['Hydration', 'Recovery'], descriptions: ['Rehydrate after sleep. Your body is 70% water — fuel it properly.'], priority: 'Low', duration: 5 },
  { title: 'Morning Planning Session', category: 'productivity', phase: 'morning', baseXp: 25, statRewards: { discipline: 3, focus: 2 }, exercisePool: [{ name: 'Daily Planning', sets: 1, reps: '10 min', rest: '—', target: 'Planning', instructions: 'Review today\'s quests. Identify top 3 priorities. Set intentions for the day.' }], exerciseCount: 1, targets: ['Planning', 'Focus'], descriptions: ['Set your daily intentions. A warrior enters battle with a plan.'], priority: 'Medium', duration: 10 },

  // Afternoon
  { title: 'Deep Focus Study Block', category: 'study', phase: 'afternoon', baseXp: 50, statRewards: { intelligence: 5, focus: 4, discipline: 3 }, exercisePool: STUDY_EXERCISES, exerciseCount: 2, targets: ['Intelligence', 'Focus', 'Memory'], descriptions: ['Enter deep focus mode. Eliminate all distractions. Your mind grows sharper with every rep.'], priority: 'High', duration: 60 },
  { title: 'Productivity Sprint', category: 'productivity', phase: 'afternoon', baseXp: 45, statRewards: { discipline: 4, focus: 3 }, exercisePool: PRODUCTIVITY_EXERCISES, exerciseCount: 2, targets: ['Productivity', 'Execution'], descriptions: ['Attack your most important work. No excuses. No delays. Execute.'], priority: 'High', duration: 45 },
  { title: 'Skill Development Session', category: 'study', phase: 'afternoon', baseXp: 40, statRewards: { intelligence: 4, creativity: 3 }, exercisePool: EXPLORATION_EXERCISES, exerciseCount: 1, targets: ['Intelligence', 'Creativity'], descriptions: ['Expand your skill tree. Growth happens at the edge of your comfort zone.'], priority: 'Medium', duration: 30 },

  // Evening
  { title: 'Core Strength Session', category: 'bodybuilding', phase: 'evening', baseXp: 45, statRewards: { strength: 4, endurance: 3, discipline: 2 }, exercisePool: CORE_EXERCISES, exerciseCount: 4, targets: ['Core', 'Abs', 'Endurance'], descriptions: ['Forge an iron core. Every rep builds the foundation of power.'], priority: 'High', duration: 20 },
  { title: 'Upper Body Power Session', category: 'bodybuilding', phase: 'evening', baseXp: 55, statRewards: { strength: 6, endurance: 3 }, exercisePool: [...CHEST_EXERCISES, ...BACK_EXERCISES, ...SHOULDER_EXERCISES, ...ARM_EXERCISES], exerciseCount: 4, targets: ['Chest', 'Back', 'Arms', 'Shoulders'], descriptions: ['Build upper body strength. Push your limits. Every set counts.'], priority: 'High', duration: 30 },
  { title: 'Lower Body Power Session', category: 'bodybuilding', phase: 'evening', baseXp: 55, statRewards: { strength: 6, endurance: 3, agility: 2 }, exercisePool: LEG_EXERCISES, exerciseCount: 4, targets: ['Legs', 'Glutes', 'Power'], descriptions: ['Train the foundation. Powerful legs carry a powerful body.'], priority: 'High', duration: 30 },
  { title: 'Full Body Conditioning', category: 'fitness', phase: 'evening', baseXp: 50, statRewards: { strength: 4, endurance: 5, agility: 3 }, exercisePool: [...CARDIO_EXERCISES, ...LEG_EXERCISES, ...CORE_EXERCISES], exerciseCount: 4, targets: ['Full Body', 'Cardio', 'Endurance'], descriptions: ['Condition your entire body. Build the engine that powers everything.'], priority: 'High', duration: 25 },
  { title: 'Cardio Endurance Run', category: 'fitness', phase: 'evening', baseXp: 40, statRewards: { endurance: 6, discipline: 3 }, exercisePool: CARDIO_EXERCISES, exerciseCount: 2, targets: ['Endurance', 'Cardio', 'Lungs'], descriptions: ['Build your engine. Every step strengthens your heart and will.'], priority: 'Medium', duration: 20 },
  { title: 'Social Confidence Mission', category: 'social', phase: 'evening', baseXp: 35, statRewards: { confidence: 5, charisma: 4 }, exercisePool: SOCIAL_EXERCISES, exerciseCount: 2, targets: ['Confidence', 'Charisma', 'Social'], descriptions: ['Level up your social skills. Every interaction is a rep for your charisma.'], priority: 'Medium', duration: 15 },
  { title: 'Mobility & Posture Correction', category: 'recovery', phase: 'evening', baseXp: 30, statRewards: { agility: 3, discipline: 2 }, exercisePool: MOBILITY_EXERCISES, exerciseCount: 3, targets: ['Mobility', 'Posture', 'Recovery'], descriptions: ['Fix your posture. Unlock your body. Mobility is the foundation of strength.'], priority: 'Medium', duration: 15 },

  // Night
  { title: 'Reflection & Journaling', category: 'mental', phase: 'night', baseXp: 25, statRewards: { discipline: 3, intelligence: 2 }, exercisePool: [RECOVERY_EXERCISES[4]], exerciseCount: 1, targets: ['Mental Clarity', 'Self-Awareness'], descriptions: ['Reflect on today\'s battles. Every reflection sharpens tomorrow\'s strategy.'], priority: 'Medium', duration: 10 },
  { title: 'Recovery & Sleep Prep', category: 'recovery', phase: 'night', baseXp: 30, statRewards: { discipline: 3, endurance: 2 }, exercisePool: RECOVERY_EXERCISES, exerciseCount: 2, targets: ['Recovery', 'Sleep', 'Nervous System'], descriptions: ['Wind down your system. Recovery is where growth happens. Sleep is your ultimate power-up.'], priority: 'High', duration: 20 },
  { title: 'Financial Discipline Check', category: 'financial', phase: 'night', baseXp: 30, statRewards: { discipline: 4, intelligence: 2 }, exercisePool: FINANCIAL_EXERCISES, exerciseCount: 1, targets: ['Financial Discipline', 'Wealth'], descriptions: ['Strengthen your financial discipline. Wealth is built through daily decisions.'], priority: 'Medium', duration: 15 },
  { title: 'Meditation & Mental Reset', category: 'mental', phase: 'night', baseXp: 30, statRewards: { focus: 4, discipline: 3 }, exercisePool: [RECOVERY_EXERCISES[0], RECOVERY_EXERCISES[2]], exerciseCount: 2, targets: ['Mental Health', 'Focus', 'Calm'], descriptions: ['Reset your mind. A calm mind is a powerful mind.'], priority: 'Medium', duration: 15 },
];

const PHASE_TIMES: Record<QuestPhase, { start: string; end: string }> = {
  morning: { start: '06:00', end: '09:00' },
  afternoon: { start: '13:00', end: '17:00' },
  evening: { start: '17:00', end: '21:00' },
  night: { start: '21:00', end: '23:30' },
};

export function generateQuest(template: QuestTemplate, combo: number, dailyLuck: number, opts?: { rarity?: Rarity; isBoss?: boolean; isShadow?: boolean; isDungeon?: boolean }): Quest {
  const rarity = opts?.rarity ?? rollRarity();
  const exercises = pickN(template.exercisePool, Math.min(template.exerciseCount, template.exercisePool.length));
  const xp = xpForQuest(template.baseXp, rarity, combo, dailyLuck);
  const time = PHASE_TIMES[template.phase];

  questIdCounter++;
  return {
    id: `quest-${Date.now()}-${questIdCounter}`,
    title: template.title,
    category: template.category,
    rarity,
    phase: template.phase,
    startTime: time.start,
    deadline: time.end,
    duration: template.duration,
    priority: template.priority,
    xpReward: xp,
    statRewards: template.statRewards,
    exercises,
    targets: template.targets,
    description: pick(template.descriptions),
    completed: false,
    isBoss: opts?.isBoss,
    isShadow: opts?.isShadow,
    isDungeon: opts?.isDungeon,
  };
}

export function generateDailyQuests(combo: number, dailyLuck: number): Quest[] {
  const quests: Quest[] = [];
  const phases: QuestPhase[] = ['morning', 'afternoon', 'evening', 'night'];

  for (const phase of phases) {
    const phaseTemplates = QUEST_TEMPLATES.filter(t => t.phase === phase);
    // Pick 1-2 quests per phase
    const count = phase === 'evening' ? 2 : 1;
    const selected = pickN(phaseTemplates, Math.min(count, phaseTemplates.length));
    for (const tmpl of selected) {
      quests.push(generateQuest(tmpl, combo, dailyLuck));
    }
  }

  return quests;
}

export function generateBossQuest(combo: number, dailyLuck: number): Quest {
  const tmpl = pick(QUEST_TEMPLATES.filter(t => t.category === 'bodybuilding' || t.category === 'fitness'));
  return generateQuest(tmpl, combo, dailyLuck, { rarity: 'Legendary', isBoss: true });
}

export function generateShadowQuest(combo: number, dailyLuck: number): Quest {
  const tmpl = pick(QUEST_TEMPLATES);
  return generateQuest(tmpl, combo, dailyLuck, { rarity: 'Mythic', isShadow: true });
}

export function generateDungeonQuest(combo: number, dailyLuck: number): Quest {
  const tmpl = pick(QUEST_TEMPLATES.filter(t => t.category === 'fitness' || t.category === 'bodybuilding'));
  return generateQuest(tmpl, combo, dailyLuck, { rarity: 'Epic', isDungeon: true });
}

export const QUEST_TEMPLATES_EXPORT = QUEST_TEMPLATES;
