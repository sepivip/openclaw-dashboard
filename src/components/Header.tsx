'use client';

import { useEffect, useState } from 'react';

export default function Header() {
  const [agentName, setAgentName] = useState('Agent');
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

  useEffect(() => {
    fetch('/api/bella')
      .then(r => r.json())
      .then(d => setAgentName(d.name || 'Agent'))
      .catch(() => {});
  }, []);

  return (
    <header className="flex items-center justify-between px-5 py-2.5 border-b border-white/[0.06]">
      <div className="flex items-center gap-2.5">
        <span className="text-base font-semibold text-white tracking-tight">{agentName}</span>
        <span className="w-2 h-2 rounded-full bg-[#00C805]" />
        <span className="text-[10px] font-mono text-white/20 px-1.5 py-0.5 rounded border border-white/[0.06]">v1.0.0</span>
      </div>
      
      <div className="flex items-center gap-2 text-xs text-[#71717A]">
        <span className="text-white/50">claude-opus-4-5</span>
        <span className="text-white/20">&middot;</span>
        <span>{dateStr} {timeStr}</span>
        <span className="text-white/20">&middot;</span>
        <span>heartbeat 15m</span>
      </div>
    </header>
  );
}
