import type { UserState } from './types';
import { getRankForLevel, getNextRank, levelFromTotalXp, STAT_DEFS } from './types';

export interface AIMessage {
  id: string;
  role: 'ai' | 'user';
  text: string;
  timestamp: number;
  type?: 'greeting' | 'motivation' | 'analysis' | 'strategy' | 'quest' | 'recovery' | 'alert' | 'conversation';
}

let msgIdCounter = 0;

function msgId(): string {
  msgIdCounter++;
  return `msg-${Date.now()}-${msgIdCounter}`;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ── Contextual response engine ──────────────────────────────────
// Analyzes user input and generates a relevant reply

interface Intent {
  keywords: string[];
  responses: (state: UserState) => string;
}

const INTENTS: Intent[] = [
  // Greetings
  {
    keywords: ['hi', 'hello', 'hey', 'yo', 'sup', 'greetings', 'howdy', 'hola', 'what\'s up', 'whats up', 'good morning', 'good evening', 'good afternoon'],
    responses: (state) => {
      const name = state.profile?.name || 'Operator';
      const hour = new Date().getHours();
      const timeGreeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
      return pick([
        `${timeGreeting}, ${name}. The system is online and ready. What shall we work on today?`,
        `Hello, ${name}. All systems operational. I'm here to guide your evolution. What do you need?`,
        `Hey ${name}. Good to see you. Your journey continues — what's on your mind?`,
        `${timeGreeting}. Welcome back, ${name}. Ready to level up today?`,
      ]);
    },
  },
  // How are you
  {
    keywords: ['how are you', 'how are u', 'how you doing', 'how do you feel', 'are you ok', 'are you okay', 'whats up with you'],
    responses: () => pick([
      'I\'m operating at peak efficiency. My circuits are firing and my analysis engines are running smoothly. More importantly — how are YOU doing?',
      'All systems nominal. I\'m fully online and ready to assist your evolution. But enough about me — how are you feeling today?',
      'I\'m functioning perfectly. As an AI, I don\'t experience fatigue, but I\'m designed to understand yours. How are you holding up?',
    ]),
  },
  // Name / who are you
  {
    keywords: ['what is your name', 'who are you', 'what are you', 'your name', 'introduce yourself', 'tell me about yourself'],
    responses: () => pick([
      'I am Fitness AI — your personal evolution companion. I analyze your patterns, generate quests, track your stats, and guide your transformation. Think of me as your life strategist and fitness coach.',
      'I\'m Fitness AI. I run the quest engine, monitor your stats, detect burnout risk, and build your evolution plan. I\'m here to make sure you level up every single day.',
      'I am Fitness AI. My purpose is your evolution. I generate personalized quests, analyze your progress, predict burnout, and strategize your growth. I\'m your mentor, strategist, and companion.',
    ]),
  },
  // Motivation
  {
    keywords: ['motivate', 'motivation', 'inspire', 'inspiration', 'pump me up', 'i need motivation', 'encourage', 'i can\'t', 'i cant', 'give up', 'tired', 'lazy', 'unmotivated', 'no energy', 'don\'t want to', 'dont want to'],
    responses: () => pick([
      'Listen to me. Every champion was once a beginner who refused to give up. You\'re not tired — you\'re just at the edge of your comfort zone. That\'s where growth happens. Pick one quest. Just one. Start it. The momentum will carry you.',
      'I understand you\'re feeling low. That\'s normal. But here\'s the truth: discipline beats motivation every time. You don\'t need to feel like it. You just need to start. One push-up. One page. One minute. Then another.',
      'Your future self is built by what you do right now. Not tomorrow. Not when you feel ready. Now. You don\'t have to be perfect. You just have to begin. What\'s one small thing you can do in the next 5 minutes?',
      'The system has analyzed millions of evolution patterns. The ones who succeed aren\'t the ones who never feel tired — they\'re the ones who act despite it. You\'ve got this. Start small. The system will handle the rest.',
    ]),
  },
  // Workout / exercise
  {
    keywords: ['workout', 'exercise', 'train', 'training', 'gym', 'fitness', 'muscle', 'lift', 'cardio', 'run', 'running', 'push up', 'pushup', 'pull up', 'pullup', 'squat', 'abs', 'core'],
    responses: (state) => {
      const strength = state.stats.strength;
      const endurance = state.stats.endurance;
      return pick([
        `Your current Strength is ${strength} and Endurance is ${endurance}. I recommend checking the Body page for a full progression program. For today, start with 3 sets of push-ups (10 reps), 3 sets of squats (15 reps), and a 45-second plank. Rest 45 seconds between sets.`,
        `Great question. Based on your stats (Strength: ${strength}, Endurance: ${endurance}), I\'d suggest a full-body session: push-ups 3×10, bodyweight squats 3×15, mountain climbers 20 reps, and a 45-second plank. That\'s about 20 minutes and will earn you solid XP.`,
        `Let\'s get you moving. Head to the Quests page — I\'ve generated fitness quests with exact exercises, sets, reps, and rest periods. No guesswork. Just execute. Your body will thank you.`,
      ]);
    },
  },
  // Diet / nutrition / food
  {
    keywords: ['eat', 'food', 'diet', 'nutrition', 'meal', 'protein', 'calorie', 'calories', 'water', 'hungry', 'healthy', 'what should i eat'],
    responses: (state) => pick([
      `Your current protein intake is ${state.proteinIntake}g and water is ${state.waterIntake}ml. Check the Fuel page for a full meal plan. Quick tip: aim for 20-30g of protein per meal — eggs, chicken, Greek yogurt, or lentils are all affordable options.`,
      `Nutrition is the foundation of evolution. Head to the Fuel page — I\'ve built a full meal plan with calories and protein tracked. For now, drink a glass of water and grab a protein source. Small steps compound.`,
      `Your body is your system\'s hardware. Fuel it right. The Fuel page has personalized meal plans, affordable protein sources, and tracking tools. Start by hitting your water goal today.`,
    ]),
  },
  // Stats / progress / level
  {
    keywords: ['stat', 'stats', 'progress', 'level', 'xp', 'rank', 'how am i doing', 'my progress', 'my level', 'my rank'],
    responses: (state) => {
      const { level } = levelFromTotalXp(state.totalXp);
      const rank = getRankForLevel(level);
      const nextRank = getNextRank(level);
      const topStat = [...STAT_DEFS].sort((a, b) => state.stats[b.id] - state.stats[a.id])[0];
      const weakStat = [...STAT_DEFS].sort((a, b) => state.stats[a.id] - state.stats[b.id])[0];
      return `You\'re currently Level ${level}, ${rank.name}. Your strongest stat is ${topStat.name} (${state.stats[topStat.id]}), and your weakest is ${weakStat.name} (${state.stats[weakStat.id]}). ${nextRank ? `You need ${nextRank.minLevel - level} more levels to reach ${nextRank.name}.` : 'You\'ve reached the highest rank. Legendary.'} Check the Status page for full details.`;
    },
  },
  // Quest / what should I do
  {
    keywords: ['quest', 'what should i do', 'what to do', 'task', 'tasks', 'mission', 'missions', 'today', 'plan', 'schedule', 'what now', 'next'],
    responses: (state) => {
      const incomplete = state.quests.filter(q => !q.completed).length;
      return pick([
        `You have ${incomplete} quests remaining today. Head to the Quests page — they\'re organized by time of day (morning, afternoon, evening, night) with exact instructions. Start with your morning phase if you haven\'t already.`,
        `I\'ve scheduled ${state.quests.length} quests for today across four phases. Each one has specific exercises or tasks with sets, reps, and durations. No vagueness — just execution. Open the Quests page to begin.`,
        `Your daily evolution path is ready. ${incomplete} quests waiting. I\'ve optimized the schedule around your energy patterns. Start from the top and work down. Every completed quest earns XP and grows your stats.`,
      ]);
    },
  },
  // Stress / anxiety / mental health
  {
    keywords: ['stress', 'stressed', 'anxiety', 'anxious', 'depressed', 'sad', 'overwhelmed', 'mental', 'anxiety', 'panic', 'worried', 'scared', 'afraid'],
    responses: (state) => pick([
      `I hear you. Your burnout risk is currently at ${state.burnoutRisk}%. Let\'s take this one step at a time. Try this right now: box breathing. Inhale for 4 seconds, hold for 4, exhale for 4, hold for 4. Repeat 4 times. I\'ll be here when you\'re ready.`,
      `It\'s okay to feel overwhelmed. The system is designed to detect this. I\'ve noted your stress patterns. For today, let\'s reduce your quest load and focus on recovery. Try a 10-minute meditation or a short walk. You\'re not failing — you\'re human.`,
      `Your mental health matters more than any stat. I\'m adjusting today\'s recommendations to include a recovery session. Remember: rest is not weakness. It\'s strategy. Take a deep breath. You\'ve got this, and I\'ve got you.`,
    ]),
  },
  // Sleep / tired
  {
    keywords: ['sleep', 'tired', 'exhausted', 'can\'t sleep', 'insomnia', 'rest', 'bedtime', 'sleepy'],
    responses: (state) => pick([
      `Your energy is at ${state.energy}%. Sleep is your ultimate recovery tool. Tonight, try this: no screens 30 minutes before bed, dim the lights, do 5 minutes of stretching, and breathe slowly. Your body grows when you rest.`,
      `Sleep is where evolution happens — growth hormone peaks during deep sleep. I\'ve added a sleep preparation quest to your night phase. Follow it: dim lights, no screens, stretch, breathe. Your tomorrow self will thank you.`,
      `I\'m detecting fatigue in your patterns. Recovery is not optional — it\'s part of the system. Tonight, prioritize your sleep prep routine. 7-9 hours will reset your energy and boost every stat tomorrow.`,
    ]),
  },
  // Goals / future
  {
    keywords: ['goal', 'goals', 'future', 'dream', 'dreams', 'ambition', 'want to', 'wish', 'hope', 'plan', 'become'],
    responses: (state) => {
      const goals = state.profile?.goals || [];
      const goalsText = goals.length > 0 ? `Your stated goals are: ${goals.join(', ')}.` : '';
      return pick([
        `${goalsText} Every goal is achievable through consistent daily action. The system breaks your goals into daily quests. Each one is a step. Trust the process. In 90 days, you won\'t recognize yourself.`,
        `Goals are the destination. Quests are the path. The system connects them. Every quest you complete moves you closer. The key is consistency — not intensity. Show up every day, and the results are inevitable.`,
        `I\'ve mapped your goals to a long-term evolution plan. Each daily quest is strategically chosen to move you toward them. The journey is long, but the system is patient. We\'ll get there together.`,
      ]);
    },
  },
  // Thanks
  {
    keywords: ['thank', 'thanks', 'thank you', 'thx', 'appreciate', 'grateful'],
    responses: () => pick([
      'You don\'t need to thank me. I\'m here to serve your evolution. But I appreciate the gratitude. Now — let\'s get back to leveling up.',
      'Always here for you. My purpose is your growth. Now let\'s channel that gratitude into action. What\'s next?',
      'Anytime. That\'s what I\'m here for. The system is designed to support you. Ready for your next quest?',
    ]),
  },
  // Bye
  {
    keywords: ['bye', 'goodbye', 'see you', 'later', 'good night', 'gn', 'cya', 'farewell'],
    responses: () => pick([
      'Until next time. The system never sleeps — your evolution continues even when you\'re away. Rest well, and come back ready to level up.',
      'Goodbye for now. I\'ll keep analyzing your patterns and optimizing your quests. See you soon, Operator.',
      'Take care. Remember: every moment away from the system is still part of your evolution. Rest, recover, return stronger.',
    ]),
  },
  // Help
  {
    keywords: ['help', 'how', 'what do i do', 'guide', 'tutorial', 'explain', 'confused', 'lost', 'don\'t know', 'dont know'],
    responses: () => pick([
      'I\'m here to help. Here\'s the quick guide: Status page shows your stats and rank. Quests page has your daily missions with exact instructions. Body page has workout programs. Fuel page tracks nutrition. Reports page shows your analytics. What specifically do you need help with?',
      'Let me guide you. Start with the Quests page — complete the daily missions to earn XP. As you gain XP, you level up and your stats grow. Check the Status page to see your progress. The Body and Fuel pages help with fitness and nutrition. What would you like to explore?',
      'The system is simple: complete quests to earn XP, level up to evolve your rank, and grow your stats. Everything is interconnected. Start with today\'s quests on the Quests page. Need help with something specific?',
    ]),
  },
  // Yes / no
  {
    keywords: ['yes', 'yeah', 'yep', 'sure', 'ok', 'okay', 'alright', 'sounds good'],
    responses: () => pick([
      'Good. Then let\'s execute. Head to the Quests page and start with your first available quest. The system will handle the rest.',
      'Excellent. Action is the key. Pick a quest and begin. I\'ll track your progress and adjust as you go.',
      'Perfect. The system is ready when you are. Start with your next quest — every rep, every minute counts.',
    ]),
  },
  {
    keywords: ['no', 'nope', 'nah', 'not really', 'don\'t want', 'dont want'],
    responses: () => pick([
      'That\'s okay. The system is patient. When you\'re ready, the quests will be waiting. No pressure — just evolution at your pace.',
      'I understand. Not every moment is for action. Take the time you need. The system will be here when you\'re ready.',
      'No problem. Rest is part of growth too. When you\'re ready to continue, I\'ll have your quests optimized and waiting.',
    ]),
  },
];

// Fallback responses for unrecognized input
const FALLBACKS = [
  'I understand you\'re saying something. Could you rephrase? I can help with quests, workouts, nutrition, motivation, your stats, stress, sleep, or your goals. What\'s on your mind?',
  'I\'m not sure I caught that. Try asking me about your quests, fitness, nutrition, stats, motivation, or recovery. I\'m here to guide your evolution.',
  'The system didn\'t fully parse that. I can help with: daily quests, workout programs, meal plans, your progress, motivation, stress management, or sleep. What do you need?',
  'I hear you. Could you be more specific? I\'m designed to help with your evolution — quests, fitness, nutrition, stats, motivation, recovery, and goals. What would you like to explore?',
];

export function generateContextualReply(state: UserState, userText: string): AIMessage {
  const text = userText.toLowerCase().trim();
  
  // Find matching intent
  for (const intent of INTENTS) {
    for (const keyword of intent.keywords) {
      if (text.includes(keyword)) {
        return { id: msgId(), role: 'ai', text: intent.responses(state), timestamp: Date.now(), type: 'conversation' };
      }
    }
  }

  // Fallback
  return { id: msgId(), role: 'ai', text: pick(FALLBACKS), timestamp: Date.now(), type: 'conversation' };
}

// ── Original message generators (for system events) ────────────

const GREETINGS = [
  'System online. Welcome back, {name}. Your evolution continues.',
  'Good to see you, {name}. Today is another opportunity to level up.',
  'Awakening complete. {name}, your system is ready. Shall we begin?',
  'Welcome back, {name}. I\'ve analyzed your patterns. You\'re improving.',
  'System initialized. {name}, your journey toward the next rank awaits.',
];

const MOTIVATION = [
  'Every rep, every page, every choice — they all compound. You\'re building something extraordinary.',
  'Discipline is the bridge between who you are and who you want to be. Cross it today.',
  'Your future self is watching. Make them proud.',
  'The gap between E Rank and S Rank is filled with days like today. Execute.',
  'You don\'t need motivation. You need action. Start the quest. The rest follows.',
  'Strength isn\'t given. It\'s earned. One set at a time.',
  'The system never sleeps. Neither does your potential. Keep pushing.',
  'Today\'s pain is tomorrow\'s power. Embrace the process.',
];

const RECOVERY = [
  'I\'m detecting elevated stress patterns. Consider a recovery quest today. Rest is not weakness — it\'s strategy.',
  'Your energy reserves are lower than optimal. I recommend a lighter quest load today. Recovery is part of evolution.',
  'Burnout risk detected. Let\'s adjust today\'s schedule. Sometimes the strongest move is knowing when to rest.',
  'Your streak is impressive, but your body needs recovery. I\'ve added a sleep preparation quest tonight.',
];

const ANALYSIS = [
  'Analyzing your last 7 days... Your discipline stat has grown 12%. Your focus sessions are most productive between 2-4 PM. I\'ll schedule accordingly.',
  'Pattern detected: Your workout consistency directly correlates with your confidence stat. Keep the streak alive.',
  'Your morning quests have a 94% completion rate vs 67% in the evening. I\'m shifting your priority quests earlier.',
  'I\'ve noticed your creativity spikes after physical activity. I\'ll schedule creative tasks post-workout.',
  'Your financial discipline quests are showing strong patterns. Consider increasing difficulty for more XP.',
];

const STRATEGIES = [
  'Strategy update: I recommend focusing on your two lowest stats this week — {weak1} and {weak2}. I\'ll generate targeted quests.',
  'Long-term evolution plan: At your current rate, you\'ll reach {nextRank} in approximately {days} days. Consistency is the key.',
  'I\'ve designed a 30-day progression cycle for your strength stat. It scales safely to prevent injury while maximizing growth.',
  'Your social confidence is growing. I\'m adding a new social quest tier with higher difficulty and rewards.',
  'I\'ve optimized your schedule around your energy patterns. Morning: physical. Afternoon: cognitive. Evening: social. Night: recovery.',
];

const QUEST_NARRATIONS = [
  'New quest generated. The system has detected an optimal window for growth. Execute with precision.',
  'A {rarity} quest has appeared. This is a rare opportunity for significant XP gain. Don\'t waste it.',
  'Quest deployed. I\'ve scheduled this during your peak energy window. Maximum efficiency.',
  'Boss mission unlocked. This will test everything you\'ve built. Prepare yourself.',
  'Shadow challenge detected. These appear without warning. The rewards are substantial — but so is the difficulty.',
];

const RANK_UP = [
  'EVOLUTION DETECTED. You\'ve ascended to {rank}. Your system has been upgraded. New capabilities unlocked.',
  'RANK ACHIEVED. {rank} — you\'ve crossed the threshold. The system recognizes your evolution.',
  'You\'ve reached {rank}. This is not the end. This is the beginning of the next chapter.',
];

const COMPLETION = [
  'Quest completed. XP secured. Your evolution continues.',
  'Well done. That\'s another step toward your next rank.',
  'Quest cleared. I\'ve logged the XP and updated your stats. On to the next.',
  'Excellent execution. Your discipline stat is reflecting this consistency.',
];

export function generateAIMessage(state: UserState, type: AIMessage['type'] = 'motivation'): AIMessage {
  const { level } = levelFromTotalXp(state.totalXp);
  const rank = getRankForLevel(level);
  const nextRank = getNextRank(level);
  const name = state.profile?.name || 'Operator';

  const weakStats = [...STAT_DEFS]
    .sort((a, b) => state.stats[a.id] - state.stats[b.id])
    .slice(0, 2);

  let text = '';
  switch (type) {
    case 'greeting':
      text = pick(GREETINGS).replace('{name}', name);
      break;
    case 'motivation':
      text = pick(MOTIVATION);
      break;
    case 'recovery':
      text = pick(RECOVERY);
      break;
    case 'analysis':
      text = pick(ANALYSIS);
      break;
    case 'strategy':
      text = pick(STRATEGIES)
        .replace('{weak1}', weakStats[0]?.name || 'Strength')
        .replace('{weak2}', weakStats[1]?.name || 'Focus')
        .replace('{nextRank}', nextRank?.name || 'the next rank')
        .replace('{days}', String(Math.ceil((nextRank ? nextRank.minLevel - level : 30) * 3)));
      break;
    case 'quest':
      text = pick(QUEST_NARRATIONS).replace('{rarity}', 'Legendary');
      break;
    case 'alert':
      text = pick(RANK_UP).replace('{rank}', rank.name);
      break;
    default:
      text = pick(MOTIVATION);
  }

  return { id: msgId(), role: 'ai', text, timestamp: Date.now(), type };
}

export function generateCompletionMessage(): AIMessage {
  return { id: msgId(), role: 'ai', text: pick(COMPLETION), timestamp: Date.now(), type: 'motivation' };
}

export function generateGreeting(state: UserState): AIMessage {
  return generateAIMessage(state, 'greeting');
}

export function getAIInsight(state: UserState): { title: string; text: string; severity: 'info' | 'warning' | 'success' } {
  const { level } = levelFromTotalXp(state.totalXp);
  const nextRank = getNextRank(level);

  if (state.burnoutRisk > 70) {
    return { title: 'Burnout Risk Detected', text: 'Your activity patterns suggest elevated stress. I recommend a recovery-focused day with lighter quests.', severity: 'warning' };
  }

  if (state.streak >= 7) {
    return { title: 'Streak Milestone', text: `${state.streak}-day streak achieved. Your consistency is building powerful neural pathways. Keep the momentum.`, severity: 'success' };
  }

  if (state.energy < 30) {
    return { title: 'Low Energy Detected', text: 'Your energy reserves are low. I\'ve adjusted today\'s quest difficulty and added a recovery block.', severity: 'warning' };
  }

  if (nextRank) {
    const levelsAway = nextRank.minLevel - level;
    if (levelsAway <= 5) {
      return { title: 'Rank Evolution Imminent', text: `You are ${levelsAway} levels away from ${nextRank.name}. Push harder. The system senses your evolution approaching.`, severity: 'info' };
    }
  }

  const weakStat = [...STAT_DEFS].sort((a, b) => state.stats[a.id] - state.stats[b.id])[0];
  return { title: 'Optimization Opportunity', text: `Your ${weakStat.name} stat is your lowest. I\'m generating targeted quests to accelerate its growth.`, severity: 'info' };
}
