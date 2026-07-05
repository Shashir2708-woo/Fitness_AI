import { ParticleField } from './ParticleField';
import { NeuralBackground } from './NeuralBackground';
import { Sparkles, ChevronRight, Zap, Brain, Dumbbell, Trophy, Swords, Activity, Star, ArrowRight } from 'lucide-react';

const FEATURES = [
  { icon: Brain, title: 'Fitness AI Intelligence', desc: 'Adaptive behavioral analysis that learns your patterns and generates personalized quests', color: '#ef4444' },
  { icon: Swords, title: 'RPG Quest System', desc: 'Daily missions with exact exercises, sets, reps, and intelligent scheduling', color: '#f97316' },
  { icon: Dumbbell, title: 'Bodybuilding Engine', desc: 'Progressive workout programs from beginner to advanced, home and gym', color: '#f87171' },
  { icon: Activity, title: 'Infinite Leveling', desc: '10 rank tiers from E to Eternal. XP progression that scales forever', color: '#34d399' },
  { icon: Trophy, title: 'Special Systems', desc: 'Awakening mode, boss battles, dungeons, shadow challenges, and more', color: '#fbbf24' },
  { icon: Zap, title: 'Real-Time Analytics', desc: 'Evolution reports, burnout prediction, and future rank forecasting', color: '#fb923c' },
];

const RANKS_PREVIEW = [
  { name: 'E', color: '#64748b' }, { name: 'D', color: '#34d399' }, { name: 'C', color: '#fb923c' },
  { name: 'B', color: '#ef4444' }, { name: 'A', color: '#f87171' }, { name: 'S', color: '#dc2626' },
  { name: 'M', color: '#fbbf24' }, { name: 'A', color: '#f97316' }, { name: 'M', color: '#f59e0b' },
  { name: 'E', color: '#b91c1c' },
];

export function LandingPage({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden" style={{ background: '#0a0a0f' }}>
      <NeuralBackground />
      <ParticleField density={60} className="opacity-20" />

      {/* Nav */}
      <nav className="relative z-20 flex items-center justify-between px-6 lg:px-12 py-5">
        <div className="flex items-center gap-2.5">
          <div className="relative w-10 h-10 flex items-center justify-center neu-icon rounded-xl">
            <Sparkles size={18} style={{ color: '#ef4444' }} />
          </div>
          <div>
            <h1 className="font-display font-bold text-base tracking-wider gradient-text">LEVELUP</h1>
            <p className="font-heading text-[9px] uppercase tracking-[0.2em] text-ink-500">Evolution System</p>
          </div>
        </div>
        <button onClick={onEnter} className="neu-btn-primary px-5 py-2.5 text-xs flex items-center gap-1.5">
          Enter System <ChevronRight size={14} />
        </button>
      </nav>

      {/* Hero */}
      <section className="relative z-10 px-6 lg:px-12 pt-12 lg:pt-20 pb-20 max-w-6xl mx-auto">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-surface-sm mb-8 animate-rise">
            <div className="w-2 h-2 rounded-full animate-pulse-soft" style={{ background: '#34d399' }} />
            <span className="font-heading text-xs uppercase tracking-wider text-ink-400">AI-Powered Self-Evolution Platform</span>
          </div>

          <h1 className="font-display text-5xl lg:text-7xl font-black tracking-tight mb-6 animate-rise" style={{ animationDelay: '0.1s' }}>
            <span className="gradient-text">LEVEL UP</span>
            <br />
            <span className="text-ink-100">YOUR ENTIRE LIFE</span>
          </h1>

          <p className="text-lg lg:text-xl text-ink-400 max-w-2xl mx-auto mb-10 animate-rise" style={{ animationDelay: '0.2s' }}>
            A real-life RPG evolution system. AI-guided progression for your body, mind, discipline, and future.
            Every action earns XP. Every day you grow stronger.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-rise" style={{ animationDelay: '0.3s' }}>
            <button onClick={onEnter} className="neu-btn-primary text-base px-8 py-4 flex items-center gap-2 group">
              Begin Your Evolution
              <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
            </button>
            <button onClick={onEnter} className="neu-btn text-base px-8 py-4">
              Explore System
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 lg:gap-3 mb-4 animate-rise" style={{ animationDelay: '0.4s' }}>
            {RANKS_PREVIEW.map((r, i) => (
              <div key={i} className="flex items-center">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg neu-icon flex items-center justify-center">
                  <span className="font-display text-sm lg:text-base font-bold" style={{ color: r.color }}>{r.name}</span>
                </div>
                {i < RANKS_PREVIEW.length - 1 && <div className="w-3 lg:w-4 h-px mx-0.5" style={{ background: 'rgba(239, 68, 68, 0.2)' }} />}
              </div>
            ))}
          </div>
          <p className="font-heading text-xs uppercase tracking-[0.2em] text-ink-500 animate-rise" style={{ animationDelay: '0.5s' }}>
            10 Rank Tiers · Infinite Levels · Eternal Evolution
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 px-6 lg:px-12 py-16 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-ink-100 mb-3">System Capabilities</h2>
          <p className="text-ink-400 max-w-xl mx-auto">A complete life operating system powered by adaptive AI intelligence</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="neu-card rounded-2xl p-6 animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-12 h-12 rounded-xl neu-icon flex items-center justify-center mb-4">
                  <Icon size={22} style={{ color: f.color }} />
                </div>
                <h3 className="font-display text-lg font-bold text-ink-100 mb-2">{f.title}</h3>
                <p className="text-sm text-ink-400 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 px-6 lg:px-12 py-16 max-w-5xl mx-auto">
        <div className="neu-surface rounded-3xl p-8 lg:p-12 text-center">
          <h2 className="font-display text-2xl lg:text-3xl font-bold gradient-text mb-8">Built for Infinite Growth</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '10', label: 'Core Stats', color: '#ef4444' },
              { value: '10', label: 'Rank Tiers', color: '#f97316' },
              { value: '∞', label: 'Levels', color: '#34d399' },
              { value: '5', label: 'Quest Rarities', color: '#fbbf24' },
            ].map((s, i) => (
              <div key={i}>
                <p className="font-display text-4xl lg:text-5xl font-black mb-1" style={{ color: s.color }}>{s.value}</p>
                <p className="font-heading text-xs uppercase tracking-wider text-ink-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 px-6 lg:px-12 py-20 max-w-4xl mx-auto text-center">
        <div className="neu-surface rounded-3xl p-8 lg:p-12">
          <div className="w-12 h-12 rounded-xl neu-icon flex items-center justify-center mx-auto mb-4">
            <Star size={24} style={{ color: '#fbbf24' }} />
          </div>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-ink-100 mb-4">Your Evolution Starts Now</h2>
          <p className="text-ink-400 mb-8 max-w-xl mx-auto">
            The system is online. The AI is ready. Your future self is waiting.
            Enter the LevelUp System and begin your transformation.
          </p>
          <button onClick={onEnter} className="neu-btn-primary text-base px-10 py-4 inline-flex items-center gap-2 group">
            Initialize System
            <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 lg:px-12 py-8" style={{ borderTop: '1px solid rgba(239, 68, 68, 0.1)' }}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles size={14} style={{ color: '#ef4444' }} />
            <span className="font-heading text-xs uppercase tracking-wider text-ink-500">LevelUp System v2.0 — Evolution Build</span>
          </div>
          <p className="text-xs text-ink-500">Built for those who refuse to stay the same.</p>
        </div>
      </footer>
    </div>
  );
}
