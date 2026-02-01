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

function formatScanTime(isoDate: string | null): string {
  if (!isoDate) return 'Never';
  try {
    const d = new Date(isoDate);
    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  } catch {
    return 'Unknown';
  }
}

function formatRelativeScanTime(isoDate: string | null): string {
  if (!isoDate) return '';
  try {
    const diff = Date.now() - new Date(isoDate).getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return `${Math.floor(diff / 60000)}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  } catch {
    return '';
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
        <div className="space-y-3">
          <div className="h-8 bg-white/[0.03] rounded" />
          <div className="h-6 bg-white/[0.03] rounded" />
        </div>
      </GlassPanel>
    );
  }

  if (error || !data) {
    return (
      <GlassPanel className="h-full" title="Security">
        <div className="text-[#FF5000] text-xs">Error loading security data</div>
      </GlassPanel>
    );
  }

  const firewallOn = data.firewalls === 'all_on';
  const warningCount = data.warnings?.length || 0;
  const criticalCount = data.warnings?.filter(w => w.toLowerCase().includes('critical')).length || 0;
  const allClear = warningCount === 0 && criticalCount === 0;

  return (
    <GlassPanel className="h-full flex flex-col" title="Security">
      <div className="space-y-3 flex-1">
        {/* Status */}
        <div className={`text-sm font-medium ${allClear ? 'text-[#00C805]' : 'text-amber-400'}`}>
          {allClear ? 'All Clear' : `${warningCount} Warning${warningCount !== 1 ? 's' : ''}`}
        </div>

        {/* Firewalls */}
        <div className="text-xs">
          <span className="text-[#71717A]">Firewalls: </span>
          <span className={firewallOn ? 'text-[#00C805]' : 'text-[#FF5000]'}>
            {firewallOn ? 'ON' : 'OFF'}
          </span>
        </div>

        {/* Stats */}
        <div className="flex gap-6">
          <div>
            <div className="text-[10px] text-[#3F3F46] uppercase tracking-wider">Last Scan</div>
            <div className="text-xs font-[family-name:var(--font-jetbrains-mono)] text-[#71717A]">
              {formatScanTime(data.lastRun)}
            </div>
            <div className="text-[9px] text-[#3F3F46]">{formatRelativeScanTime(data.lastRun)}</div>
          </div>
          <div>
            <div className="text-[10px] text-[#3F3F46] uppercase tracking-wider">Warnings</div>
            <div className={`text-xs font-[family-name:var(--font-jetbrains-mono)] ${warningCount > 0 ? 'text-amber-400' : 'text-[#00C805]'}`}>
              {warningCount}
            </div>
          </div>
          <div>
            <div className="text-[10px] text-[#3F3F46] uppercase tracking-wider">Critical</div>
            <div className={`text-xs font-[family-name:var(--font-jetbrains-mono)] ${criticalCount > 0 ? 'text-[#FF5000]' : 'text-[#00C805]'}`}>
              {criticalCount}
            </div>
          </div>
        </div>

        {/* Warnings list */}
        {data.warnings && data.warnings.length > 0 && (
          <div className="space-y-1">
            {data.warnings.map((w, i) => (
              <div key={i} className="text-[10px] text-amber-400/60 truncate">
                {w}
              </div>
            ))}
          </div>
        )}
      </div>
    </GlassPanel>
  );
}
