'use client';

import { useEffect, useState } from 'react';

interface UsageData {
  todayCost: number;
  totalTokens: number;
  sessionCount: number;
  model: string;
}

function formatTokens(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K';
  return String(n);
}

export default function CostPanel() {
  const [data, setData] = useState<UsageData | null>(null);

  useEffect(() => {
    fetch('/api/usage')
      .then(res => res.json())
      .then(d => setData(d))
      .catch(() => setData(null));
  }, []);

  const cost = data?.todayCost ?? 0;
  const tokens = data?.totalTokens ?? 0;
  const sessions = data?.sessionCount ?? 0;
  const model = data?.model ?? 'opus';

  return (
    <div className="flex items-center gap-4 flex-1 min-h-0">
      {/* Cost */}
      <div className="flex items-center gap-4">
        <div className="text-center">
          <div className="text-[9px] text-[#3F3F46] uppercase tracking-wider">Est. API Cost</div>
          <div className="text-lg font-bold font-[family-name:var(--font-jetbrains-mono)] text-white/50">
            ~${cost.toFixed(2)}
          </div>
        </div>
        <div className="w-px h-6 bg-white/[0.06]" />
        <div className="text-center">
          <div className="text-[9px] text-[#3F3F46] uppercase tracking-wider">Tokens</div>
          <div className="text-lg font-bold font-[family-name:var(--font-jetbrains-mono)] text-[#00C805]">
            {formatTokens(tokens)}
          </div>
        </div>
        <div className="w-px h-6 bg-white/[0.06]" />
        <div className="text-center">
          <div className="text-[9px] text-[#3F3F46] uppercase tracking-wider">Sessions</div>
          <div className="text-lg font-bold font-[family-name:var(--font-jetbrains-mono)] text-white/70">
            {sessions}
          </div>
        </div>
        <div className="w-px h-6 bg-white/[0.06]" />
        <div className="text-center">
          <div className="text-[9px] text-[#3F3F46] uppercase tracking-wider">Model</div>
          <div className="text-lg font-bold font-[family-name:var(--font-jetbrains-mono)] text-purple-400">
            {model}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="w-px h-full bg-white/[0.06]" />

      {/* Model bar */}
      <div className="flex-1 flex flex-col justify-center gap-1.5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[#71717A] w-12 shrink-0">Opus</span>
          <div className="flex-1 h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
            <div className="h-full bg-purple-500 rounded-full opacity-70" style={{ width: '100%' }} />
          </div>
          <span className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-[#3F3F46] w-12 text-right shrink-0">
            ${cost.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="w-px h-full bg-white/[0.06]" />

      {/* Extra stats */}
      <div className="flex items-center gap-3 text-[10px] text-[#3F3F46]">
        <span>{formatTokens(tokens)} tokens</span>
        <span className="text-white/10">&middot;</span>
        <span>{sessions} sessions</span>
        <span className="text-white/10">&middot;</span>
        <span>est. at API rates</span>
      </div>
    </div>
  );
}
