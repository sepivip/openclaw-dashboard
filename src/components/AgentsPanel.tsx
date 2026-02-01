'use client';

import { useEffect, useState } from 'react';
import GlassPanel from './GlassPanel';

interface Agent {
  name: string;
  status: string;
  uptime: number;
  memory: number;
  cpu: number;
  restarts: number;
  pid: number;
}

function formatUptime(uptimeMs: number): string {
  if (!uptimeMs) return '—';
  const now = Date.now();
  const diff = now - uptimeMs;
  if (diff < 0) return '—';
  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  if (hours > 24) {
    const days = Math.floor(hours / 24);
    return `${days}d ${hours % 24}h`;
  }
  return `${hours}h ${minutes}m`;
}

function formatMemory(bytes: number): string {
  if (!bytes) return '—';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(0)} MB`;
}

export default function AgentsPanel() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/agents')
      .then(res => res.json())
      .then(d => { setAgents(d.agents || []); setLoading(false); })
      .catch(() => { setError(true); setLoading(false); });
  }, []);

  if (loading) {
    return (
      <GlassPanel className="h-full" title="Agents">
        <div className="space-y-3">
          <div className="h-6 bg-white/[0.03] rounded" />
          <div className="h-6 bg-white/[0.03] rounded" />
          <div className="h-6 bg-white/[0.03] rounded" />
        </div>
      </GlassPanel>
    );
  }

  if (error) {
    return (
      <GlassPanel className="h-full" title="Agents">
        <div className="text-[#FF5000] text-xs">Error loading agents</div>
      </GlassPanel>
    );
  }

  const onlineCount = agents.filter(a => a.status === 'online').length;

  return (
    <GlassPanel className="h-full flex flex-col" title="Agents">
      <div className="flex-1 overflow-y-auto min-h-0">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-[#3F3F46] border-b border-white/[0.06]">
              <th className="text-left py-2 font-normal">Name</th>
              <th className="text-left py-2 font-normal">Status</th>
              <th className="text-right py-2 font-normal">Memory</th>
            </tr>
          </thead>
          <tbody>
            {agents.map((agent, i) => (
              <tr key={i} className="border-b border-white/[0.03]">
                <td className="py-2 text-white/70 font-medium">{agent.name}</td>
                <td className="py-2">
                  <span className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${agent.status === 'online' ? 'bg-[#00C805]' : 'bg-[#FF5000]'}`} />
                    <span className={`${agent.status === 'online' ? 'text-[#71717A]' : 'text-[#71717A]'}`}>{agent.status}</span>
                  </span>
                </td>
                <td className="py-2 text-[#3F3F46] text-right font-[family-name:var(--font-jetbrains-mono)]">
                  {formatMemory(agent.memory)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 text-[10px] text-[#3F3F46]">
        {onlineCount}/{agents.length} online
      </div>
    </GlassPanel>
  );
}
