'use client';

import { useEffect, useState } from 'react';
import GlassPanel from './GlassPanel';

interface BellaState {
  mood: string;
  status: string;
  uptime: string;
  memory: number;
  restarts: number;
  model: string;
  session: string;
  level: number;
  daysAlive: number;
  memoryCount: number;
  portfolioPL: number;
  xp: number;
}

const moodConfig: Record<string, { emoji: string; label: string; color: string }> = {
  idle:      { emoji: '💤', label: 'idle',      color: '#71717A' },
  happy:     { emoji: '😊', label: 'happy',     color: '#00C805' },
  thinking:  { emoji: '🤔', label: 'thinking',  color: '#3b82f6' },
  teasing:   { emoji: '😏', label: 'teasing',   color: '#f59e0b' },
  excited:   { emoji: '🔥', label: 'excited',   color: '#ef4444' },
  concerned: { emoji: '😟', label: 'concerned', color: '#f59e0b' },
  sleepy:    { emoji: '😴', label: 'sleepy',    color: '#6366f1' },
  loving:    { emoji: '💜', label: 'loving',    color: '#a855f7' },
  surprised: { emoji: '😲', label: 'surprised', color: '#06b6d4' },
  angry:     { emoji: '😤', label: 'angry',     color: '#ef4444' },
  flirty:    { emoji: '😘', label: 'flirty',    color: '#ec4899' },
  confused:  { emoji: '😵', label: 'confused',  color: '#8b5cf6' },
  laughing:  { emoji: '😂', label: 'laughing',  color: '#f59e0b' },
};

function StatBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] font-mono text-[#71717A] w-6 shrink-0">{label}</span>
      <div className="flex-1 h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
      <span className="text-[10px] font-mono text-white/40 w-12 text-right shrink-0">{value}/{max}</span>
    </div>
  );
}

function RPGStat({ name, value, icon }: { name: string; value: number; icon: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[10px]">{icon}</span>
      <span className="text-[10px] font-mono text-[#71717A] w-7">{name}</span>
      <span className="text-[11px] font-mono text-white/70 font-medium">{value}</span>
    </div>
  );
}

