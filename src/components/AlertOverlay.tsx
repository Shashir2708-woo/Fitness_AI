import { useApp } from '../lib/store';
import { CheckCircle2, TrendingUp, Crown, AlertTriangle, Sparkles, Zap, Star } from 'lucide-react';
import { useEffect } from 'react';

export function AlertOverlay() {
  const { alerts, dismissAlert } = useApp();

  useEffect(() => {
    if (alerts.length > 0) {
      playAlertSound(alerts[alerts.length - 1].type);
    }
  }, [alerts]); // eslint-disable-line react-hooks/exhaustive-deps

  function playAlertSound(type: string) {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const freqs: Record<string, number> = {
        success: 880, levelup: 660, rankup: 440, warning: 300,
        info: 520, quest: 740, evolution: 550,
      };

      osc.frequency.value = freqs[type] || 600;
      osc.type = 'sine';
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.4);
    } catch {
      // Audio not available
    }
  }

  const iconMap: Record<string, typeof CheckCircle2> = {
    success: CheckCircle2, levelup: TrendingUp, rankup: Crown,
    warning: AlertTriangle, info: Sparkles, quest: Zap, evolution: Star,
  };

  const colorMap: Record<string, string> = {
    success: '#34d399', levelup: '#ef4444', rankup: '#fbbf24',
    warning: '#f87171', info: '#fb923c', quest: '#f97316', evolution: '#f87171',
  };

  return (
    <div className="fixed top-20 right-4 z-[100] flex flex-col gap-3 pointer-events-none">
      {alerts.slice(-3).map(alert => {
        const Icon = iconMap[alert.type] || Sparkles;
        const color = colorMap[alert.type] || '#fb923c';
        return (
          <div
            key={alert.id}
            className="pointer-events-auto neu-surface rounded-xl p-4 min-w-[280px] max-w-[360px] animate-slide-in"
            onClick={() => dismissAlert(alert.id)}
          >
            <div className="flex items-start gap-3">
              <div className="shrink-0 mt-0.5 w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
                <Icon size={18} style={{ color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-sm uppercase tracking-wider" style={{ color }}>
                  {alert.title}
                </p>
                {alert.subtitle && (
                  <p className="text-xs text-ink-300 mt-1 leading-relaxed">{alert.subtitle}</p>
                )}
              </div>
            </div>
            <div className="mt-2 neu-bar h-1">
              <div className="neu-bar-fill" style={{ background: color, animation: 'barFill 5s linear forwards', width: '100%' }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
