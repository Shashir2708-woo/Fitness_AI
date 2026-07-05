import { useApp } from '../lib/store';
import { StatBar } from '../components/StatBar';
import { XPBar } from '../components/XPBar';
import { STAT_DEFS, RANKS } from '../lib/types';
import { getAIInsight } from '../lib/aiEngine';
import { Flame, Zap, Trophy, TrendingUp, Heart, Brain, Target, Sparkles, Crown, Activity, ShieldCheck, Star } from 'lucide-react';

export function DashboardPage() {
  const { state, level, rank, nextRank } = useApp();
  const insight = getAIInsight(state);
  const profile = state.profile!;

  const completedToday = state.quests.filter(q => q.completed).length;
  const totalToday = state.quests.length;
  const questPct = totalToday > 0 ? (completedToday / totalToday) * 100 : 0;

  const lifeBalance = Math.round(
    (state.mood + state.energy + (100 - state.burnoutRisk) + Math.min(100, questPct)) / 4
  );

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="neu-card rounded-2xl p-6 lg:p-8 animate-rise">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
          {/* Avatar with rank aura */}
          <div className="relative shrink-0">
            <div className="relative w-28 h-28 lg:w-32 lg:h-32">
              <div className="absolute -inset-2 rounded-full" style={{ background: `radial-gradient(circle, ${rank.aura}, transparent 70%)` }} />
              <div className="absolute -inset-1 rounded-full neu-icon flex items-center justify-center">
                <span className="font-display text-4xl font-bold" style={{ color: rank.color }}>
                  {profile.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 neu-surface-sm rounded-full">
                <span className="font-display text-xs font-bold uppercase tracking-wider" style={{ color: rank.color }}>{rank.name}</span>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full animate-pulse-soft" style={{ background: '#34d399' }} />
              <span className="font-heading text-xs uppercase tracking-[0.2em] text-ink-500">Operator Profile</span>
            </div>
            <h1 className="font-display text-3xl lg:text-4xl font-bold text-ink-100 mb-1">{profile.name}</h1>
            <p className="text-sm text-ink-400 mb-3">{profile.specialization} · {profile.country} · Age {profile.age}</p>

            <div className="flex flex-wrap items-center gap-2 mb-4">
              {state.titles.map(t => (
                <span key={t} className="neu-chip" style={{ color: rank.color }}>
                  <Crown size={10} /> {t}
                </span>
              ))}
              {state.activeEffects.slice(0, 2).map(e => (
                <span key={e} className="neu-chip text-ink-400">
                  <Sparkles size={10} /> {e}
                </span>
              ))}
            </div>

            <div className="max-w-md">
              <XPBar />
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 shrink-0">
            <QuickStat icon={Flame} label="Streak" value={`${state.streak}d`} color="#d97706" />
            <QuickStat icon={Trophy} label="Quests" value={`${state.completedQuests}`} color="#ef4444" />
            <QuickStat icon={Zap} label="Combo" value={`${state.combo}x`} color="#f97316" />
          </div>
        </div>
      </div>

      {/* AI Insight Banner */}
      <div className="neu-card rounded-xl p-4 animate-slide-up flex items-start gap-3">
        <div className="shrink-0 mt-0.5 w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
          {insight.severity === 'warning' ? <ShieldCheck size={18} style={{ color: '#dc2626' }} /> : insight.severity === 'success' ? <TrendingUp size={18} style={{ color: '#34d399' }} /> : <Brain size={18} style={{ color: '#ef4444' }} />}
        </div>
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-wider" style={{ color: insight.severity === 'warning' ? '#dc2626' : insight.severity === 'success' ? '#34d399' : '#ef4444' }}>
            {insight.title}
          </p>
          <p className="text-sm text-ink-400 mt-0.5">{insight.text}</p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stats Panel */}
        <div className="lg:col-span-2 neu-card rounded-2xl p-6 animate-slide-up">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
                <Activity size={18} style={{ color: '#ef4444' }} />
              </div>
              <h2 className="font-display text-lg font-bold uppercase tracking-wider text-ink-100">Core Stats</h2>
            </div>
            <span className="font-heading text-xs uppercase text-ink-500">10 Attributes</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            {STAT_DEFS.map(def => (
              <StatBar key={def.id} statId={def.id} value={state.stats[def.id]} />
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Rank Progression */}
          <div className="neu-card rounded-2xl p-5 animate-slide-up">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg neu-icon flex items-center justify-center">
                <Crown size={16} style={{ color: '#d97706' }} />
              </div>
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-ink-100">Rank Progression</h2>
            </div>
            <div className="space-y-2">
              {RANKS.slice(Math.max(0, RANKS.indexOf(rank) - 1), RANKS.indexOf(rank) + 3).map(r => {
                const isCurrent = r.id === rank.id;
                const isPast = r.minLevel < level;
                return (
                  <div key={r.id} className={`flex items-center gap-3 p-2.5 rounded-xl transition-all ${isCurrent ? 'neu-inset' : ''}`}>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 neu-icon-inset">
                      {isPast ? <Star size={14} style={{ color: r.color }} /> : <span className="font-display text-xs font-bold" style={{ color: isCurrent ? r.color : '#94a3b8' }}>{r.id.charAt(0)}</span>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-heading text-sm font-medium" style={{ color: isCurrent ? r.color : isPast ? '#718096' : '#a0aec0' }}>{r.name}</p>
                      <p className="text-[10px] text-ink-500">Lv {r.minLevel}+</p>
                    </div>
                    {isCurrent && <div className="w-2 h-2 rounded-full animate-pulse-soft" style={{ background: r.color }} />}
                  </div>
                );
              })}
            </div>
            {nextRank && (
              <div className="mt-4 pt-4 neu-divider" />
            )}
            {nextRank && (
              <div className="mt-3">
                <p className="text-xs text-ink-400">Next: <span style={{ color: nextRank.color }} className="font-heading font-semibold">{nextRank.name}</span></p>
                <p className="text-[10px] text-ink-500 mt-0.5">{nextRank.minLevel - level} levels remaining</p>
              </div>
            )}
          </div>

          {/* Life Balance */}
          <div className="neu-card rounded-2xl p-5 animate-slide-up">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg neu-icon flex items-center justify-center">
                <Heart size={16} style={{ color: '#f43f5e' }} />
              </div>
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-ink-100">Life Balance</h2>
            </div>
            <div className="relative w-32 h-32 mx-auto mb-3">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(163,177,198,0.2)" strokeWidth="6" />
                <circle
                  cx="50" cy="50" r="42" fill="none" stroke="url(#balanceGrad)" strokeWidth="6" strokeLinecap="round"
                  strokeDasharray={`${(lifeBalance / 100) * 264} 264`}
                  style={{ transition: 'stroke-dasharray 1s ease-out' }}
                />
                <defs>
                  <linearGradient id="balanceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#34d399" />
                    <stop offset="100%" stopColor="#fb923c" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-3xl font-bold gradient-text-emerald">{lifeBalance}</span>
                <span className="font-heading text-[10px] uppercase text-ink-500">Balance</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="neu-inset-sm rounded-lg p-2">
                <p className="font-display text-lg font-bold" style={{ color: '#f43f5e' }}>{state.mood}</p>
                <p className="font-heading text-[9px] uppercase text-ink-500">Mood</p>
              </div>
              <div className="neu-inset-sm rounded-lg p-2">
                <p className="font-display text-lg font-bold" style={{ color: '#d97706' }}>{state.energy}</p>
                <p className="font-heading text-[9px] uppercase text-ink-500">Energy</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quest Progress + Active Effects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="neu-card rounded-2xl p-6 animate-slide-up">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
              <Target size={18} style={{ color: '#f97316' }} />
            </div>
            <h2 className="font-display text-lg font-bold uppercase tracking-wider text-ink-100">Today's Quest Progress</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20 shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(163,177,198,0.2)" strokeWidth="6" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="#f97316" strokeWidth="6" strokeLinecap="round"
                  strokeDasharray={`${(questPct / 100) * 264} 264`}
                  style={{ transition: 'stroke-dasharray 1s ease-out' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-xl font-bold" style={{ color: '#f97316' }}>{completedToday}/{totalToday}</span>
              </div>
            </div>
            <div className="flex-1">
              <p className="text-sm text-ink-300">{completedToday} of {totalToday} quests completed today</p>
              <p className="text-xs text-ink-500 mt-1">Total XP earned: <span className="font-display font-bold" style={{ color: '#d97706' }}>{state.totalXp.toLocaleString()}</span></p>
              <div className="mt-3 neu-bar" style={{ height: 6 }}>
                <div className="neu-bar-fill" style={{ width: `${questPct}%`, background: 'linear-gradient(90deg, #f97316, #ef4444)' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="neu-card rounded-2xl p-6 animate-slide-up">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
              <Sparkles size={18} style={{ color: '#fb923c' }} />
            </div>
            <h2 className="font-display text-lg font-bold uppercase tracking-wider text-ink-100">Active Effects</h2>
          </div>
          <div className="space-y-2">
            {state.activeEffects.map(e => (
              <div key={e} className="flex items-center gap-3 p-3 rounded-xl neu-surface-sm">
                <div className="w-2 h-2 rounded-full animate-pulse-soft" style={{ background: '#fb923c' }} />
                <span className="font-heading text-sm text-ink-300">{e}</span>
              </div>
            ))}
            <div className="flex items-center gap-3 p-3 rounded-xl neu-surface-sm">
              <div className="w-2 h-2 rounded-full animate-pulse-soft" style={{ background: '#d97706' }} />
              <span className="font-heading text-sm text-ink-300">Daily Luck: +{state.dailyLuck * 10}% XP</span>
            </div>
            {state.awakenings > 0 && (
              <div className="flex items-center gap-3 p-3 rounded-xl neu-surface-sm">
                <div className="w-2 h-2 rounded-full animate-pulse-soft" style={{ background: '#f97316' }} />
                <span className="font-heading text-sm text-ink-300">Awakening Mode x{state.awakenings}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickStat({ icon: Icon, label, value, color }: { icon: typeof Flame; label: string; value: string; color: string }) {
  return (
    <div className="neu-surface-sm rounded-xl p-3 flex items-center gap-3 min-w-[120px]">
      <div className="w-9 h-9 rounded-lg neu-icon flex items-center justify-center shrink-0">
        <Icon size={16} style={{ color }} />
      </div>
      <div>
        <p className="font-display text-lg font-bold" style={{ color }}>{value}</p>
        <p className="font-heading text-[10px] uppercase text-ink-500">{label}</p>
      </div>
    </div>
  );
}
