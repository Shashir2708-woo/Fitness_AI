import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { UserState, UserProfile, StatId } from './types';
import { STAT_DEFS, levelFromTotalXp, getRankForLevel, getNextRank } from './types';
import { generateDailyQuests, generateBossQuest, generateShadowQuest, generateDungeonQuest } from './questEngine';
import { generateGreeting, type AIMessage } from './aiEngine';

const STORAGE_KEY = 'levelup-system-state-v1';

function createInitialState(): UserState {
  const stats = {} as Record<StatId, number>;
  for (const def of STAT_DEFS) stats[def.id] = 10;
  return {
    profile: null,
    totalXp: 0,
    stats,
    streak: 0,
    lastActiveDate: '',
    completedQuests: 0,
    quests: [],
    awakenings: 0,
    prestige: 0,
    titles: ['The Awakened'],
    activeEffects: ['System Initialization'],
    dailyLuck: Math.floor(Math.random() * 5),
    combo: 0,
    waterIntake: 0,
    proteinIntake: 0,
    calorieTarget: 2200,
    caloriesConsumed: 0,
    mood: 70,
    energy: 80,
    burnoutRisk: 15,
    onboarded: false,
  };
}

function loadState(): UserState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...createInitialState(), ...parsed };
    }
  } catch {
    // ignore
  }
  return createInitialState();
}

export interface SystemAlert {
  id: string;
  title: string;
  subtitle?: string;
  type: 'success' | 'levelup' | 'rankup' | 'warning' | 'info' | 'quest' | 'evolution';
  statId?: StatId;
}

interface AppContextValue {
  state: UserState;
  alerts: SystemAlert[];
  aiMessages: AIMessage[];
  completeOnboarding: (profile: UserProfile) => void;
  completeQuest: (questId: string) => void;
  addXp: (amount: number) => void;
  addStat: (stat: StatId, amount: number) => void;
  generateNewQuests: () => void;
  addBossQuest: () => void;
  addShadowQuest: () => void;
  addDungeonQuest: () => void;
  addWater: (amount: number) => void;
  addProtein: (amount: number) => void;
  addCalories: (amount: number) => void;
  setMood: (value: number) => void;
  setEnergy: (value: number) => void;
  addAIMessage: (msg: AIMessage) => void;
  pushAlert: (alert: Omit<SystemAlert, 'id'>) => void;
  dismissAlert: (id: string) => void;
  resetAll: () => void;
  level: number;
  rank: ReturnType<typeof getRankForLevel>;
  nextRank: ReturnType<typeof getNextRank>;
  xpIntoLevel: number;
  xpForNext: number;
}

const AppContext = createContext<AppContextValue | null>(null);

