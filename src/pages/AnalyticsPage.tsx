import { useApp } from '../lib/store';
import { STAT_DEFS } from '../lib/types';
import { BarChart3, TrendingUp, Activity, Calendar, Flame, Target, Brain, AlertTriangle, Award, ChevronRight } from 'lucide-react';

function generateHistory(baseValue: number, days: number, trend: number = 0.5): number[] {
  const data: number[] = [];
  let val = baseValue * 0.6;
  for (let i = 0; i < days; i++) {
    val += (baseValue - val) * trend * 0.15 + (Math.random() - 0.4) * baseValue * 0.05;
    val = Math.max(0, Math.min(baseValue * 1.1, val));
    data.push(Math.round(val));
  }
  data[data.length - 1] = baseValue;
  return data;
}

export function AnalyticsPage() {
  const { state, level, rank, nextRank } = useApp();

  const xpHistory = generateHistory(state.totalXp, 7, 0.8);
  const questHistory = generateHistory(state.completedQuests, 7, 0.7);
  const moodHistory = generateHistory(state.mood, 7, 0.6);
  const energyHistory = generateHistory(state.energy, 7, 0.5);

  const statValues = STAT_DEFS.map(d => state.stats[d.id]);
  const avgStat = Math.round(statValues.reduce((a, b) => a + b, 0) / statValues.length);
  const daysToNextRank = nextRank ? Math.ceil((nextRank.minLevel - level) * 2.5) : 0;
  const burnoutTrend = state.burnoutRisk > 60 ? 'rising' : state.burnoutRisk > 30 ? 'stable' : 'low';

  return (
    <div className="space-y-6">
      <div className="animate-rise">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
            <BarChart3 size={18} style={{ color: '#d97706' }} />
          </div>
          <h1 className="font-display text-2xl font-bold uppercase tracking-wider text-ink-100">Analytics & Reports</h1>
        </div>
        <p className="text-sm text-ink-400">Evolution data, predictions, and weekly reports</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard icon={Flame} label="Total XP" value={state.totalXp.toLocaleString()} color="#ef4444" trend="+12%" />
        <SummaryCard icon={Target} label="Quests Done" value={String(state.completedQuests)} color="#f97316" trend="+8%" />
        <SummaryCard icon={Activity} label="Avg Stat" value={String(avgStat)} color="#34d399" trend="+5%" />
        <SummaryCard icon={Calendar} label="Day Streak" value={`${state.streak}d`} color="#d97706" trend="active" />
      </div>

      <div className="neu-card rounded-2xl p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
              <TrendingUp size={18} style={{ color: '#ef4444' }} />
            </div>
            <h2 className="font-display text-lg font-bold uppercase tracking-wider text-ink-100">XP Growth — 7 Days</h2>
          </div>
          <span className="font-heading text-xs text-ink-500">Weekly Evolution</span>
        </div>
        <LineChart data={xpHistory} color="#ef4444" height={180} />
        <div className="flex items-center justify-between mt-3 text-xs text-ink-500">
          {['7d ago', '6d', '5d', '4d', '3d', '2d', 'Today'].map((d, i) => <span key={i}>{d}</span>)}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="neu-card rounded-2xl p-6 animate-slide-up">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
              <Target size={18} style={{ color: '#f97316' }} />
            </div>
            <h2 className="font-display text-lg font-bold uppercase tracking-wider text-ink-100">Quest Completion</h2>
          </div>
          <BarChart data={questHistory} color="#f97316" height={160} />
          <div className="flex items-center justify-between mt-3 text-xs text-ink-500">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => <span key={i}>{d}</span>)}
          </div>
        </div>

        <div className="neu-card rounded-2xl p-6 animate-slide-up">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
              <Brain size={18} style={{ color: '#f43f5e' }} />
            </div>
            <h2 className="font-display text-lg font-bold uppercase tracking-wider text-ink-100">Mood & Energy</h2>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-heading text-xs text-ink-400">Mood</span>
                <span className="font-display text-xs font-bold" style={{ color: '#f43f5e' }}>{state.mood}%</span>
              </div>
              <LineChart data={moodHistory} color="#f43f5e" height={60} compact />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-heading text-xs text-ink-400">Energy</span>
                <span className="font-display text-xs font-bold" style={{ color: '#d97706' }}>{state.energy}%</span>
              </div>
              <LineChart data={energyHistory} color="#d97706" height={60} compact />
            </div>
          </div>
        </div>
      </div>

      <div className="neu-card rounded-2xl p-6 animate-slide-up">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
            <Activity size={18} style={{ color: '#34d399' }} />
          </div>
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-ink-100">Stat Distribution</h2>
        </div>
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <RadarChart stats={STAT_DEFS.map(d => ({ name: d.name, value: state.stats[d.id], color: d.color }))} />
          <div className="flex-1 grid grid-cols-2 gap-3 w-full">
            {STAT_DEFS.map(def => {
              const value = state.stats[def.id];
              return (
                <div key={def.id} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ background: def.color }} />
                  <span className="font-heading text-xs text-ink-400 flex-1">{def.name}</span>
                  <span className="font-display text-xs font-bold" style={{ color: def.color }}>{value}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="neu-card rounded-2xl p-6 animate-slide-up">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
              <Award size={18} style={{ color: '#d97706' }} />
            </div>
            <h2 className="font-display text-lg font-bold uppercase tracking-wider text-ink-100">Rank Prediction</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl neu-icon flex items-center justify-center">
                <span className="font-display text-xl font-bold" style={{ color: rank.color }}>{rank.id.charAt(0)}</span>
              </div>
              <div className="flex-1">
                <p className="font-heading text-sm text-ink-400">Current Rank</p>
                <p className="font-display text-lg font-bold" style={{ color: rank.color }}>{rank.name}</p>
                <p className="text-xs text-ink-500">Level {level}</p>
              </div>
            </div>
            {nextRank && (
              <>
                <div className="flex items-center justify-center gap-2 text-ink-400">
                  <div className="flex-1 neu-divider" />
                  <ChevronRight size={16} />
                  <div className="flex-1 neu-divider" />
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl neu-icon-inset flex items-center justify-center opacity-60">
                    <span className="font-display text-xl font-bold" style={{ color: nextRank.color }}>{nextRank.id.charAt(0)}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-heading text-sm text-ink-400">Next Rank</p>
                    <p className="font-display text-lg font-bold" style={{ color: nextRank.color }}>{nextRank.name}</p>
                    <p className="text-xs text-ink-500">Est. {daysToNextRank} days at current pace</p>
                  </div>
                </div>
                <div className="p-3 rounded-xl neu-inset">
                  <p className="text-xs text-ink-400">{nextRank.description}</p>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="neu-card rounded-2xl p-6 animate-slide-up">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
              <AlertTriangle size={18} style={{ color: '#dc2626' }} />
            </div>
            <h2 className="font-display text-lg font-bold uppercase tracking-wider text-ink-100">Burnout Analysis</h2>
          </div>
          <div className="space-y-4">
            <div className="relative w-32 h-32 mx-auto">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(163,177,198,0.2)" strokeWidth="6" />
                <circle cx="50" cy="50" r="42" fill="none" stroke={state.burnoutRisk > 60 ? '#dc2626' : state.burnoutRisk > 30 ? '#d97706' : '#34d399'} strokeWidth="6" strokeLinecap="round"
                  strokeDasharray={`${(state.burnoutRisk / 100) * 264} 264`}
                  style={{ transition: 'stroke-dasharray 1s ease-out' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-2xl font-bold" style={{ color: state.burnoutRisk > 60 ? '#dc2626' : state.burnoutRisk > 30 ? '#d97706' : '#34d399' }}>{state.burnoutRisk}%</span>
                <span className="font-heading text-[10px] uppercase text-ink-500">Risk</span>
              </div>
            </div>
            <div className="p-3 rounded-xl neu-inset">
              <p className="font-heading text-xs font-semibold text-ink-300 mb-1">AI Assessment</p>
              <p className="text-xs text-ink-400">
                {burnoutTrend === 'rising' && 'Your activity intensity is high. The system recommends scheduling recovery quests and reducing quest difficulty for the next 2 days.'}
                {burnoutTrend === 'stable' && 'Your burnout risk is moderate. Maintain your current pace but monitor energy levels. Consider adding a meditation session.'}
                {burnoutTrend === 'low' && 'Your recovery balance is excellent. You can safely increase quest difficulty or add bonus challenges.'}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="neu-inset-sm rounded-lg p-3 text-center">
                <p className="font-display text-lg font-bold" style={{ color: '#f43f5e' }}>{state.mood}%</p>
                <p className="font-heading text-[10px] uppercase text-ink-500">Mood</p>
              </div>
              <div className="neu-inset-sm rounded-lg p-3 text-center">
                <p className="font-display text-lg font-bold" style={{ color: '#d97706' }}>{state.energy}%</p>
                <p className="font-heading text-[10px] uppercase text-ink-500">Energy</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="neu-card rounded-2xl p-6 animate-slide-up">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
            <Calendar size={18} style={{ color: '#fb923c' }} />
          </div>
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-ink-100">Weekly Evolution Report</h2>
        </div>
        <div className="space-y-3">
          {[
            { label: 'Quests completed', value: `${state.completedQuests} total`, change: '+23%', color: '#f97316' },
            { label: 'XP earned', value: `${state.totalXp.toLocaleString()} total`, change: '+18%', color: '#ef4444' },
            { label: 'Average stat growth', value: `+${Math.round(avgStat * 0.12)} points`, change: '+5%', color: '#34d399' },
            { label: 'Streak maintained', value: `${state.streak} days`, change: 'active', color: '#d97706' },
            { label: 'Recovery sessions', value: '4 completed', change: '+2', color: '#fb923c' },
            { label: 'Nutrition adherence', value: '87%', change: '+4%', color: '#f43f5e' },
          ].map(r => (
            <div key={r.label} className="flex items-center justify-between p-3 rounded-xl neu-surface-sm">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full" style={{ background: r.color }} />
                <span className="font-heading text-sm text-ink-300">{r.label}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-ink-400">{r.value}</span>
                <span className="neu-chip" style={{ color: r.color }}>{r.change}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ icon: Icon, label, value, color, trend }: { icon: typeof Flame; label: string; value: string; color: string; trend: string }) {
  return (
    <div className="neu-card rounded-xl p-4 animate-slide-up">
      <div className="flex items-center justify-between mb-3">
        <div className="w-9 h-9 rounded-lg neu-icon flex items-center justify-center">
          <Icon size={16} style={{ color }} />
        </div>
        <span className="neu-chip" style={{ color }}>{trend}</span>
      </div>
      <p className="font-display text-xl font-bold text-ink-100">{value}</p>
      <p className="font-heading text-[10px] uppercase text-ink-500 mt-0.5">{label}</p>
    </div>
  );
}

function LineChart({ data, color, height, compact }: { data: number[]; color: string; height: number; compact?: boolean }) {
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const width = 100;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * (height - 10) - 5;
    return `${x},${y}`;
  }).join(' ');
  const areaPoints = `0,${height} ${points} ${width},${height}`;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" style={{ height }} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-${color.replace('#', '')}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill={`url(#grad-${color.replace('#', '')})`} />
      <polyline points={points} fill="none" stroke={color} strokeWidth={compact ? "0.5" : "0.8"} strokeLinejoin="round" strokeLinecap="round" />
      {!compact && data.map((v, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - ((v - min) / range) * (height - 10) - 5;
        return <circle key={i} cx={x} cy={y} r="1" fill={color} />;
      })}
    </svg>
  );
}

function BarChart({ data, color, height }: { data: number[]; color: string; height: number }) {
  const max = Math.max(...data, 1);
  return (
    <div className="flex items-end justify-between gap-2" style={{ height }}>
      {data.map((v, i) => {
        const h = (v / max) * 100;
        return (
          <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
            <div className="w-full rounded-t-md transition-all duration-700" style={{ height: `${h}%`, background: `linear-gradient(180deg, ${color}, ${color}40)` }} />
          </div>
        );
      })}
    </div>
  );
}

function RadarChart({ stats }: { stats: { name: string; value: number; color: string }[] }) {
  const size = 200;
  const center = size / 2;
  const maxRadius = 75;
  const maxVal = Math.max(...stats.map(s => s.value), 100);
  const angleStep = (Math.PI * 2) / stats.length;
  const points = stats.map((s, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const r = (s.value / maxVal) * maxRadius;
    return { x: center + Math.cos(angle) * r, y: center + Math.sin(angle) * r };
  });
  const polygonPoints = points.map(p => `${p.x},${p.y}`).join(' ');
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="shrink-0" style={{ width: size, height: size }}>
      {[0.25, 0.5, 0.75, 1].map(r => (
        <circle key={r} cx={center} cy={center} r={maxRadius * r} fill="none" stroke="rgba(163,177,198,0.2)" strokeWidth="0.5" />
      ))}
      {stats.map((_, i) => {
        const angle = i * angleStep - Math.PI / 2;
        return <line key={i} x1={center} y1={center} x2={center + Math.cos(angle) * maxRadius} y2={center + Math.sin(angle) * maxRadius} stroke="rgba(163,177,198,0.15)" strokeWidth="0.5" />;
      })}
      <polygon points={polygonPoints} fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="1" />
      {points.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="2" fill={stats[i].color} />)}
    </svg>
  );
}
