import { useState } from 'react';
import { useApp } from '../lib/store';
import type { UserProfile } from '../lib/types';
import { ParticleField } from './ParticleField';
import { NeuralBackground } from './NeuralBackground';
import {
  User, Calendar, Globe, Ruler, Activity, Dumbbell, Clock, Target,
  Moon, Heart, Brain, DollarSign, ChevronRight, ChevronLeft, Sparkles, Check
} from 'lucide-react';

const COUNTRIES = ['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Japan', 'Brazil', 'India', 'Mexico', 'Spain', 'Italy', 'Netherlands', 'Sweden', 'South Korea', 'Other'];
const BODY_TYPES = ['Ectomorph (Lean)', 'Mesomorph (Athletic)', 'Endomorph (Solid)'];
const FITNESS_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Athlete'];
const WORKOUT_EXP = ['No experience', 'Less than 6 months', '6-12 months', '1-2 years', '3+ years'];
const ROUTINES = ['Student', 'Full-time worker', 'Part-time', 'Freelancer', 'Unemployed', 'Other'];
const SLEEP_SCHEDULES = ['Early bird (10PM-6AM)', 'Standard (11PM-7AM)', 'Night owl (1AM-9AM)', 'Irregular'];
const DIETS = ['Omnivore', 'Vegetarian', 'Vegan', 'Pescatarian', 'Keto', 'Mediterranean', 'No preference'];
const SKILL_INTERESTS = ['Programming', 'Music', 'Art', 'Writing', 'Languages', 'Public Speaking', 'Business', 'Cooking', 'Photography', 'Gaming', 'Chess', 'Martial Arts'];
const GOALS = ['Build muscle', 'Lose weight', 'Get stronger', 'Improve endurance', 'Better focus', 'More discipline', 'Higher confidence', 'Better social skills', 'Financial discipline', 'Mental clarity', 'Academic success', 'Leadership'];
const FINANCIAL_GOALS = ['Save money', 'Build emergency fund', 'Start investing', 'Pay off debt', 'Track expenses', 'Build income streams'];

const STEPS = [
  { title: 'Identity', icon: User, desc: 'Tell the system who you are' },
  { title: 'Physical', icon: Activity, desc: 'Your body data' },
  { title: 'Lifestyle', icon: Clock, desc: 'Your daily patterns' },
  { title: 'Goals', icon: Target, desc: 'What you want to become' },
  { title: 'Mind', icon: Brain, desc: 'Your mental state' },
  { title: 'Interests', icon: Sparkles, desc: 'Your skills & finances' },
];

