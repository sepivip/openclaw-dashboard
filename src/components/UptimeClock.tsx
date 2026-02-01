'use client';

import { useEffect, useState } from 'react';

const BELLA_BIRTH = new Date('2026-01-24T03:50:00+04:00').getTime();

function formatUptime(ms: number) {
  if (ms < 0) return '0d 0h 0m 0s';
  const s = Math.floor(ms / 1000) % 60;
  const m = Math.floor(ms / 60000) % 60;
  const h = Math.floor(ms / 3600000) % 24;
  const d = Math.floor(ms / 86400000);
  return `${d}d ${h}h ${m}m ${s}s`;
}

export default function UptimeClock() {
  const [elapsed, setElapsed] = useState(Date.now() - BELLA_BIRTH);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(Date.now() - BELLA_BIRTH);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-start">
      <span className="text-[9px] uppercase tracking-wider text-zinc-500">Time Alive</span>
      <span className="text-lg font-[family-name:var(--font-jetbrains-mono)] text-white/80 leading-tight">
        {formatUptime(elapsed)}
      </span>
    </div>
  );
}
