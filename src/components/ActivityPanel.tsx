'use client';

import { useEffect, useState } from 'react';
import GlassPanel from './GlassPanel';

interface Activity {
  type: string;
  text: string;
  detail: string;
  time: string;
}

const dotColor: Record<string, string> = {
  MAIN: 'bg-purple-400',
  CRON: 'bg-amber-400',
  SPAWN: 'bg-[#00C805]',
};

const textColor: Record<string, string> = {
  MAIN: 'text-purple-400',
  CRON: 'text-amber-400',
  SPAWN: 'text-[#00C805]',
};

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function ActivityPanel() {
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    fetch('/api/activity')
      .then(r => r.json())
      .then(d => setActivities(d.activities || []))
      .catch(() => {});
  }, []);

  return (
    <GlassPanel className="h-full overflow-hidden flex flex-col" title="Activity">
      <div className="space-y-0.5 overflow-y-auto flex-1 min-h-0">
        {activities.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-3 py-1.5 px-1"
          >
            <span className={`w-2 h-2 rounded-full ${dotColor[item.type] || 'bg-white/30'} shrink-0 mt-1.5`} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-medium uppercase tracking-wide ${textColor[item.type] || 'text-white/40'}`}>
                  {item.type}
                </span>
                <span className="text-xs text-white/60 truncate">{item.text}</span>
              </div>
              <div className="text-[10px] text-[#3F3F46] truncate">{item.detail}</div>
            </div>
            <span className="text-[10px] text-[#3F3F46] shrink-0 mt-0.5">{item.time}</span>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
