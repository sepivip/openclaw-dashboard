'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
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
  const [tooltip, setTooltip] = useState<{ a: Achievement; rect: DOMRect } | null>(null);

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

  const handleMouseEnter = useCallback((a: Achievement, e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setTooltip({ a, rect });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTooltip(null);
  }, []);

  return (
    <GlassPanel className="h-full flex flex-col" title="Achievements">
      {/* Category tabs */}
      <div className="flex gap-1 mb-2 overflow-x-auto scrollbar-none">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 transition-all ${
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
        <div className="grid grid-cols-6 gap-1.5">
          {filtered.map(a => {
            const tierColor = TIER_COLORS[a.tier] || '#71717A';
            return (
              <div
                key={a.id}
                onMouseEnter={(e) => handleMouseEnter(a, e)}
                onMouseLeave={handleMouseLeave}
              >
                <div
                  className={`w-full aspect-square rounded flex items-center justify-center transition-all cursor-default ${
                    a.unlocked
                      ? 'bg-white/[0.06] hover:bg-white/[0.10]'
                      : 'bg-white/[0.02]'
                  }`}
                  style={{
                    border: a.unlocked
                      ? `1px solid ${tierColor}50`
                      : '1px solid rgba(255,255,255,0.03)',
                  }}
                >
                  <span className={`text-sm ${a.unlocked ? '' : 'opacity-20 grayscale'}`}>
                    {a.unlocked ? a.emoji : '🔒'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Counter */}
      <div className="mt-2 pt-2 border-t border-white/[0.06] text-[10px] font-mono text-[#3F3F46] text-center">
        {unlockedCount}/{totalCount} unlocked
      </div>

      {/* Fixed-position tooltip — always next to the card */}
      {tooltip && (() => {
        const { a, rect } = tooltip;
        const tierColor = TIER_COLORS[a.tier] || '#71717A';
        // Position to the right of the card, or left if too close to edge
        const spaceRight = window.innerWidth - rect.right;
        const showRight = spaceRight > 160;

        return (
          <div
            className="fixed z-[9999] pointer-events-none"
            style={{
              left: showRight ? `${rect.right + 6}px` : `${rect.left - 6}px`,
              top: `${rect.top + rect.height / 2}px`,
              transform: showRight ? 'translateY(-50%)' : 'translate(-100%, -50%)',
            }}
          >
            <div
              className="px-3 py-2 rounded-lg whitespace-nowrap"
              style={{
                background: 'rgba(13,13,13,0.95)',
                backdropFilter: 'blur(12px)',
                border: `1px solid ${a.unlocked ? tierColor + '40' : 'rgba(255,255,255,0.08)'}`,
                boxShadow: `0 4px 20px rgba(0,0,0,0.5)${a.unlocked ? `, 0 0 12px ${tierColor}15` : ''}`,
              }}
            >
              <div className="text-[11px] font-medium text-white/85">
                {a.emoji} {a.unlocked ? a.name : '???'}
              </div>
              <div className="text-[10px] text-white/40 mt-0.5">{a.unlocked ? a.description : 'Locked'}</div>
              <div className="text-[9px] font-bold mt-0.5" style={{ color: a.unlocked ? tierColor : '#3F3F46' }}>
                {a.tier.toUpperCase()}
              </div>
            </div>
          </div>
        );
      })()}
    </GlassPanel>
  );
}
