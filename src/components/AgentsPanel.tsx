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

function statusColor(status: string) {
  switch (status) {
    case 'online': return { dot: 'bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.6)]', text: 'text-green-400' };
    case 'stopped': return { dot: 'bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.6)]', text: 'text-red-400' };
    case 'errored': return { dot: 'bg-amber-500 shadow-[0_0_6px_rgba(245,158,11,0.6)]', text: 'text-amber-400' };
    default: return { dot: 'bg-gray-500', text: 'text-gray-400' };
  }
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
      <GlassPanel className="h-full" title="Agents" icon="🤖">
        <div className="animate-pulse space-y-3">
          <div className="h-6 bg-white/5 rounded" />
          <div className="h-6 bg-white/5 rounded" />
          <div className="h-6 bg-white/5 rounded" />
        </div>
      </GlassPanel>
    );
  }

  if (error) {
    return (
      <GlassPanel className="h-full" title="Agents" icon="🤖">
        <div className="text-red-400 text-xs font-mono">Error loading agents</div>
      </GlassPanel>
    );
  }

  const onlineCount = agents.filter(a => a.status === 'online').length;

  return (
    <GlassPanel className="h-full" title="Agents" icon="🤖">
      <div className="overflow-x-auto">
        <table className="w-full text-xs font-mono">
          <thead>
            <tr className="text-white/30 border-b border-white/5">
              <th className="text-left py-2 font-normal">Name</th>
              <th className="text-left py-2 font-normal">Status</th>
              <th className="text-left py-2 font-normal">Uptime</th>
              <th className="text-right py-2 font-normal">Memory</th>
              <th className="text-right py-2 font-normal">Restarts</th>
            </tr>
          </thead>
          <tbody>
            {agents.map((agent, i) => {
              const sc = statusColor(agent.status);
              return (
                <tr key={i} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                  <td className="py-2.5 text-white/70 font-medium">{agent.name}</td>
                  <td className="py-2.5">
                    <span className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${sc.dot} ${agent.status === 'online' ? 'animate-pulse' : ''}`} />
                      <span className={sc.text}>{agent.status}</span>
                    </span>
                  </td>
                  <td className="py-2.5 text-white/40">{formatUptime(agent.uptime)}</td>
                  <td className="py-2.5 text-white/30 text-right">{formatMemory(agent.memory)}</td>
                  <td className="py-2.5 text-white/30 text-right">{agent.restarts}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-white/20">
        <span>{onlineCount}/{agents.length} agents online</span>
        <span>via PM2</span>
      </div>
    </GlassPanel>
  );
}
