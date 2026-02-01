'use client';

import { useEffect, useState } from 'react';

const DEFAULT_BIRTH = new Date('2026-01-01T00:00:00Z').getTime();

function formatUptime(ms: number) {
  if (ms < 0) return '0d 0h 0m 0s';
  const s = Math.floor(ms / 1000) % 60;
  const m = Math.floor(ms / 60000) % 60;
  const h = Math.floor(ms / 3600000) % 24;
  const d = Math.floor(ms / 86400000);
  return `${d}d ${h}h ${m}m ${s}s`;
}

export default function UptimeClock() {
  const [birth, setBirth] = useState(DEFAULT_BIRTH);
  const [elapsed, setElapsed] = useState(Date.now() - DEFAULT_BIRTH);

  useEffect(() => {
    fetch('/api/agent').then(r => r.json()).then(data => {
      if (data.birth) setBirth(new Date(data.birth).getTime());
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(Date.now() - birth);
    }, 1000);
    return () => clearInterval(interval);
  }, [birth]);

  return (
    <div className="flex flex-col items-start">
      <span className="text-[9px] uppercase tracking-wider text-zinc-500">Time Alive</span>
      <span className="text-lg font-[family-name:var(--font-jetbrains-mono)] text-white/80 leading-tight">
        {formatUptime(elapsed)}
      </span>
    </div>
  );
}
