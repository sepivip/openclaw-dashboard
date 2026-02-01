'use client';

import { useEffect, useState } from 'react';
import GlassPanel from './GlassPanel';

interface BellaState {
  mood: string;
  status: string;
  uptime: string;
  model: string;
  session: string;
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

export default function BellaCard() {
  const [data, setData] = useState<BellaState | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/bella', { cache: 'no-store' });
        const json = await res.json();
        setData(json);
      } catch {
        setData({ mood: 'idle', status: 'unknown', uptime: '—', model: 'claude-opus-4-5', session: 'unknown' });
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const mood = data?.mood || 'idle';
  const config = moodConfig[mood] || moodConfig.idle;

  if (!data) {
    return (
      <GlassPanel className="h-full" title="Bella">
        <div className="flex-1 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-white/[0.05]" />
        </div>
      </GlassPanel>
    );
  }

  return (
    <GlassPanel className="h-full flex flex-col" title="Bella">
      <div className="flex-1 flex flex-col gap-3">
        {/* Mood indicator — big and central */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: config.color + '20', border: `1px solid ${config.color}40` }}
            >
              <span className="text-xl">{config.emoji}</span>
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#00C805] border-2 border-[#0d0d0d]" />
          </div>
          <div>
            <div className="text-sm text-white/80 font-medium">Bella</div>
            <div className="text-xs" style={{ color: config.color }}>{config.label}</div>
          </div>
        </div>

        {/* Stats rows — matching other panels' style */}
        <div className="space-y-2 mt-1">
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-[#71717A]">Status</span>
            <span className="text-[11px] text-[#00C805] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00C805]" />
              {data.status}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-[#71717A]">Uptime</span>
            <span className="text-[11px] font-mono text-white/60">{data.uptime}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-[#71717A]">Model</span>
            <span className="text-[11px] font-mono text-white/60">{data.model.split('-').pop()}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-[#71717A]">Session</span>
            <span className="text-[11px] font-mono text-white/60">{data.session}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-[#71717A]">Heartbeat</span>
            <span className="text-[11px] font-mono text-white/60">15m</span>
          </div>
        </div>
      </div>
    </GlassPanel>
  );
}
