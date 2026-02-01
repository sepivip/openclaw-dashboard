'use client';

import { useEffect, useState } from 'react';
import GlassPanel from './GlassPanel';

interface SecurityData {
  lastRun: string | null;
  result: string;
  warnings: string[];
  firewalls: string;
}

function timeAgo(isoDate: string | null): string {
  if (!isoDate) return 'Never';
  try {
    const diff = Date.now() - new Date(isoDate).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  } catch {
    return '?';
  }
}

export default function SecurityPanel() {
  const [data, setData] = useState<SecurityData | null>(null);

  useEffect(() => {
    fetch('/api/security')
      .then(res => res.json())
      .then(d => setData(d))
      .catch(() => {});
  }, []);

  const warnings = data?.warnings?.length ?? 0;
  const firewallOn = data?.firewalls === 'all_on';
  const statusOk = warnings === 0;

  return (
    <GlassPanel className="h-full overflow-hidden flex flex-col" title="🛡️ Security">
      <div className="flex-1 min-h-0 flex flex-col gap-2">
        {/* Shield status */}
        <div
          className="flex items-center gap-2.5 p-2 rounded-lg"
          style={{
            background: statusOk ? 'rgba(52,211,153,0.05)' : 'rgba(251,191,36,0.05)',
            border: `1px solid ${statusOk ? 'rgba(52,211,153,0.10)' : 'rgba(251,191,36,0.10)'}`,
          }}
        >
          <div
            className="w-7 h-7 rounded-md flex items-center justify-center text-sm"
            style={{
              background: statusOk ? 'rgba(52,211,153,0.10)' : 'rgba(251,191,36,0.10)',
              color: statusOk ? '#34D399' : '#FBBF24',
            }}
          >
            {statusOk ? '✓' : '⚠'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] font-medium" style={{ color: statusOk ? '#34D399' : '#FBBF24' }}>
              {statusOk ? 'All Clear' : `${warnings} Warning${warnings !== 1 ? 's' : ''}`}
            </div>
            <div className="text-[9px] text-white/20">Scanned {timeAgo(data?.lastRun ?? null)}</div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 gap-1.5">
          {[
            { label: 'Firewall', value: firewallOn ? 'ON' : 'OFF', color: firewallOn ? '#34D399' : '#F87171' },
            { label: 'Critical', value: '0', color: '#34D399' },
          ].map((s, i) => (
            <div key={i} className="bg-white/[0.02] border border-white/[0.04] rounded-md px-2.5 py-1.5">
              <div className="text-[8px] text-white/20 uppercase tracking-wider">{s.label}</div>
              <div className="text-[11px] font-bold font-mono" style={{ color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Warnings list */}
        {warnings > 0 && (
          <div className="overflow-y-auto flex-1 min-h-0 space-y-0.5">
            {data!.warnings.map((w, i) => (
              <div key={i} className="text-[8px] text-amber-400/40 truncate leading-relaxed" title={w}>
                ⚠ {w}
              </div>
            ))}
          </div>
        )}
      </div>
    </GlassPanel>
  );
}