export function Onboarding() {
  const { completeOnboarding } = useApp();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Partial<UserProfile>>({
    goals: [], habits: [], skillInterests: [], financialGoals: [],
    avatarSeed: Math.random().toString(36).substring(7), specialization: 'Unspecialized',
  });

  function update<K extends keyof UserProfile>(key: K, value: UserProfile[K]) {
    setForm(f => ({ ...f, [key]: value }));
  }
  function toggleArray(key: 'goals' | 'habits' | 'skillInterests' | 'financialGoals', value: string) {
    setForm(f => {
      const arr = f[key] || [];
      return { ...f, [key]: arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value] };
    });
  }
  function next() { if (step < STEPS.length - 1) setStep(step + 1); else completeOnboarding(form as UserProfile); }
  function prev() { if (step > 0) setStep(step - 1); }

  const canProceed = (() => {
    switch (step) {
      case 0: return form.name && form.age && form.country;
      case 1: return form.height && form.weight && form.bodyType && form.fitnessLevel;
      case 2: return form.dailyRoutine && form.schedule && form.freeTime && form.sleepSchedule;
      case 3: return (form.goals?.length || 0) > 0;
      case 4: return form.dietPreference && form.stressLevel != null && form.confidenceLevel != null;
      case 5: return (form.skillInterests?.length || 0) > 0;
      default: return true;
    }
  })();

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden" style={{ background: '#0a0a0f' }}>
      <NeuralBackground />
      <ParticleField density={50} className="opacity-20" />

      <div className="relative z-10 w-full max-w-2xl">
        <div className="text-center mb-8 animate-rise">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-4 neu-icon rounded-2xl">
            <Sparkles size={28} style={{ color: '#ef4444' }} />
          </div>
          <h1 className="font-display text-3xl font-bold gradient-text tracking-wider">LEVELUP SYSTEM</h1>
          <p className="font-heading text-sm uppercase tracking-[0.3em] text-ink-500 mt-1">Evolution Initialization</p>
        </div>

        <div className="flex items-center justify-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={i} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${i === step ? 'scale-110' : ''}`}
                style={i <= step ? {
                  background: i === step ? '#14141c' : '#14141c',
                  boxShadow: i === step
                    ? '3px 3px 7px rgba(0, 0, 0, 0.4), -3px -3px 7px rgba(50, 20, 25, 0.1)'
                    : 'inset 2px 2px 5px rgba(0, 0, 0, 0.4), inset -2px -2px 5px rgba(50, 20, 25, 0.08)',
                } : { background: '#14141c', boxShadow: 'inset 2px 2px 5px rgba(0, 0, 0, 0.4), inset -2px -2px 5px rgba(50, 20, 25, 0.08)' }}>
                {i < step ? <Check size={14} style={{ color: '#34d399' }} /> : <s.icon size={14} style={{ color: i === step ? '#ef4444' : '#64748b' }} />}
              </div>
              {i < STEPS.length - 1 && <div className="w-6 h-px mx-1" style={{ background: i < step ? '#34d399' : 'rgba(239, 68, 68, 0.2)' }} />}
            </div>
          ))}
        </div>

        <div className="neu-surface rounded-2xl p-6 lg:p-8 animate-scale-in" key={step}>
          <div className="mb-6">
            <p className="font-heading text-xs uppercase tracking-[0.2em]" style={{ color: '#ef4444' }}>Step {step + 1} of {STEPS.length}</p>
            <h2 className="font-display text-2xl font-bold text-ink-100 mt-1">{STEPS[step].title}</h2>
            <p className="text-sm text-ink-400 mt-1">{STEPS[step].desc}</p>
          </div>

          <div className="space-y-4 min-h-[200px]">
            {step === 0 && (<>
              <Field label="Name" icon={User}><input type="text" value={form.name || ''} onChange={e => update('name', e.target.value)} placeholder="Enter your name" className="neu-input" /></Field>
              <Field label="Age" icon={Calendar}><input type="number" value={form.age || ''} onChange={e => update('age', Number(e.target.value))} placeholder="Enter your age" className="neu-input" /></Field>
              <Field label="Country" icon={Globe}><select value={form.country || ''} onChange={e => update('country', e.target.value)} className="neu-input"><option value="">Select country</option>{COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}</select></Field>
            </>)}
            {step === 1 && (<>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Height" icon={Ruler}><input type="text" value={form.height || ''} onChange={e => update('height', e.target.value)} placeholder="e.g. 175cm" className="neu-input" /></Field>
                <Field label="Weight" icon={Ruler}><input type="text" value={form.weight || ''} onChange={e => update('weight', e.target.value)} placeholder="e.g. 70kg" className="neu-input" /></Field>
              </div>
              <Field label="Body Type" icon={Activity}><div className="grid grid-cols-3 gap-2">{BODY_TYPES.map(t => <ChipButton key={t} active={form.bodyType === t} onClick={() => update('bodyType', t)} label={t.split(' ')[0]} />)}</div></Field>
              <Field label="Fitness Level" icon={Activity}><div className="grid grid-cols-2 gap-2">{FITNESS_LEVELS.map(l => <ChipButton key={l} active={form.fitnessLevel === l} onClick={() => update('fitnessLevel', l)} label={l} />)}</div></Field>
              <Field label="Workout Experience" icon={Dumbbell}><select value={form.workoutExperience || ''} onChange={e => update('workoutExperience', e.target.value)} className="neu-input"><option value="">Select experience</option>{WORKOUT_EXP.map(e => <option key={e} value={e}>{e}</option>)}</select></Field>
            </>)}
            {step === 2 && (<>
              <Field label="Daily Routine" icon={Clock}><div className="grid grid-cols-2 gap-2">{ROUTINES.map(r => <ChipButton key={r} active={form.dailyRoutine === r} onClick={() => update('dailyRoutine', r)} label={r} />)}</div></Field>
              <Field label="School/Work Schedule" icon={Clock}><input type="text" value={form.schedule || ''} onChange={e => update('schedule', e.target.value)} placeholder="e.g. 9AM-5PM" className="neu-input" /></Field>
              <Field label="Available Free Time" icon={Clock}><select value={form.freeTime || ''} onChange={e => update('freeTime', e.target.value)} className="neu-input"><option value="">Select free time</option><option value="Less than 1 hour">Less than 1 hour</option><option value="1-2 hours">1-2 hours</option><option value="2-4 hours">2-4 hours</option><option value="4+ hours">4+ hours</option></select></Field>
              <Field label="Sleep Schedule" icon={Moon}><div className="grid grid-cols-2 gap-2">{SLEEP_SCHEDULES.map(s => <ChipButton key={s} active={form.sleepSchedule === s} onClick={() => update('sleepSchedule', s)} label={s.split('(')[0].trim()} />)}</div></Field>
            </>)}
            {step === 3 && (<Field label="Select Your Goals" icon={Target} hint="Choose all that apply — the AI will build your evolution path"><div className="flex flex-wrap gap-2">{GOALS.map(g => <ChipButton key={g} active={form.goals?.includes(g) || false} onClick={() => toggleArray('goals', g)} label={g} small />)}</div></Field>)}
            {step === 4 && (<>
              <Field label="Diet Preference" icon={Activity}><div className="grid grid-cols-3 gap-2">{DIETS.map(d => <ChipButton key={d} active={form.dietPreference === d} onClick={() => update('dietPreference', d)} label={d} small />)}</div></Field>
              <SliderField label="Stress Level" icon={Heart} value={form.stressLevel ?? 50} onChange={v => update('stressLevel', v)} leftLabel="Calm" rightLabel="Stressed" color="#dc2626" />
              <SliderField label="Confidence Level" icon={Sparkles} value={form.confidenceLevel ?? 50} onChange={v => update('confidenceLevel', v)} leftLabel="Low" rightLabel="High" color="#fbbf24" />
              <Field label="Mood Patterns" icon={Brain}><select value={form.moodPatterns || ''} onChange={e => update('moodPatterns', e.target.value)} className="neu-input"><option value="">Select pattern</option><option value="Generally positive">Generally positive</option><option value="Fluctuates often">Fluctuates often</option><option value="Often low">Often low</option><option value="Anxious">Anxious</option><option value="Calm and stable">Calm and stable</option></select></Field>
            </>)}
            {step === 5 && (<>
              <Field label="Skill Interests" icon={Sparkles} hint="What do you want to master?"><div className="flex flex-wrap gap-2">{SKILL_INTERESTS.map(s => <ChipButton key={s} active={form.skillInterests?.includes(s) || false} onClick={() => toggleArray('skillInterests', s)} label={s} small />)}</div></Field>
              <Field label="Financial Goals" icon={DollarSign}><div className="flex flex-wrap gap-2">{FINANCIAL_GOALS.map(g => <ChipButton key={g} active={form.financialGoals?.includes(g) || false} onClick={() => toggleArray('financialGoals', g)} label={g} small />)}</div></Field>
            </>)}
          </div>

          <div className="flex items-center justify-between mt-8">
            <button onClick={prev} disabled={step === 0} className="neu-btn px-5 py-2.5 flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed">
              <ChevronLeft size={16} /> Back
            </button>
            <button onClick={next} disabled={!canProceed} className="neu-btn-primary px-6 py-2.5 flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed">
              {step === STEPS.length - 1 ? 'Initialize System' : 'Continue'}
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, icon: Icon, children, hint }: { label: string; icon: typeof User; children: React.ReactNode; hint?: string }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <Icon size={14} style={{ color: '#ef4444' }} />
        <label className="font-heading text-sm font-medium text-ink-300">{label}</label>
      </div>
      {hint && <p className="text-xs text-ink-500 mb-2">{hint}</p>}
      {children}
    </div>
  );
}

