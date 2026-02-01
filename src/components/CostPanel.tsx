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
    const load = () => {
      fetch('/api/usage')
        .then(res => res.json())
        .then(d => setData(d))
        .catch(() => {});
    };
    load();
    const iv = setInterval(load, 30000);
    return () => clearInterval(iv);
  }, []);

  const cost = data?.todayCost ?? 0;
  const tokens = data?.totalTokens ?? 0;
  const sessions = data?.sessionCount ?? 0;
  const model = data?.model ?? 'opus';

  // Budget tracking (estimated monthly budget)
  const dailyBudget = 10; // $10/day estimate
  const monthlyBudget = 300;
  const costPercent = Math.min((cost / dailyBudget) * 100, 100);
  const tokenMax = 100_000_000; // 100M token "gauge"
  const tokenPercent = Math.min((tokens / tokenMax) * 100, 100);

  const bars = [
    {
      label: 'Daily Spend',
      value: `$${cost.toFixed(2)}`,
      max: `$${dailyBudget}`,
      percent: costPercent,
      color: costPercent > 80 ? '#F87171' : costPercent > 50 ? '#FBBF24' : '#A78BFA',
    },
    {
      label: 'Tokens Used',
      value: formatTokens(tokens),
      max: formatTokens(tokenMax),
      percent: tokenPercent,
      color: '#34D399',
    },
    {
      label: 'Sessions',
      value: String(sessions),
      max: '',
      percent: Math.min((sessions / 20) * 100, 100),
      color: '#60A5FA',
    },
  ];

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-2">
      {/* Top: Big cost + model */}
      <div className="flex items-end justify-between">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold font-[family-name:var(--font-jetbrains-mono)] text-white/60">
            ~${cost.toFixed(2)}
          </span>
          <span className="text-[9px] text-white/15 uppercase tracking-wider">est. cost</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[9px] text-white/15 uppercase tracking-wider">Model</span>
          <span
            className="text-[10px] font-bold font-mono px-1.5 py-0.5 rounded"
            style={{
              color: '#A78BFA',
              background: 'rgba(167,139,250,0.10)',
              border: '1px solid rgba(167,139,250,0.15)',
            }}
          >
            {model}
          </span>
        </div>
      </div>

      {/* Progress bars */}
      <div className="flex flex-col gap-2 flex-1">
        {bars.map((bar, i) => (
          <div key={i}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[9px] text-white/25 uppercase tracking-wider">{bar.label}</span>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-mono font-medium" style={{ color: bar.color }}>
                  {bar.value}
                </span>
                {bar.max && (
                  <span className="text-[9px] text-white/10 font-mono">/ {bar.max}</span>
                )}
              </div>
            </div>
            <div className="h-[5px] bg-white/[0.04] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${Math.max(bar.percent, 1)}%`,
                  background: `linear-gradient(90deg, ${bar.color}70, ${bar.color})`,
                  boxShadow: `0 0 10px ${bar.color}30`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
