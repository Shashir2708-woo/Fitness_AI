import { useState } from 'react';
import { useApp } from '../lib/store';
import { STAT_DEFS } from '../lib/types';
import { StatBar } from '../components/StatBar';
import {
  Dumbbell, Zap, Activity, ChevronRight,
  Target, Ruler, Moon, Apple, Info
} from 'lucide-react';

interface WorkoutProgram {
  id: string;
  name: string;
  category: 'home' | 'gym';
  level: string;
  duration: string;
  focus: string;
  exercises: { name: string; sets: string; reps: string; rest: string; target: string }[];
  statFocus: string[];
  color: string;
}

const PROGRAMS: WorkoutProgram[] = [
  { id: 'pushup-prog', name: 'Push-up Progression', category: 'home', level: 'Beginner → Advanced', duration: '8 weeks', focus: 'Chest, Triceps, Shoulders', color: '#f43f5e', statFocus: ['strength', 'endurance'], exercises: [
    { name: 'Week 1-2: Wall Push-ups', sets: '3', reps: '15 reps', rest: '45 sec', target: 'Chest' },
    { name: 'Week 3-4: Knee Push-ups', sets: '3', reps: '12 reps', rest: '45 sec', target: 'Chest' },
    { name: 'Week 5-6: Standard Push-ups', sets: '4', reps: '10 reps', rest: '60 sec', target: 'Chest' },
    { name: 'Week 7-8: Diamond Push-ups', sets: '4', reps: '8 reps', rest: '60 sec', target: 'Chest/Triceps' },
  ]},
  { id: 'pullup-prog', name: 'Pull-up Progression', category: 'home', level: 'Beginner → Advanced', duration: '10 weeks', focus: 'Back, Biceps, Core', color: '#fb923c', statFocus: ['strength', 'agility'], exercises: [
    { name: 'Week 1-2: Dead Hangs', sets: '3', reps: '20 sec', rest: '45 sec', target: 'Grip/Back' },
    { name: 'Week 3-4: Scapular Pull-ups', sets: '3', reps: '8 reps', rest: '45 sec', target: 'Back' },
    { name: 'Week 5-6: Negative Pull-ups', sets: '3', reps: '5 reps', rest: '60 sec', target: 'Back' },
    { name: 'Week 7-8: Assisted Pull-ups', sets: '3', reps: '5 reps', rest: '60 sec', target: 'Back' },
    { name: 'Week 9-10: Full Pull-ups', sets: '4', reps: '5 reps', rest: '90 sec', target: 'Back' },
  ]},
  { id: 'squat-prog', name: 'Squat Progression', category: 'home', level: 'Beginner → Advanced', duration: '6 weeks', focus: 'Legs, Glutes, Core', color: '#34d399', statFocus: ['strength', 'endurance'], exercises: [
    { name: 'Week 1-2: Chair Squats', sets: '3', reps: '12 reps', rest: '45 sec', target: 'Legs' },
    { name: 'Week 3-4: Bodyweight Squats', sets: '4', reps: '15 reps', rest: '45 sec', target: 'Legs' },
    { name: 'Week 5-6: Jump Squats', sets: '4', reps: '10 reps', rest: '60 sec', target: 'Legs/Power' },
  ]},
  { id: 'chest-gym', name: 'Chest Hypertrophy (Gym)', category: 'gym', level: 'Intermediate', duration: '45 min', focus: 'Chest, Triceps', color: '#f43f5e', statFocus: ['strength'], exercises: [
    { name: 'Barbell Bench Press', sets: '4', reps: '8-10 reps', rest: '90 sec', target: 'Chest' },
    { name: 'Incline Dumbbell Press', sets: '3', reps: '10-12 reps', rest: '75 sec', target: 'Upper Chest' },
    { name: 'Cable Flyes', sets: '3', reps: '12-15 reps', rest: '60 sec', target: 'Chest' },
    { name: 'Tricep Pushdowns', sets: '3', reps: '12-15 reps', rest: '60 sec', target: 'Triceps' },
  ]},
  { id: 'back-gym', name: 'Back Builder (Gym)', category: 'gym', level: 'Intermediate', duration: '45 min', focus: 'Back, Biceps', color: '#fb923c', statFocus: ['strength'], exercises: [
    { name: 'Pull-ups', sets: '4', reps: '6-8 reps', rest: '90 sec', target: 'Back' },
    { name: 'Barbell Rows', sets: '4', reps: '8-10 reps', rest: '90 sec', target: 'Back' },
    { name: 'Lat Pulldowns', sets: '3', reps: '10-12 reps', rest: '75 sec', target: 'Lats' },
    { name: 'Face Pulls', sets: '3', reps: '15 reps', rest: '60 sec', target: 'Rear Delts' },
  ]},
  { id: 'leg-gym', name: 'Leg Day Power (Gym)', category: 'gym', level: 'Advanced', duration: '50 min', focus: 'Quads, Hamstrings, Glutes', color: '#34d399', statFocus: ['strength', 'endurance'], exercises: [
    { name: 'Barbell Squats', sets: '4', reps: '6-8 reps', rest: '120 sec', target: 'Quads' },
    { name: 'Romanian Deadlifts', sets: '3', reps: '8-10 reps', rest: '90 sec', target: 'Hamstrings' },
    { name: 'Walking Lunges', sets: '3', reps: '12 reps each', rest: '60 sec', target: 'Legs' },
    { name: 'Calf Raises', sets: '4', reps: '15-20 reps', rest: '45 sec', target: 'Calves' },
  ]},
  { id: 'abs-core', name: 'Iron Core Routine', category: 'home', level: 'All levels', duration: '15 min', focus: 'Abs, Obliques, Deep Core', color: '#d97706', statFocus: ['strength', 'agility'], exercises: [
    { name: 'Plank', sets: '3', reps: '45 sec', rest: '30 sec', target: 'Core' },
    { name: 'Bicycle Crunches', sets: '3', reps: '20 reps', rest: '30 sec', target: 'Obliques' },
    { name: 'Leg Raises', sets: '3', reps: '12 reps', rest: '40 sec', target: 'Lower Abs' },
    { name: 'Russian Twists', sets: '3', reps: '20 reps', rest: '30 sec', target: 'Obliques' },
    { name: 'Dead Bug', sets: '3', reps: '10 reps', rest: '30 sec', target: 'Deep Core' },
  ]},
  { id: 'running', name: 'Endurance Running Plan', category: 'home', level: 'Beginner → Advanced', duration: '8 weeks', focus: 'Cardio, Endurance, Lungs', color: '#f43f5e', statFocus: ['endurance', 'agility'], exercises: [
    { name: 'Week 1-2: Walk-Jog Intervals', sets: '1', reps: '20 min', rest: '—', target: 'Cardio' },
    { name: 'Week 3-4: Continuous Jog', sets: '1', reps: '25 min', rest: '—', target: 'Endurance' },
    { name: 'Week 5-6: 5K Build', sets: '1', reps: '30 min', rest: '—', target: 'Endurance' },
    { name: 'Week 7-8: 5K Run', sets: '1', reps: '35 min', rest: '—', target: 'Endurance' },
  ]},
  { id: 'mobility', name: 'Mobility & Posture', category: 'home', level: 'All levels', duration: '15 min', focus: 'Mobility, Posture, Recovery', color: '#f97316', statFocus: ['agility', 'discipline'], exercises: [
    { name: 'Cat-Cow Stretch', sets: '2', reps: '10 reps', rest: '15 sec', target: 'Spine' },
    { name: 'World\'s Greatest Stretch', sets: '2', reps: '5 reps each', rest: '15 sec', target: 'Full Body' },
    { name: 'Hip Flexor Stretch', sets: '2', reps: '30 sec each', rest: '15 sec', target: 'Hips' },
    { name: 'Thoracic Rotation', sets: '2', reps: '8 reps each', rest: '15 sec', target: 'Upper Back' },
  ]},
];