function ChipButton({ active, onClick, label, small }: { active: boolean; onClick: () => void; label: string; small?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`${small ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-sm'} rounded-lg font-heading font-medium transition-all duration-200 ${active ? 'text-white' : 'text-ink-400'}`}
      style={active ? {
        background: 'linear-gradient(135deg, #ef4444, #dc2626)',
        boxShadow: '3px 3px 7px rgba(239, 68, 68, 0.3), -3px -3px 7px rgba(50, 20, 25, 0.1)',
      } : { background: '#14141c', boxShadow: '2px 2px 5px rgba(0, 0, 0, 0.4), -2px -2px 5px rgba(50, 20, 25, 0.08)' }}
    >
      {label}
    </button>
  );
}

function SliderField({ label, icon: Icon, value, onChange, leftLabel, rightLabel, color }: { label: string; icon: typeof User; value: number; onChange: (v: number) => void; leftLabel: string; rightLabel: string; color: string }) {
  return (
    <Field label={label} icon={Icon}>
      <div className="flex items-center gap-3">
        <span className="text-xs text-ink-500 w-12">{leftLabel}</span>
        <input type="range" min={0} max={100} value={value} onChange={e => onChange(Number(e.target.value))} className="flex-1 h-2 rounded-full appearance-none cursor-pointer" style={{ background: `linear-gradient(90deg, ${color}40, ${color})` }} />
        <span className="text-xs text-ink-500 w-12 text-right">{rightLabel}</span>
        <span className="font-display text-sm font-bold w-8 text-right" style={{ color }}>{value}</span>
      </div>
    </Field>
  );
}