let alertIdCounter = 0;

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<UserState>(loadState);
  const [alerts, setAlerts] = useState<SystemAlert[]>([]);
  const [aiMessages, setAiMessages] = useState<AIMessage[]>([]);
  const [prevLevel, setPrevLevel] = useState<number>(() => {
    const { level } = levelFromTotalXp(loadState().totalXp);
    return level;
  });

  // Persist state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  // Generate daily quests on first load if onboarded and no quests
  useEffect(() => {
    if (state.onboarded && state.quests.length === 0) {
      setState(s => ({ ...s, quests: generateDailyQuests(s.combo, s.dailyLuck) }));
      const greeting = generateGreeting(state);
      setAiMessages([greeting]);
    }
  }, [state.onboarded]); // eslint-disable-line react-hooks/exhaustive-deps

  // Check for level up
  useEffect(() => {
    const { level } = levelFromTotalXp(state.totalXp);
    if (level > prevLevel) {
      const rank = getRankForLevel(level);
      const prevRank = getRankForLevel(prevLevel);
      if (rank.id !== prevRank.id) {
        pushAlert({ title: 'NEW RANK ACHIEVED', subtitle: `${rank.name} — ${rank.description}`, type: 'rankup' });
      } else {
        pushAlert({ title: 'LEVEL UP', subtitle: `Level ${level} reached. XP threshold increased.`, type: 'levelup' });
      }
    }
    setPrevLevel(level);
  }, [state.totalXp]); // eslint-disable-line react-hooks/exhaustive-deps

  const pushAlert = useCallback((alert: Omit<SystemAlert, 'id'>) => {
    alertIdCounter++;
    const id = `alert-${Date.now()}-${alertIdCounter}`;
    setAlerts(prev => [...prev, { ...alert, id }]);
    setTimeout(() => {
      setAlerts(prev => prev.filter(a => a.id !== id));
    }, 5000);
  }, []);

  const dismissAlert = useCallback((id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  }, []);

  const addAIMessage = useCallback((msg: AIMessage) => {
    setAiMessages(prev => [...prev, msg]);
  }, []);

  const completeOnboarding = useCallback((profile: UserProfile) => {
    setState(s => ({
      ...s,
      profile,
      onboarded: true,
      quests: generateDailyQuests(s.combo, s.dailyLuck),
      streak: 1,
      lastActiveDate: new Date().toDateString(),
      activeEffects: ['System Initialized', 'New Operator Bonus', 'First Day Buff'],
    }));
    const greeting = generateGreeting({ ...state, profile, onboarded: true });
    setAiMessages([greeting]);
    pushAlert({ title: 'SYSTEM ONLINE', subtitle: `Welcome, ${profile.name}. Your evolution begins now.`, type: 'evolution' });
  }, [state, pushAlert]);

  const completeQuest = useCallback((questId: string) => {
    setState(s => {
      const quest = s.quests.find(q => q.id === questId);
      if (!quest || quest.completed) return s;

      const newCombo = s.combo + 1;
      const xpGain = quest.xpReward;
      const newStats = { ...s.stats };
      for (const [statId, amount] of Object.entries(quest.statRewards)) {
        newStats[statId as StatId] = (newStats[statId as StatId] || 0) + (amount || 0);
      }

      const updatedQuests = s.quests.map(q => q.id === questId ? { ...q, completed: true } : q);

      // Check for stat milestones
      for (const [statId] of Object.entries(quest.statRewards)) {
        const newStatValue = newStats[statId as StatId];
        const oldStatValue = s.stats[statId as StatId];
        if (Math.floor(newStatValue / 25) > Math.floor(oldStatValue / 25)) {
          const statDef = STAT_DEFS.find(d => d.id === statId);
          setTimeout(() => {
            pushAlert({ title: 'STAT INCREASED', subtitle: `${statDef?.name} reached ${Math.floor(newStatValue)} — new tier unlocked`, type: 'success', statId: statId as StatId });
          }, 800);
        }
      }

      return {
        ...s,
        totalXp: s.totalXp + xpGain,
        stats: newStats,
        quests: updatedQuests,
        completedQuests: s.completedQuests + 1,
        combo: newCombo,
        energy: Math.max(20, s.energy - 5),
        burnoutRisk: Math.min(100, s.burnoutRisk + 2),
        mood: Math.min(100, s.mood + 3),
      };
    });

    pushAlert({ title: 'QUEST COMPLETED', subtitle: `+${state.quests.find(q => q.id === questId)?.xpReward || 0} XP secured`, type: 'success' });
  }, [state.quests, pushAlert]);

  const addXp = useCallback((amount: number) => {
    setState(s => ({ ...s, totalXp: s.totalXp + amount }));
  }, []);

  const addStat = useCallback((stat: StatId, amount: number) => {
    setState(s => ({ ...s, stats: { ...s.stats, [stat]: s.stats[stat] + amount } }));
  }, []);

  const generateNewQuests = useCallback(() => {
    setState(s => ({ ...s, quests: generateDailyQuests(s.combo, s.dailyLuck) }));
    pushAlert({ title: 'QUESTS GENERATED', subtitle: 'New daily quests deployed by the system', type: 'quest' });
  }, [pushAlert]);

  const addBossQuest = useCallback(() => {
    setState(s => {
      const boss = generateBossQuest(s.combo, s.dailyLuck);
      return { ...s, quests: [...s.quests, boss] };
    });
    pushAlert({ title: 'BOSS MISSION UNLOCKED', subtitle: 'A weekly cinematic challenge has appeared', type: 'evolution' });
  }, [pushAlert]);

  const addShadowQuest = useCallback(() => {
    setState(s => {
      const shadow = generateShadowQuest(s.combo, s.dailyLuck);
      return { ...s, quests: [...s.quests, shadow] };
    });
    pushAlert({ title: 'SHADOW CHALLENGE DETECTED', subtitle: 'A rare event with massive XP rewards', type: 'warning' });
  }, [pushAlert]);

  const addDungeonQuest = useCallback(() => {
    setState(s => {
      const dungeon = generateDungeonQuest(s.combo, s.dailyLuck);
      return { ...s, quests: [...s.quests, dungeon] };
    });
    pushAlert({ title: 'DUNGEON CHALLENGE MODE', subtitle: 'Timed survival mission activated', type: 'quest' });
  }, [pushAlert]);

  const addWater = useCallback((amount: number) => {
    setState(s => ({ ...s, waterIntake: Math.max(0, s.waterIntake + amount) }));
  }, []);

  const addProtein = useCallback((amount: number) => {
    setState(s => ({ ...s, proteinIntake: Math.max(0, s.proteinIntake + amount) }));
  }, []);

  const addCalories = useCallback((amount: number) => {
    setState(s => ({ ...s, caloriesConsumed: Math.max(0, s.caloriesConsumed + amount) }));
  }, []);

  const setMood = useCallback((value: number) => {
    setState(s => ({ ...s, mood: value }));
  }, []);

  const setEnergy = useCallback((value: number) => {
    setState(s => ({ ...s, energy: value }));
  }, []);

  const resetAll = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(createInitialState());
    setAiMessages([]);
    setAlerts([]);
  }, []);

  const { level, xpIntoLevel, xpForNext } = levelFromTotalXp(state.totalXp);
  const rank = getRankForLevel(level);
  const nextRank = getNextRank(level);

  return (
    <AppContext.Provider value={{
      state, alerts, aiMessages,
      completeOnboarding, completeQuest, addXp, addStat,
      generateNewQuests, addBossQuest, addShadowQuest, addDungeonQuest,
      addWater, addProtein, addCalories, setMood, setEnergy,
      addAIMessage, pushAlert, dismissAlert, resetAll,
      level, rank, nextRank, xpIntoLevel, xpForNext,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