const HEIGHT_SUPPORT = [
  { icon: Ruler, title: 'Stretching Routines', desc: 'Spine decompression and full-body stretches to maintain posture and mobility', color: '#fb923c' },
  { icon: Activity, title: 'Hanging Exercises', desc: 'Dead hangs and bar work to decompress the spine and improve shoulder mobility', color: '#34d399' },
  { icon: Target, title: 'Posture Correction', desc: 'Targeted exercises to fix rounded shoulders, forward head, and anterior pelvic tilt', color: '#f97316' },
  { icon: Moon, title: 'Sleep Optimization', desc: 'Sleep is when growth hormone peaks. Optimize your sleep for maximum recovery', color: '#ef4444' },
  { icon: Apple, title: 'Nutrition Guidance', desc: 'Adequate protein, calcium, and vitamin D support bone health and natural growth', color: '#34d399' },
];

export function FitnessPage() {
  const { state } = useApp();
  const [selectedProgram, setSelectedProgram] = useState<WorkoutProgram | null>(null);
  const [filter, setFilter] = useState<'all' | 'home' | 'gym'>('all');

  const filteredPrograms = PROGRAMS.filter(p => filter === 'all' || p.category === filter);
  const fitnessStats = ['strength', 'endurance', 'agility'] as const;

  return (
    <div className="space-y-6">
      <div className="animate-rise">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
            <Dumbbell size={18} style={{ color: '#f43f5e' }} />
          </div>
          <h1 className="font-display text-2xl font-bold uppercase tracking-wider text-ink-100">Bodybuilding & Fitness</h1>
        </div>
        <p className="text-sm text-ink-400">AI-guided physical evolution programs</p>
      </div>

      <div className="neu-card rounded-2xl p-6 animate-slide-up">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
            <Activity size={18} style={{ color: '#f43f5e' }} />
          </div>
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-ink-100">Physical Stats</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {fitnessStats.map(statId => (
            <StatBar key={statId} statId={statId} value={state.stats[statId]} />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {[
          { id: 'all', label: 'All Programs' },
          { id: 'home', label: 'Home' },
          { id: 'gym', label: 'Gym' },
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id as any)}
            className={`px-4 py-2 rounded-xl font-heading text-xs font-medium uppercase tracking-wider transition-all ${
              filter === f.id ? 'text-white' : 'text-ink-400'
            }`}
            style={filter === f.id ? {
              background: 'linear-gradient(135deg, #f43f5e, #e11d48)',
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPrograms.map(program => (
          <button
            key={program.id}
            onClick={() => setSelectedProgram(program)}
            className="neu-card-interactive rounded-xl p-5 text-left"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-lg neu-icon flex items-center justify-center">
                <Dumbbell size={18} style={{ color: program.color }} />
              </div>
              <span className="neu-chip" style={{ color: program.color }}>
                {program.category === 'home' ? 'HOME' : 'GYM'}
              </span>
            </div>
            <h3 className="font-display text-base font-bold text-ink-100 mb-1">{program.name}</h3>
            <p className="text-xs text-ink-400 mb-3">{program.focus}</p>
            <div className="flex items-center gap-3 text-[10px] text-ink-500">
              <span className="flex items-center gap-1"><Zap size={10} /> {program.duration}</span>
              <span className="flex items-center gap-1"><Target size={10} /> {program.level}</span>
            </div>
            <div className="mt-3 flex items-center gap-1 text-xs" style={{ color: program.color }}>
              View Program <ChevronRight size={12} />
            </div>
          </button>
        ))}
      </div>

      <div className="neu-card rounded-2xl p-6 animate-slide-up">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
            <Ruler size={18} style={{ color: '#fb923c' }} />
          </div>
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-ink-100">Height Support System</h2>
        </div>
        <div className="flex items-start gap-2 mb-5 p-3 rounded-xl neu-inset">
          <Info size={14} className="text-ink-400 shrink-0 mt-0.5" />
          <p className="text-xs text-ink-400">For teenage users: these routines support natural growth through posture, mobility, and sleep optimization. The system never promises unrealistic height growth — genetics determine your maximum potential.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {HEIGHT_SUPPORT.map(item => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="neu-surface-sm rounded-xl p-4">
                <div className="w-9 h-9 rounded-lg neu-icon flex items-center justify-center mb-3">
                  <Icon size={16} style={{ color: item.color }} />
                </div>
                <h3 className="font-heading text-sm font-semibold text-ink-100 mb-1">{item.title}</h3>
                <p className="text-xs text-ink-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {selectedProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0, 0, 0, 0.6)' }} onClick={() => setSelectedProgram(null)}>
          <div className="neu-surface rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto animate-scale-in" onClick={e => e.stopPropagation()}>
            <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${selectedProgram.color}, transparent)` }} />
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-ink-100">{selectedProgram.name}</h2>
                  <p className="text-sm text-ink-400 mt-1">{selectedProgram.focus}</p>
                </div>
                <button onClick={() => setSelectedProgram(null)} className="text-ink-500 hover:text-ink-100 text-2xl leading-none w-8 h-8 rounded-lg neu-icon flex items-center justify-center">×</button>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="neu-chip" style={{ color: selectedProgram.color }}>{selectedProgram.category === 'home' ? 'HOME' : 'GYM'}</span>
                <span className="neu-chip text-ink-400"><Zap size={10} /> {selectedProgram.duration}</span>
                <span className="neu-chip text-ink-400"><Target size={10} /> {selectedProgram.level}</span>
              </div>
              <div className="space-y-2">
                {selectedProgram.exercises.map((ex, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg neu-surface-sm">
                    <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 font-display text-xs font-bold neu-icon-inset" style={{ color: selectedProgram.color }}>
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-heading text-sm font-semibold text-ink-100">{ex.name}</p>
                      <div className="flex items-center gap-3 mt-1 text-[11px] text-ink-400">
                        <span>{ex.sets} sets × {ex.reps}</span>
                        <span>Rest: {ex.rest}</span>
                        <span>Target: {ex.target}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {selectedProgram.statFocus.map(s => {
                  const def = STAT_DEFS.find(d => d.id === s)!;
                  return <span key={s} className="neu-chip" style={{ color: def.color }}>+{def.name}</span>;
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