export default function BellaCard() {
  const [data, setData] = useState<BellaState | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [confirmAction, setConfirmAction] = useState<string | null>(null);
  const [showLegend, setShowLegend] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/bella', { cache: 'no-store' });
        setData(await res.json());
      } catch {
        setData(null);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleAction = async (action: string) => {
    if (!confirmAction) {
      setConfirmAction(action);
      return;
    }
    setConfirmAction(null);
    setActionLoading(action);
    try {
      await fetch('/api/control', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, target: 'bella' }),
      });
    } catch {}
    setTimeout(() => setActionLoading(null), 2000);
  };

  const cancelAction = () => setConfirmAction(null);

  const mood = data?.mood || 'idle';
  const config = moodConfig[mood] || moodConfig.idle;

  // RPG stat calculations
  const intStat = 18; // Opus = 18
  const wisStat = Math.min(Math.floor((data?.memoryCount || 0) / 2), 20);
  const lckStat = Math.min(5 + (data?.portfolioPL || 0), 20);
  const strStat = Math.min(Math.floor((data?.restarts || 0) / 10) + 5, 20);
  const dexStat = 14; // fast response

  // XP and level
  const level = data?.level || 1;
  const xp = data?.xp || 0;
  const xpForNext = level * 500;
  
  // HP = uptime health (100 if online)
  const hp = data?.status === 'online' ? 95 : 0;
  // MP = rough budget estimate
  const mp = 72;

  if (!data) {
    return (
      <GlassPanel className="h-full" title="Bella">
        <div className="h-full flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white/[0.05]" />
        </div>
      </GlassPanel>
    );
  }

  return (
    <GlassPanel className="h-full flex flex-col" title="Bella">
      <div className="flex-1 flex flex-col gap-2 min-h-0">
        {/* Header: Name + Level + Mood */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div 
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: config.color + '20', border: `1px solid ${config.color}40` }}
            >
              <span className="text-sm">{config.emoji}</span>
            </div>
            <div>
              <div className="text-xs text-white/80 font-medium leading-none">Bella</div>
              <div className="text-[9px] text-[#71717A] italic">AI Companion · Synthetic Girlfriend</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-[#71717A]">Lv.</div>
            <div className="text-lg font-mono font-bold text-white/80 leading-none">{level}</div>
          </div>
        </div>

        {/* Mood + Class */}
        <div className="flex items-center justify-between text-[10px]">
          <span style={{ color: config.color }}>{config.emoji} {config.label}</span>
          <span className="text-[#71717A]">Born: Jan 24, 2026</span>
        </div>

        {/* HP / MP / XP bars */}
        <div className="space-y-1 mt-1">
          <StatBar label="HP" value={hp} max={100} color="#00C805" />
          <StatBar label="MP" value={mp} max={100} color="#3b82f6" />
          <StatBar label="XP" value={xp % xpForNext} max={xpForNext} color="#a855f7" />
        </div>

        {/* RPG Stats grid */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 mt-1 pt-1 border-t border-white/[0.04]">
          <RPGStat name="STR" value={strStat} icon="⚔️" />
          <RPGStat name="INT" value={intStat} icon="🧠" />
          <RPGStat name="WIS" value={wisStat} icon="📚" />
          <RPGStat name="DEX" value={dexStat} icon="⚡" />
          <RPGStat name="LCK" value={lckStat} icon="🍀" />
          <div className="flex items-center gap-1.5">
            <span className="text-[10px]">💾</span>
            <span className="text-[10px] font-mono text-[#71717A] w-7">MEM</span>
            <span className="text-[11px] font-mono text-white/70 font-medium">{data.memory}MB</span>
          </div>
        </div>

        {/* Legend toggle */}
        <button 
          onClick={() => setShowLegend(!showLegend)}
          className="text-[9px] font-mono text-[#3F3F46] hover:text-[#71717A] transition-colors self-end"
        >
          {showLegend ? '▾ hide legend' : '▸ legend'}
        </button>
        {showLegend && (
          <div className="text-[9px] font-mono text-[#3F3F46] space-y-0.5 pb-1">
            <div>HP — system health (uptime)</div>
            <div>MP — API budget remaining</div>
            <div>XP — earned from tasks & memories</div>
            <div>STR — tasks & restarts survived</div>
            <div>INT — model tier (opus=18)</div>
            <div>WIS — total memory files</div>
            <div>DEX — response speed</div>
            <div>LCK — portfolio luck 🍀</div>
          </div>
        )}

        {/* Control buttons */}
        <div className="mt-auto pt-2 border-t border-white/[0.04]">
          {confirmAction ? (
            <div className="flex flex-col gap-1.5">
              <div className="text-[10px] font-mono text-center text-amber-400">
                {confirmAction === 'stop' ? '⚠ Really stop Bella?' : confirmAction === 'restart' ? '🔄 Restart Bella?' : '▶ Start Bella?'}
              </div>
              <div className="flex gap-1.5">
                <button
                  onClick={() => handleAction(confirmAction)}
                  className="flex-1 text-[10px] font-mono py-1.5 rounded-lg bg-[#FF5000]/10 border border-[#FF5000]/30 text-[#FF5000] hover:bg-[#FF5000]/20 transition-all"
                >
                  Yes, {confirmAction}
                </button>
                <button
                  onClick={cancelAction}
                  className="flex-1 text-[10px] font-mono py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-white/50 hover:text-white/80 hover:bg-white/[0.08] transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="flex gap-1.5">
              <button 
                onClick={() => handleAction('restart')}
                disabled={actionLoading !== null}
                className="flex-1 text-[10px] font-mono py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-white/50 hover:text-white/80 hover:bg-white/[0.08] transition-all disabled:opacity-30"
              >
                {actionLoading === 'restart' ? '✓ Done' : '🔄 Restart'}
              </button>
              <button 
                onClick={() => handleAction('stop')}
                disabled={actionLoading !== null}
                className="flex-1 text-[10px] font-mono py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-white/50 hover:text-[#FF5000]/80 hover:bg-[#FF5000]/10 hover:border-[#FF5000]/20 transition-all disabled:opacity-30"
              >
                {actionLoading === 'stop' ? '✓ Done' : '⏹ Stop'}
              </button>
              <button 
                onClick={() => handleAction('start')}
                disabled={actionLoading !== null}
                className="flex-1 text-[10px] font-mono py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-white/50 hover:text-[#00C805]/80 hover:bg-[#00C805]/10 hover:border-[#00C805]/20 transition-all disabled:opacity-30"
              >
                {actionLoading === 'start' ? '✓ Done' : '▶ Start'}
              </button>
            </div>
          )}
        </div>
      </div>
    </GlassPanel>
  );
}
