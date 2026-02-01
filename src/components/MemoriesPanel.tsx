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
      <GlassPanel className="h-full flex flex-col" title="Memories">
        <div className="space-y-2">
          <div className="h-8 bg-white/[0.03] rounded-lg" />
          <div className="h-5 bg-white/[0.03] rounded" />
          <div className="h-5 bg-white/[0.03] rounded" />
        </div>
      </GlassPanel>
    );
  }

  if (error) {
    return (
      <GlassPanel className="h-full flex flex-col" title="Memories">
        <div className="text-[#FF5000] text-xs">Error loading memories</div>
      </GlassPanel>
    );
  }

  const totalSize = files.reduce((acc, f) => acc + f.size, 0);

  return (
    <GlassPanel className="h-full flex flex-col" title="Memories">
      {/* Search bar */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Search memories..."
          className="w-full bg-white/[0.03] border border-white/[0.06] rounded-lg py-1.5 px-3 text-xs text-white/50 placeholder-white/20 focus:outline-none focus:border-white/[0.12] transition-colors"
          readOnly
        />
      </div>

      <div className="space-y-0.5 overflow-y-auto flex-1 min-h-0">
        {files.map((mem, i) => (
          <div
            key={i}
            className="flex items-center gap-3 py-1.5 px-1 group"
          >
            <div className="flex-1 min-w-0">
              <div className="text-xs text-white/60 truncate group-hover:text-white/80 cursor-pointer transition-colors">
                {mem.name}
              </div>
            </div>
            <span className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-[#3F3F46] shrink-0">{formatSize(mem.size)}</span>
            <span className="text-[10px] text-[#3F3F46] shrink-0">{formatRelativeTime(mem.modified)}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-[10px] text-[#3F3F46]">
        <span>{totalCount} total</span>
        <span>{formatSize(totalSize)}</span>
      </div>
    </GlassPanel>
  );
}
