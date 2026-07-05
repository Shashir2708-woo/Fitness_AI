import { useState, useRef, useEffect } from 'react';
import { useApp } from '../lib/store';
import { generateAIMessage, generateContextualReply, getAIInsight, type AIMessage } from '../lib/aiEngine';
import { Bot, Send, Sparkles, Brain, TrendingUp, HeartPulse, Target, Zap, Volume2 } from 'lucide-react';

const QUICK_ACTIONS = [
  { label: 'Motivate me', type: 'motivation' as const, icon: Zap, color: '#d97706' },
  { label: 'Analyze my progress', type: 'analysis' as const, icon: TrendingUp, color: '#fb923c' },
  { label: 'Suggest a strategy', type: 'strategy' as const, icon: Target, color: '#f97316' },
  { label: 'Recovery advice', type: 'recovery' as const, icon: HeartPulse, color: '#34d399' },
];

export function AICompanionPage() {
  const { state, aiMessages, addAIMessage } = useApp();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const insight = getAIInsight(state);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [aiMessages, isTyping]);

  function sendMessage(type?: AIMessage['type']) {
    if (!input.trim() && !type) return;
    const userText = input.trim();
    setIsTyping(true);

    if (userText) {
      addAIMessage({ id: `user-${Date.now()}`, role: 'user', text: userText, timestamp: Date.now() });
      setInput('');
    }

    setTimeout(() => {
      const aiMsg = type && !userText
        ? generateAIMessage(state, type)
        : generateContextualReply(state, userText);
      addAIMessage(aiMsg);
      setIsTyping(false);
    }, 800 + Math.random() * 600);
  }

  function handleQuickAction(type: AIMessage['type']) {
    setIsTyping(true);
    setTimeout(() => {
      addAIMessage(generateAIMessage(state, type));
      setIsTyping(false);
    }, 800 + Math.random() * 600);
  }

  return (
    <div className="space-y-6">
      <div className="animate-rise">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
            <Bot size={18} style={{ color: '#fb923c' }} />
          </div>
          <h1 className="font-display text-2xl font-bold uppercase tracking-wider text-ink-100">Fitness AI</h1>
        </div>
        <p className="text-sm text-ink-400">Your futuristic companion, strategist, and system administrator</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat */}
        <div className="lg:col-span-2 neu-card rounded-2xl overflow-hidden animate-slide-up flex flex-col" style={{ height: '600px' }}>
          <div className="p-4 flex items-center gap-3" style={{ borderBottom: '1px solid rgba(239, 68, 68, 0.1)' }}>
            <div className="relative">
              <div className="w-11 h-11 rounded-xl neu-icon flex items-center justify-center">
                <Bot size={20} style={{ color: '#fb923c' }} />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full" style={{ background: '#34d399', border: '2px solid #14141c' }} />
            </div>
            <div className="flex-1">
              <h2 className="font-display text-base font-bold text-ink-100">Fitness AI</h2>
              <p className="text-[10px] flex items-center gap-1" style={{ color: '#34d399' }}>
                <span className="w-1.5 h-1.5 rounded-full animate-pulse-soft" style={{ background: '#34d399' }} /> Online · Analyzing patterns
              </p>
            </div>
            <button className="p-2 rounded-lg neu-btn" title="Voice mode">
              <Volume2 size={16} className="text-ink-400" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
            {aiMessages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-2xl neu-icon flex items-center justify-center mb-4">
                  <Bot size={28} style={{ color: '#fb923c' }} />
                </div>
                <p className="font-heading text-sm text-ink-300">Fitness AI is ready</p>
                <p className="text-xs text-ink-500 mt-1">Say hi, or ask for motivation, analysis, or strategy</p>
              </div>
            )}
            {aiMessages.map(msg => (
              <MessageBubble key={msg.id} message={msg} userName={state.profile?.name} />
            ))}
            {isTyping && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg neu-icon flex items-center justify-center shrink-0">
                  <Bot size={14} style={{ color: '#fb923c' }} />
                </div>
                <div className="neu-surface-sm rounded-xl px-4 py-3">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full animate-pulse-soft" style={{ background: '#fb923c', animationDelay: '0ms' }} />
                    <div className="w-2 h-2 rounded-full animate-pulse-soft" style={{ background: '#fb923c', animationDelay: '150ms' }} />
                    <div className="w-2 h-2 rounded-full animate-pulse-soft" style={{ background: '#fb923c', animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="px-4 py-2 flex flex-wrap gap-2" style={{ borderTop: '1px solid rgba(239, 68, 68, 0.1)' }}>
            {QUICK_ACTIONS.map(action => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  onClick={() => handleQuickAction(action.type)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg neu-btn text-xs"
                >
                  <Icon size={12} style={{ color: action.color }} />
                  {action.label}
                </button>
              );
            })}
          </div>

          <div className="p-4 flex items-center gap-2" style={{ borderTop: '1px solid rgba(239, 68, 68, 0.1)' }}>
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Ask the system... (try 'hi')"
              className="neu-input flex-1"
            />
            <button
              onClick={() => sendMessage()}
              className="neu-btn-primary w-11 h-11 rounded-xl flex items-center justify-center"
            >
              <Send size={16} />
            </button>
          </div>
        </div>

        {/* Right Panel */}
        <div className="space-y-4">
          <div className="neu-card rounded-2xl p-5 animate-slide-up">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg neu-icon flex items-center justify-center">
                <Brain size={16} style={{ color: '#fb923c' }} />
              </div>
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-ink-100">AI Insight</h2>
            </div>
            <div className="p-3 rounded-xl neu-inset">
              <p className="font-display text-xs font-bold uppercase tracking-wider mb-1" style={{ color: insight.severity === 'warning' ? '#dc2626' : insight.severity === 'success' ? '#34d399' : '#ef4444' }}>
                {insight.title}
              </p>
              <p className="text-xs text-ink-400 leading-relaxed">{insight.text}</p>
            </div>
          </div>

          <div className="neu-card rounded-2xl p-5 animate-slide-up">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg neu-icon flex items-center justify-center">
                <Sparkles size={16} style={{ color: '#f97316' }} />
              </div>
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-ink-100">System Metrics</h2>
            </div>
            <div className="space-y-3">
              <MetricBar label="Mood" value={state.mood} color="#f43f5e" />
              <MetricBar label="Energy" value={state.energy} color="#d97706" />
              <MetricBar label="Burnout Risk" value={state.burnoutRisk} color="#dc2626" />
              <MetricBar label="Daily Luck" value={state.dailyLuck * 20} color="#34d399" />
            </div>
          </div>

          <div className="neu-card rounded-2xl p-5 animate-slide-up">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg neu-icon flex items-center justify-center">
                <Zap size={16} style={{ color: '#d97706' }} />
              </div>
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-ink-100">AI Capabilities</h2>
            </div>
            <div className="space-y-2">
              {['Behavior pattern analysis', 'Personalized quest generation', 'Intelligent scheduling', 'Burnout risk detection', 'Energy level prediction', 'Dynamic difficulty adaptation', 'Motivational dialogue', 'Long-term evolution planning'].map(cap => (
                <div key={cap} className="flex items-center gap-2 text-xs text-ink-300">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#fb923c' }} />
                  {cap}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message, userName }: { message: AIMessage; userName?: string }) {
  const isAI = message.role === 'ai';
  return (
    <div className={`flex items-start gap-3 ${isAI ? '' : 'flex-row-reverse'} animate-slide-up`}>
      <div className="w-8 h-8 rounded-lg neu-icon flex items-center justify-center shrink-0">
        {isAI ? <Bot size={14} style={{ color: '#fb923c' }} /> : <span className="font-display text-xs font-bold" style={{ color: '#f97316' }}>{userName?.charAt(0).toUpperCase() || 'U'}</span>}
      </div>
      <div className={`max-w-[75%] ${isAI ? '' : 'text-right'}`}>
        <div className="neu-surface-sm rounded-xl px-4 py-3">
          <p className="text-sm text-ink-300 leading-relaxed">{message.text}</p>
        </div>
        <p className="text-[10px] text-ink-400 mt-1 px-1">
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  );
}

function MetricBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="font-heading text-xs text-ink-400">{label}</span>
        <span className="font-display text-xs font-bold" style={{ color }}>{value}%</span>
      </div>
      <div className="neu-bar" style={{ height: 6 }}>
        <div className="neu-bar-fill" style={{ width: `${value}%`, background: color }} />
      </div>
    </div>
  );
}
