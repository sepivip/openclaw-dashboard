'use client';

import { useEffect, useState } from 'react';
import GlassPanel from './GlassPanel';

interface MemoryFile {
  name: string;
  size: number;
  modified: number;
  path: string;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function formatRelativeTime(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function MemoriesPanel() {
  const [files, setFiles] = useState<MemoryFile[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/memories')
      .then(res => res.json())
      .then(d => {
        setFiles(d.files || []);
        setTotalCount(d.totalCount || 0);
        setLoading(false);
      })
      .catch(() => { setError(true); setLoading(false); });
  }, []);

  if (loading) {
    return (
      <GlassPanel className="h-full flex flex-col" title="Memories" icon="🧠">
        <div className="animate-pulse space-y-2">
          <div className="h-8 bg-white/5 rounded-lg" />
          <div className="h-5 bg-white/5 rounded" />
          <div className="h-5 bg-white/5 rounded" />
          <div className="h-5 bg-white/5 rounded" />
          <div className="h-5 bg-white/5 rounded" />
        </div>
      </GlassPanel>
    );
  }

  if (error) {
    return (
      <GlassPanel className="h-full flex flex-col" title="Memories" icon="🧠">
        <div className="text-red-400 text-xs font-mono">Error loading memories</div>
      </GlassPanel>
    );
  }

  const totalSize = files.reduce((acc, f) => acc + f.size, 0);

  return (
    <GlassPanel className="h-full flex flex-col" title="Memories" icon="🧠">
      {/* Search bar */}
      <div className="relative mb-3">
        <svg
          className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/20"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="8" strokeWidth="2" />
          <path d="M21 21l-4.35-4.35" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          placeholder="Search memories..."
          className="w-full bg-white/[0.03] border border-white/5 rounded-lg py-1.5 pl-8 pr-3 text-xs font-mono text-white/50 placeholder-white/20 focus:outline-none focus:border-purple-500/30 focus:bg-white/[0.05] transition-colors"
          readOnly
        />
      </div>

      <div className="space-y-1 overflow-y-auto max-h-[calc(100%-5rem)] scrollbar-thin scrollbar-thumb-white/10">
        {files.map((mem, i) => (
          <div
            key={i}
            className="flex items-center gap-3 py-1.5 px-2 rounded-lg hover:bg-white/[0.02] transition-colors group"
          >
            <span className="text-purple-400/40 text-xs">📄</span>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-mono text-white/50 truncate group-hover:text-white/70 group-hover:underline cursor-pointer transition-colors">
                {mem.name}
              </div>
            </div>
            <span className="text-[10px] font-mono text-white/20 shrink-0">{formatSize(mem.size)}</span>
            <span className="text-[10px] font-mono text-white/15 shrink-0">{formatRelativeTime(mem.modified)}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-white/20">
        <span>{totalCount} total memories</span>
        <span>{formatSize(totalSize)} total</span>
      </div>
    </GlassPanel>
  );
}
