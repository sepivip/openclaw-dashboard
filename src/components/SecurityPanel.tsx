'use client';

import { useEffect, useState } from 'react';
import GlassPanel from './GlassPanel';

interface SecurityData {
  lastRun: string | null;
  result: string;
  warnings: string[];
  firewalls: string;
  notes: string;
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
    return 'Unknown';
  }
}

export default function SecurityPanel() {
  const [data, setData] = useState<SecurityData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/security')
      .then(res => res.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(() => { setError(true); setLoading(false); });
  }, []);

  if (loading) {
    return (
      <GlassPanel className="h-full" title="Security">
        <div className="space-y-2">
          <div className="h-4 w-24 bg-white/[0.03] rounded" />
          <div className="h-4 w-32 bg-white/[0.03] rounded" />
        </div>
      </GlassPanel>
    );
  }

  if (error || !data) {
    return (
      <GlassPanel className="h-full" title="Security">
        <div className="text-[#FF5000] text-xs">Error loading data</div>
      </GlassPanel>
    );
  }

  const firewallOn = data.firewalls === 'all_on';
  const warningCount = data.warnings?.length || 0;

  return (
    <GlassPanel className="h-full flex flex-col" title="Security">
      <div className="flex-1 flex flex-col gap-2">
        {/* Status rows — same style as BellaCard & AgentsPanel */}
        <div className="flex justify-between items-center">
          <span className="text-[11px] text-[#71717A]">Status</span>
          <span className={`text-[11px] font-medium ${warningCount === 0 ? 'text-[#00C805]' : 'text-amber-400'}`}>
            {warningCount === 0 ? 'All Clear' : `${warningCount} Warnings`}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[11px] text-[#71717A]">Firewalls</span>
          <span className={`text-[11px] ${firewallOn ? 'text-[#00C805]' : 'text-[#FF5000]'}`}>
            {firewallOn ? 'ON' : 'OFF'}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[11px] text-[#71717A]">Last Scan</span>
          <span className="text-[11px] font-mono text-white/60">{timeAgo(data.lastRun)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[11px] text-[#71717A]">Critical</span>
          <span className="text-[11px] text-[#00C805]">0</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[11px] text-[#71717A]">Warnings</span>
          <span className={`text-[11px] ${warningCount > 0 ? 'text-amber-400' : 'text-[#00C805]'}`}>{warningCount}</span>
        </div>

        {/* Warning details — compact */}
        {data.warnings && data.warnings.length > 0 && (
          <div className="mt-1 pt-2 border-t border-white/[0.04] space-y-1 overflow-y-auto flex-1 min-h-0">
            {data.warnings.map((w, i) => (
              <div key={i} className="text-[10px] text-amber-400/50 truncate">
                {w}
              </div>
            ))}
          </div>
        )}
      </div>
    </GlassPanel>
  );
}
