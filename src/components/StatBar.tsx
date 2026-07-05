import { STAT_DEFS, type StatId } from '../lib/types';
import * as Icons from 'lucide-react';

export function StatBar({ statId, value, max = 100, showLabel = true }: { statId: StatId; value: number; max?: number; showLabel?: boolean }) {
  const def = STAT_DEFS.find(d => d.id === statId)!;
  const Icon = (Icons as any)[def.icon] as Icons.LucideIcon;
  const pct = Math.min(100, (value / max) * 100);
  const tier = Math.floor(value / 25);

  return (
    <div className="group">
      {showLabel && (
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-2">
            {Icon && <Icon size={14} style={{ color: def.color }} />}
            <span className="font-heading text-sm font-medium text-ink-300">{def.name}</span>
            {tier > 0 && (
              <span className="neu-chip text-[9px]" style={{ color: def.color }}>
                T{tier}
              </span>
            )}
          </div>
          <span className="font-display text-sm font-bold" style={{ color: def.color }}>{Math.floor(value)}</span>
        </div>
      )}
      <div className="neu-bar" style={{ height: 8 }}>
        <div
          className="neu-bar-fill"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${def.color}aa, ${def.color})`,
          }}
        />
      </div>
    </div>
  );
}
