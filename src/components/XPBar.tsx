import { useApp } from '../lib/store';

export function XPBar({ compact = false }: { compact?: boolean }) {
  const { xpIntoLevel, xpForNext, level, rank } = useApp();
  const pct = Math.min(100, (xpIntoLevel / xpForNext) * 100);

  return (
    <div className="w-full">
      {!compact && (
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-display text-xs uppercase tracking-wider text-ink-300">Level {level}</span>
          <span className="font-heading text-xs text-ink-500">{xpIntoLevel.toLocaleString()} / {xpForNext.toLocaleString()} XP</span>
        </div>
      )}
      <div className="neu-bar h-3">
        <div
          className="neu-bar-fill"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${rank.color}, ${rank.color}cc)`,
            boxShadow: `0 0 8px ${rank.color}40`,
          }}
        />
      </div>
      {compact && (
        <div className="flex items-center justify-between mt-1">
          <span className="font-display text-[10px] uppercase tracking-wider text-ink-500">Lv {level}</span>
          <span className="font-heading text-[10px] text-ink-500">{Math.round(pct)}%</span>
        </div>
      )}
    </div>
  );
}
