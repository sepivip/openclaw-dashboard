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

const moodConfig: Record<string, { emoji: string; label: string; gradient: string }> = {
  idle:      { emoji: '💤', label: 'idle',      gradient: 'from-gray-500 to-gray-700' },
  happy:     { emoji: '😊', label: 'happy',     gradient: 'from-[#00C805] to-emerald-700' },
  thinking:  { emoji: '🤔', label: 'thinking',  gradient: 'from-blue-500 to-blue-700' },
  teasing:   { emoji: '😏', label: 'teasing',   gradient: 'from-amber-500 to-amber-700' },
  excited:   { emoji: '🔥', label: 'excited',   gradient: 'from-red-500 to-orange-600' },
  concerned: { emoji: '😟', label: 'concerned', gradient: 'from-amber-500 to-amber-800' },
  sleepy:    { emoji: '😴', label: 'sleepy',    gradient: 'from-indigo-500 to-indigo-800' },
  loving:    { emoji: '💜', label: 'loving',    gradient: 'from-purple-500 to-purple-800' },
  surprised: { emoji: '😲', label: 'surprised', gradient: 'from-cyan-500 to-cyan-700' },
  angry:     { emoji: '😤', label: 'angry',     gradient: 'from-red-500 to-red-800' },
  flirty:    { emoji: '😘', label: 'flirty',    gradient: 'from-pink-500 to-pink-700' },
  confused:  { emoji: '😵', label: 'confused',  gradient: 'from-violet-500 to-violet-800' },
  laughing:  { emoji: '😂', label: 'laughing',  gradient: 'from-yellow-500 to-amber-600' },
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

  return (
    <GlassPanel className="h-full flex flex-col items-center justify-center" title="Bella">
      {!data ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-white/[0.05]" />
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center gap-3">
          {/* Avatar circle */}
          <div className="relative">
            <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${config.gradient} flex items-center justify-center`}>
              <span className="text-3xl font-bold text-white">B</span>
            </div>
            {/* Online dot */}
            <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-[#00C805] border-2 border-[#0d0d0d]" />
          </div>
          
          {/* Mood label */}
          <div className="flex items-center gap-2">
            <span className="text-base">{config.emoji}</span>
            <span className="text-sm text-white/60 font-medium">{config.label}</span>
          </div>

          {/* Stats grid */}
          <div className="w-full grid grid-cols-2 gap-x-6 gap-y-2 mt-2">
            <div>
              <div className="text-[10px] text-[#3F3F46] uppercase tracking-wider">Status</div>
              <div className="text-xs text-[#00C805] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00C805]" />
                {data.status}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#3F3F46] uppercase tracking-wider">Uptime</div>
              <div className="text-xs font-[family-name:var(--font-jetbrains-mono)] text-[#71717A]">{data.uptime}</div>
            </div>
            <div>
              <div className="text-[10px] text-[#3F3F46] uppercase tracking-wider">Model</div>
              <div className="text-xs font-[family-name:var(--font-jetbrains-mono)] text-[#71717A]">{data.model.split('-').pop()}</div>
            </div>
            <div>
              <div className="text-[10px] text-[#3F3F46] uppercase tracking-wider">Session</div>
              <div className="text-xs font-[family-name:var(--font-jetbrains-mono)] text-[#71717A]">{data.session}</div>
            </div>
          </div>
        </div>
      )}
    </GlassPanel>
  );
}
