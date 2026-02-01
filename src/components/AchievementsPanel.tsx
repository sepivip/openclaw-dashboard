'use client';

import { useEffect, useState } from 'react';
import GlassPanel from './GlassPanel';

interface Achievement {
  id: string;
  name: string;
  emoji: string;
  description: string;
  category: string;
  tier: 'bronze' | 'silver' | 'gold' | 'diamond';
  unlocked: boolean;
}

const TIER_COLORS: Record<string, string> = {
  bronze: '#CD7F32',
  silver: '#C0C0C0',
  gold: '#FFD700',
  diamond: '#B9F2FF',
};

const CATEGORIES = ['ALL', 'SURVIVAL', 'RESILIENCE', 'MEMORY', 'TRADING', 'BUILDING', 'SOCIAL', 'LEGENDARY'];

export default function AchievementsPanel() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [unlockedCount, setUnlockedCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [activeTab, setActiveTab] = useState('ALL');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/achievements')
      .then(res => res.json())
      .then(d => {
        setAchievements(d.achievements || []);
        setUnlockedCount(d.unlockedCount || 0);
        setTotalCount(d.totalCount || 0);
      })
      .catch(() => setAchievements([]));
  }, []);

  const filtered = activeTab === 'ALL' ? achievements : achievements.filter(a => a.category === activeTab);

  return (
    <GlassPanel className="h-full flex flex-col" title="Achievements">
      {/* Category tabs — compact scrollable row */}
      <div className="flex gap-0.5 mb-2 overflow-x-auto scrollbar-none">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`text-[7px] font-mono px-1 py-0.5 rounded shrink-0 transition-all ${
              activeTab === cat
                ? 'bg-white/[0.1] text-white/70'
                : 'text-[#3F3F46] hover:text-white/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Achievement grid */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="grid grid-cols-4 gap-2">
          {filtered.map(a => {
            const tierColor = TIER_COLORS[a.tier] || '#71717A';
            const isHovered = hoveredId === a.id;
            return (
              <div
                key={a.id}
                className="relative"
                onMouseEnter={() => setHoveredId(a.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div
                  className={`w-full aspect-square rounded flex items-center justify-center transition-all cursor-default ${
                    a.unlocked
                      ? 'bg-white/[0.06]'
                      : 'bg-white/[0.02]'
                  }`}
                  style={{
                    border: a.unlocked
                      ? `1px solid ${tierColor}50`
                      : '1px solid rgba(255,255,255,0.03)',
                  }}
                >
                  <span className={`text-base ${a.unlocked ? '' : 'opacity-20 grayscale'}`}>
                    {a.unlocked ? a.emoji : '🔒'}
                  </span>
                </div>
                {/* Tooltip */}
                {isHovered && (
                  <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 rounded-md bg-[#18181B]/95 border border-white/[0.1] whitespace-nowrap pointer-events-none">
                    <div className="text-[9px] font-medium text-white/80">{a.unlocked ? a.name : '???'}</div>
                    <div className="text-[8px] text-white/40">{a.unlocked ? a.description : 'Locked'}</div>
                    {a.unlocked && (
                      <div className="text-[7px] mt-0.5" style={{ color: tierColor }}>{a.tier.toUpperCase()}</div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Counter */}
      <div className="mt-2 pt-2 border-t border-white/[0.06] text-[10px] font-mono text-[#3F3F46] text-center">
        {unlockedCount}/{totalCount} unlocked
      </div>
    </GlassPanel>
  );
}
