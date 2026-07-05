import { useState } from 'react';
import { useApp } from '../lib/store';
import { RARITY_CONFIG, type Quest, type QuestPhase } from '../lib/types';
import {
  Swords, Clock, Zap, Trophy, Skull, Castle, RefreshCw, Check, ChevronDown,
  Sun, CloudSun, Moon, CloudMoon, Dumbbell, Brain, Briefcase, Users, Target,
  HeartPulse, DollarSign, Compass, Sparkles
} from 'lucide-react';

const PHASE_CONFIG: Record<QuestPhase, { label: string; icon: typeof Sun; color: string }> = {
  morning: { label: 'Morning', icon: Sun, color: '#d97706' },
  afternoon: { label: 'Afternoon', icon: CloudSun, color: '#fb923c' },
  evening: { label: 'Evening', icon: Moon, color: '#f97316' },
  night: { label: 'Night', icon: CloudMoon, color: '#ef4444' },
};

const CATEGORY_ICONS: Record<string, typeof Dumbbell> = {
  fitness: Dumbbell, bodybuilding: Dumbbell, study: Brain, productivity: Briefcase,
  social: Users, focus: Target, recovery: HeartPulse, financial: DollarSign,
  exploration: Compass, mental: Sparkles,
};

export function QuestPage() {
  const { state, completeQuest, generateNewQuests, addBossQuest, addShadowQuest, addDungeonQuest } = useApp();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed' | QuestPhase>('all');

  const filteredQuests = state.quests.filter(q => {
    if (filter === 'all') return true;
    if (filter === 'active') return !q.completed;
    if (filter === 'completed') return q.completed;
    return q.phase === filter;
  });

  const phases: QuestPhase[] = ['morning', 'afternoon', 'evening', 'night'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-rise">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
              <Swords size={18} style={{ color: '#f97316' }} />
            </div>
            <h1 className="font-display text-2xl font-bold uppercase tracking-wider text-ink-100">Quest System</h1>
          </div>
          <p className="text-sm text-ink-400">AI-generated missions optimized for your evolution</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={generateNewQuests} className="neu-btn px-3 py-2 flex items-center gap-1.5 text-xs">
            <RefreshCw size={14} /> Regenerate
          </button>
          <button onClick={addBossQuest} className="neu-btn px-3 py-2 flex items-center gap-1.5 text-xs" style={{ color: '#d97706' }}>
            <Trophy size={14} /> Boss
          </button>
          <button onClick={addShadowQuest} className="neu-btn px-3 py-2 flex items-center gap-1.5 text-xs" style={{ color: '#dc2626' }}>
            <Skull size={14} /> Shadow
          </button>
          <button onClick={addDungeonQuest} className="neu-btn px-3 py-2 flex items-center gap-1.5 text-xs" style={{ color: '#f97316' }}>
            <Castle size={14} /> Dungeon
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: 'all', label: 'All' },
          { id: 'active', label: 'Active' },
          { id: 'completed', label: 'Completed' },
          ...phases.map(p => ({ id: p, label: PHASE_CONFIG[p].label })),
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id as any)}
            className={`px-3 py-1.5 rounded-xl font-heading text-xs font-medium uppercase tracking-wider transition-all ${
              filter === f.id ? 'text-white' : 'text-ink-400'
            }`}
            style={filter === f.id ? {
              background: 'linear-gradient(135deg, #f97316, #ef4444)',
              boxShadow: '3px 3px 7px rgba(0, 0, 0, 0.4), -3px -3px 7px rgba(50, 20, 25, 0.1)',
            } : {
              background: '#14141c',
              boxShadow: '3px 3px 6px rgba(0, 0, 0, 0.4), -3px -3px 6px rgba(50, 20, 25, 0.08)',
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filter === 'all' || filter === 'active' || filter === 'completed' ? (
        <div className="space-y-6">
          {phases.map(phase => {
            const phaseQuests = filteredQuests.filter(q => q.phase === phase);
            if (phaseQuests.length === 0) return null;
            const cfg = PHASE_CONFIG[phase];
            const PhaseIcon = cfg.icon;
            return (
              <div key={phase}>
                <div className="flex items-center gap-2 mb-3">
                  <PhaseIcon size={16} style={{ color: cfg.color }} />
                  <h2 className="font-display text-sm font-bold uppercase tracking-wider" style={{ color: cfg.color }}>{cfg.label}</h2>
                  <div className="flex-1 neu-divider" />
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {phaseQuests.map(quest => (
                    <QuestCard key={quest.id} quest={quest} expanded={expandedId === quest.id} onToggle={() => setExpandedId(expandedId === quest.id ? null : quest.id)} onComplete={() => completeQuest(quest.id)} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredQuests.map(quest => (
            <QuestCard key={quest.id} quest={quest} expanded={expandedId === quest.id} onToggle={() => setExpandedId(expandedId === quest.id ? null : quest.id)} onComplete={() => completeQuest(quest.id)} />
          ))}
        </div>
      )}

      {filteredQuests.length === 0 && (
        <div className="neu-card rounded-2xl p-12 text-center">
          <Swords size={40} className="mx-auto text-ink-400 mb-3" />
          <p className="font-heading text-ink-400">No quests in this category</p>
          <p className="text-xs text-ink-500 mt-1">Generate new quests or change the filter</p>
        </div>
      )}
    </div>
  );
}

function QuestCard({ quest, expanded, onToggle, onComplete }: { quest: Quest; expanded: boolean; onToggle: () => void; onComplete: () => void }) {
  const rarity = RARITY_CONFIG[quest.rarity];
  const CatIcon = CATEGORY_ICONS[quest.category] || Target;
  const phaseCfg = PHASE_CONFIG[quest.phase];

  const priorityColors: Record<string, string> = {
    Low: '#94a3b8', Medium: '#fb923c', High: '#d97706', Critical: '#dc2626',
  };

  return (
    <div className={`neu-card rounded-xl overflow-hidden transition-all duration-300 ${quest.completed ? 'opacity-50' : ''}`}>
      <div className="h-1" style={{ background: `linear-gradient(90deg, ${rarity.color}, transparent)` }} />

      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg neu-icon flex items-center justify-center shrink-0">
            <CatIcon size={18} style={{ color: rarity.color }} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="neu-chip" style={{ color: rarity.color }}>{quest.rarity}</span>
              {quest.isBoss && <span className="neu-chip" style={{ color: '#d97706' }}><Trophy size={8} /> BOSS</span>}
              {quest.isShadow && <span className="neu-chip" style={{ color: '#dc2626' }}><Skull size={8} /> SHADOW</span>}
              {quest.isDungeon && <span className="neu-chip" style={{ color: '#f97316' }}><Castle size={8} /> DUNGEON</span>}
              <span className="neu-chip" style={{ color: priorityColors[quest.priority] }}>{quest.priority}</span>
            </div>
            <h3 className="font-display text-base font-bold text-ink-100 leading-tight">{quest.title}</h3>
          </div>
          <div className="text-right shrink-0">
            <p className="font-display text-lg font-bold" style={{ color: rarity.color }}>+{quest.xpReward}</p>
            <p className="font-heading text-[9px] uppercase text-ink-500">XP</p>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-3 text-xs text-ink-400">
          <span className="flex items-center gap-1"><Clock size={11} /> {quest.startTime} - {quest.deadline}</span>
          <span className="flex items-center gap-1"><Zap size={11} /> {quest.duration} min</span>
          <span className="flex items-center gap-1" style={{ color: phaseCfg.color }}>
            <phaseCfg.icon size={11} /> {phaseCfg.label}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-3">
          {quest.targets.map(t => (
            <span key={t} className="text-[10px] px-2 py-0.5 rounded-md font-heading text-ink-400 neu-inset-sm">
              {t}
            </span>
          ))}
        </div>

        <button onClick={onToggle} className="w-full mt-3 flex items-center justify-center gap-1 text-xs text-ink-400 transition py-1.5 rounded-lg">
          {expanded ? 'Hide' : 'View'} Details
          <ChevronDown size={14} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>

        {expanded && (
          <div className="mt-3 pt-3 neu-divider animate-slide-up">
            <p className="text-sm text-ink-400 mb-3 italic">{quest.description}</p>
            <div className="space-y-2">
              {quest.exercises.map((ex, i) => (
                <div key={i} className="flex items-start gap-3 p-2.5 rounded-lg neu-surface-sm">
                  <div className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 font-display text-xs font-bold neu-icon-inset" style={{ color: rarity.color }}>
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-heading text-sm font-semibold text-ink-100">{ex.name}</p>
                      <span className="font-display text-xs font-bold" style={{ color: '#ef4444' }}>{ex.sets} × {ex.reps}</span>
                    </div>
                    <p className="text-[11px] text-ink-400 mt-0.5">{ex.instructions}</p>
                    <div className="flex items-center gap-3 mt-1 text-[10px] text-ink-500">
                      <span>Target: {ex.target}</span>
                      <span>Rest: {ex.rest}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {Object.entries(quest.statRewards).map(([stat, amount]) => (
                <span key={stat} className="neu-chip" style={{ color: '#34d399' }}>
                  +{amount} {stat}
                </span>
              ))}
            </div>
          </div>
        )}

        {!quest.completed ? (
          <button
            onClick={onComplete}
            className="w-full mt-3 py-2.5 rounded-xl font-heading text-sm font-semibold uppercase tracking-wider text-white transition-all duration-300"
            style={{ background: `linear-gradient(135deg, ${rarity.color}, ${rarity.color}dd)`, boxShadow: '3px 3px 7px rgba(0, 0, 0, 0.4), -3px -3px 7px rgba(50, 20, 25, 0.1)' }}
          >
            <Check size={14} className="inline mr-1.5" /> Complete Quest
          </button>
        ) : (
          <div className="w-full mt-3 py-2.5 rounded-xl font-heading text-sm font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 neu-inset" style={{ color: '#34d399' }}>
            <Check size={14} /> Completed
          </div>
        )}
      </div>
    </div>
  );
}
