'use client';

import { useEffect, useState } from 'react';
import GlassPanel from './GlassPanel';

interface Achievement {
  id: string;
  name: string;
  emoji: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export default function AchievementsPanel() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  useEffect(() => {
    fetch('/api/achievements')
      .then(res => res.json())
      .then(d => setAchievements(d.achievements || []))
      .catch(() => setAchievements([]));
  }, []);

  const unlocked = achievements.filter(a => a.unlocked).length;
  const total = achievements.length;

  return (
    <GlassPanel className="h-full flex flex-col" title="Achievements">
      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="grid grid-cols-3 gap-2">
          {achievements.map(a => (
            <div
              key={a.id}
              className={`flex flex-col items-center text-center p-2 rounded-lg ${
                a.unlocked
                  ? 'bg-white/[0.04]'
                  : 'bg-white/[0.01] opacity-40'
              }`}
              title={a.unlocked ? a.description : 'Locked'}
            >
              <span className={`text-lg ${a.unlocked ? '' : 'grayscale'}`}>
                {a.unlocked ? a.emoji : '🔒'}
              </span>
              <span className={`text-[9px] mt-0.5 leading-tight ${
                a.unlocked ? 'text-white/70' : 'text-white/20'
              }`}>
                {a.unlocked ? a.name : '???'}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 pt-2 border-t border-white/[0.06] text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-[#3F3F46] text-center">
        {unlocked}/{total} unlocked
      </div>
    </GlassPanel>
  );
}
