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
    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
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
      <GlassPanel className="h-full" title="Security" icon="🛡️">
        <div className="animate-pulse space-y-3">
          <div className="h-10 bg-white/5 rounded-xl" />
          <div className="grid grid-cols-2 gap-2">
            <div className="h-14 bg-white/5 rounded-xl" />
            <div className="h-14 bg-white/5 rounded-xl" />
          </div>
        </div>
      </GlassPanel>
    );
  }

  if (error || !data) {
    return (
      <GlassPanel className="h-full" title="Security" icon="🛡️">
        <div className="text-red-400 text-xs font-mono">Error loading security data</div>
      </GlassPanel>
    );
  }

  const firewallOn = data.firewalls === 'all_on';
  const warningCount = data.warnings?.length || 0;
  const criticalCount = data.warnings?.filter(w => w.toLowerCase().includes('critical')).length || 0;

  return (
    <GlassPanel className="h-full" title="Security" icon="🛡️">
      <div className="space-y-3">
        {/* Firewall Status */}
        <div className={`flex items-center justify-between p-2.5 rounded-xl border ${
          firewallOn
            ? 'bg-green-500/5 border-green-500/10'
            : 'bg-red-500/5 border-red-500/10'
        }`}>
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${
              firewallOn
                ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse'
                : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]'
            }`} />
            <span className={`text-xs font-mono ${firewallOn ? 'text-green-400' : 'text-red-400'}`}>Firewalls</span>
          </div>
          <span className={`text-xs font-mono px-2 py-0.5 rounded ${
            firewallOn
              ? 'text-green-400/80 bg-green-500/10'
              : 'text-red-400/80 bg-red-500/10'
          }`}>{firewallOn ? 'ON' : 'OFF'}</span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-2">
          <div className="p-2.5 bg-white/[0.02] rounded-xl border border-white/5">
            <div className="text-[10px] font-mono text-white/30 uppercase tracking-wider">Last Scan</div>
            <div className="text-sm font-mono text-white/60 mt-1">{formatScanTime(data.lastRun)}</div>
            <div className="text-[9px] font-mono text-white/20">{formatRelativeScanTime(data.lastRun)}</div>
          </div>
          <div className="p-2.5 bg-white/[0.02] rounded-xl border border-white/5">
            <div className="text-[10px] font-mono text-white/30 uppercase tracking-wider">Result</div>
            <div className={`text-sm font-mono mt-1 ${
              data.result === 'clean' ? 'text-green-400' : 'text-amber-400'
            }`}>{data.result}</div>
          </div>
          <div className={`p-2.5 rounded-xl border ${
            warningCount > 0 ? 'bg-amber-500/5 border-amber-500/10' : 'bg-green-500/5 border-green-500/10'
          }`}>
            <div className={`text-[10px] font-mono uppercase tracking-wider ${
              warningCount > 0 ? 'text-amber-400/50' : 'text-green-400/50'
            }`}>Warnings</div>
            <div className={`text-sm font-mono mt-1 flex items-center gap-1.5 ${
              warningCount > 0 ? 'text-amber-400' : 'text-green-400'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${
                warningCount > 0
                  ? 'bg-amber-400 shadow-[0_0_4px_rgba(245,158,11,0.4)]'
                  : 'bg-green-400 shadow-[0_0_4px_rgba(34,197,94,0.4)]'
              }`} />
              {warningCount}
            </div>
          </div>
          <div className="p-2.5 bg-green-500/5 rounded-xl border border-green-500/10">
            <div className="text-[10px] font-mono text-green-400/50 uppercase tracking-wider">Critical</div>
            <div className="text-sm font-mono text-green-400 mt-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_4px_rgba(34,197,94,0.4)]" />
              {criticalCount}
            </div>
          </div>
        </div>

        {/* Real Warnings */}
        {data.warnings && data.warnings.length > 0 && (
          <div className="text-[10px] font-mono text-white/20 space-y-1">
            {data.warnings.map((w, i) => (
              <div key={i} className="flex justify-between">
                <span className="truncate">⚠ {w}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </GlassPanel>
  );
}
