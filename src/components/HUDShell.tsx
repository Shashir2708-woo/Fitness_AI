import { useState, type ReactNode } from 'react';
import { useApp } from '../lib/store';
import { AlertOverlay } from './AlertOverlay';
import { XPBar } from './XPBar';
import {
  LayoutDashboard, Swords, Dumbbell, Apple, Bot, BarChart3,
  Menu, X, Settings, Flame, Zap, Sparkles
} from 'lucide-react';

export type PageId = 'dashboard' | 'quests' | 'fitness' | 'nutrition' | 'ai' | 'analytics';

interface NavItem {
  id: PageId;
  label: string;
  icon: typeof LayoutDashboard;
  color: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Status', icon: LayoutDashboard, color: '#ef4444' },
  { id: 'quests', label: 'Quests', icon: Swords, color: '#f97316' },
  { id: 'fitness', label: 'Body', icon: Dumbbell, color: '#f87171' },
  { id: 'nutrition', label: 'Fuel', icon: Apple, color: '#34d399' },
  { id: 'ai', label: 'Fitness AI', icon: Bot, color: '#fb923c' },
  { id: 'analytics', label: 'Reports', icon: BarChart3, color: '#fbbf24' },
];

export function HUDShell({ page, onPageChange, children }: { page: PageId; onPageChange: (p: PageId) => void; children: ReactNode }) {
  const { state, level, rank } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="relative min-h-screen" style={{ background: '#0a0a0f' }}>
      <AlertOverlay />

      {/* Top Bar */}
      <header className="fixed top-0 left-0 right-0 z-50" style={{ background: 'rgba(10, 10, 15, 0.85)', backdropFilter: 'blur(12px)', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)', borderBottom: '1px solid rgba(239, 68, 68, 0.08)' }}>
        <div className="flex items-center justify-between px-4 lg:px-6 h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 rounded-xl neu-btn"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <div className="flex items-center gap-2.5">
              <div className="relative w-10 h-10 flex items-center justify-center neu-icon">
                <Sparkles size={18} style={{ color: '#ef4444' }} />
              </div>
              <div>
                <h1 className="font-display font-bold text-sm tracking-wider gradient-text">LEVELUP</h1>
                <p className="font-heading text-[9px] uppercase tracking-[0.2em] text-ink-500">Evolution System</p>
              </div>
            </div>
          </div>

          {/* Center: XP Bar */}
          <div className="hidden md:block flex-1 max-w-md mx-8">
            <XPBar />
          </div>

          {/* Right: Stats */}
          <div className="flex items-center gap-2 lg:gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 neu-surface-sm rounded-xl">
              <Flame size={14} style={{ color: '#f97316' }} />
              <span className="font-display text-sm font-bold" style={{ color: '#f97316' }}>{state.streak}</span>
              <span className="font-heading text-[10px] uppercase text-ink-500">streak</span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 neu-surface-sm rounded-xl">
              <Zap size={14} style={{ color: '#ef4444' }} />
              <span className="font-display text-sm font-bold" style={{ color: '#ef4444' }}>{state.combo}x</span>
              <span className="font-heading text-[10px] uppercase text-ink-500">combo</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 neu-surface-sm rounded-xl">
              <div className="w-2 h-2 rounded-full animate-pulse-soft" style={{ background: rank.color }} />
              <span className="font-display text-xs font-bold uppercase tracking-wider" style={{ color: rank.color }}>{rank.name}</span>
              <span className="font-heading text-xs text-ink-400">Lv {level}</span>
            </div>
          </div>
        </div>
        {/* Mobile XP bar */}
        <div className="md:hidden px-4 pb-3">
          <XPBar compact />
        </div>
      </header>

      {/* Sidebar */}
      <aside className={`fixed top-16 bottom-0 left-0 z-40 w-60 p-4 transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`} style={{ background: 'rgba(10, 10, 15, 0.9)', backdropFilter: 'blur(12px)', boxShadow: '4px 0 12px rgba(0, 0, 0, 0.3)', borderRight: '1px solid rgba(239, 68, 68, 0.06)' }}>
        <nav className="space-y-2">
          {NAV_ITEMS.map(item => {
            const active = page === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => { onPageChange(item.id); setMobileOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-heading text-sm font-medium uppercase tracking-wider transition-all duration-300 ${
                  active ? 'text-white' : 'text-ink-400'
                }`}
                style={active ? {
                  background: `linear-gradient(135deg, ${item.color}, ${item.color}cc)`,
                  boxShadow: `4px 4px 10px rgba(0, 0, 0, 0.4), -4px -4px 10px rgba(50, 20, 25, 0.1)`,
                } : {
                  background: '#14141c',
                  boxShadow: '3px 3px 7px rgba(0, 0, 0, 0.4), -3px -3px 7px rgba(50, 20, 25, 0.08)',
                }}
              >
                <Icon size={18} style={{ color: active ? '#fff' : item.color }} className="shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom: System Status */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="neu-inset rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-2 h-2 rounded-full animate-pulse-soft" style={{ background: '#34d399' }} />
              <span className="font-heading text-[10px] uppercase tracking-wider text-ink-500">System Status</span>
            </div>
            <p className="font-display text-xs" style={{ color: '#34d399' }}>ONLINE</p>
            <p className="font-heading text-[10px] text-ink-500 mt-0.5">Fitness AI: Active</p>
            <div className="mt-2 flex items-center gap-1.5">
              <Settings size={10} className="text-ink-600" />
              <span className="font-heading text-[10px] text-ink-600">v2.0.1 — Evolution Build</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Main Content */}
      <main className="lg:ml-60 pt-16 min-h-screen relative z-10">
        <div className="p-4 lg:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
