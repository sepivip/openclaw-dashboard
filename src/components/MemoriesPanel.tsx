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

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

function getColor(modified: number, files: MemoryFile[]): string {
  const times = files.map(f => f.modified);
  const newest = Math.max(...times);
  const oldest = Math.min(...times);
  const range = newest - oldest || 1;
  const t = (modified - oldest) / range;

  const colors = [
    { r: 113, g: 113, b: 122 },
    { r: 251, g: 191, b: 36 },
    { r: 167, g: 139, b: 250 },
    { r: 96, g: 224, b: 240 },
  ];

  const idx = t * (colors.length - 1);
  const lo = Math.floor(idx);
  const hi = Math.min(lo + 1, colors.length - 1);
  const f = idx - lo;
  const r = Math.round(colors[lo].r + (colors[hi].r - colors[lo].r) * f);
  const g = Math.round(colors[lo].g + (colors[hi].g - colors[lo].g) * f);
  const b = Math.round(colors[lo].b + (colors[hi].b - colors[lo].b) * f);

  return `rgb(${r},${g},${b})`;
}

/* ── Bubble View (SVG, no canvas, no physics, static pack layout) ── */

interface BubbleData {
  x: number;
  y: number;
  r: number;
  file: MemoryFile;
  color: string;
}

function packBubbles(files: MemoryFile[], width: number, height: number): BubbleData[] {
  const sizes = files.map(f => f.size);
  const maxSize = Math.max(...sizes, 1);
  const minR = 12;
  const maxR = Math.min(width, height) * 0.2;
  const cx = width / 2;
  const cy = height / 2;

  // Sort largest first for better packing
  const sorted = [...files].sort((a, b) => b.size - a.size);
  const placed: BubbleData[] = [];

  for (const file of sorted) {
    const sizeRatio = Math.sqrt(file.size / maxSize);
    const r = minR + sizeRatio * (maxR - minR);
    const color = getColor(file.modified, files);

    if (placed.length === 0) {
      placed.push({ x: cx, y: cy, r, file, color });
      continue;
    }

    // Spiral placement — find first non-overlapping spot
    let bestX = cx, bestY = cy;
    let found = false;
    for (let angle = 0; angle < Math.PI * 20; angle += 0.15) {
      const dist = 8 + angle * 3;
      const tx = cx + Math.cos(angle) * dist;
      const ty = cy + Math.sin(angle) * dist;

      let overlaps = false;
      for (const p of placed) {
        const dx = tx - p.x;
        const dy = ty - p.y;
        if (Math.sqrt(dx * dx + dy * dy) < r + p.r + 3) {
          overlaps = true;
          break;
        }
      }

      if (!overlaps && tx - r > 2 && tx + r < width - 2 && ty - r > 2 && ty + r < height - 2) {
        bestX = tx;
        bestY = ty;
        found = true;
        break;
      }
    }

    if (!found) {
      // Fallback — place it somewhere with mild overlap
      bestX = cx + (Math.random() - 0.5) * width * 0.6;
      bestY = cy + (Math.random() - 0.5) * height * 0.6;
    }

    placed.push({ x: bestX, y: bestY, r, file, color });
  }

  return placed;
}

function BubbleView({ files }: { files: MemoryFile[] }) {
  const [bubbles, setBubbles] = useState<BubbleData[]>([]);
  const [hovered, setHovered] = useState<string | null>(null);
  const [dims, setDims] = useState({ w: 300, h: 200 });
  const containerRef = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (files.length === 0) return;
    setBubbles(packBubbles(files, dims.w, dims.h));
  }, [files, dims]);

  return (
    <div
      className="flex-1 min-h-0 relative"
      ref={(el) => {
        if (el && (el.clientWidth !== dims.w || el.clientHeight !== dims.h)) {
          setDims({ w: el.clientWidth, h: el.clientHeight });
        }
      }}
    >
      <svg width="100%" height="100%" viewBox={`0 0 ${dims.w} ${dims.h}`} className="absolute inset-0">
        {bubbles.map((b) => {
          const isHov = hovered === b.file.name;
          const label = b.file.name.replace('memory/', '').replace('.md', '').replace('.json', '');
          const maxChars = Math.floor(b.r * 0.22);
          const display = label.length > maxChars ? label.slice(0, maxChars) + '…' : label;

          return (
            <g
              key={b.file.name}
              onMouseEnter={() => setHovered(b.file.name)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'default' }}
            >
              {/* Outer glow */}
              <circle
                cx={b.x} cy={b.y} r={b.r}
                fill={b.color}
                opacity={isHov ? 0.35 : 0.15}
                style={{ transition: 'opacity 0.2s' }}
              />
              {/* Border ring */}
              <circle
                cx={b.x} cy={b.y} r={b.r * 0.88}
                fill="none"
                stroke={b.color}
                strokeWidth={isHov ? 1.5 : 0.5}
                opacity={isHov ? 0.6 : 0.25}
                style={{ transition: 'all 0.2s' }}
              />
              {/* Label */}
              {b.r > 16 && (
                <text
                  x={b.x} y={b.y + (b.r > 28 ? -2 : 0)}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={isHov ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.3)'}
                  fontSize={Math.max(7, Math.min(10, b.r * 0.26))}
                  fontFamily="Inter, sans-serif"
                  style={{ transition: 'fill 0.2s', pointerEvents: 'none' }}
                >
                  {display}
                </text>
              )}
              {/* Size label on hover */}
              {isHov && b.r > 22 && (
                <text
                  x={b.x} y={b.y + 10}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="rgba(255,255,255,0.4)"
                  fontSize={Math.max(6, b.r * 0.2)}
                  fontFamily="JetBrains Mono, monospace"
                  style={{ pointerEvents: 'none' }}
                >
                  {formatSize(b.file.size)}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ── File List View ── */

function ListView({ files }: { files: MemoryFile[] }) {
  return (
    <div className="flex-1 min-h-0 overflow-y-auto space-y-0.5 pr-0.5">
      {files.map((mem, i) => (
        <div
          key={i}
          className="flex items-center gap-2 py-1.5 px-1.5 rounded-md hover:bg-white/[0.03] transition-colors cursor-default"
        >
          <div
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ backgroundColor: getColor(mem.modified, files) }}
          />
          <div className="flex-1 min-w-0">
            <div className="text-[10px] text-white/50 truncate">{mem.name}</div>
          </div>
          <span className="text-[9px] font-mono text-white/15 shrink-0">{formatSize(mem.size)}</span>
          <span className="text-[9px] text-white/15 shrink-0">{timeAgo(mem.modified)}</span>
        </div>
      ))}
    </div>
  );
}

/* ── Main Panel ── */

export default function MemoriesPanel() {
  const [files, setFiles] = useState<MemoryFile[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [view, setView] = useState<'bubbles' | 'list'>('bubbles');

  useEffect(() => {
    fetch('/api/memories')
      .then(res => res.json())
      .then(d => {
        setFiles(d.files || []);
        setTotalCount(d.totalCount || 0);
      })
      .catch(() => {});
  }, []);

  const totalSize = files.reduce((acc, f) => acc + f.size, 0);

  return (
    <GlassPanel className="h-full overflow-hidden flex flex-col" title="🧠 Memories">
      {/* View toggle */}
      <div className="flex items-center gap-1 mb-2">
        {(['bubbles', 'list'] as const).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className="px-2 py-0.5 rounded text-[9px] uppercase tracking-wider transition-all"
            style={{
              color: view === v ? '#A78BFA' : 'rgba(255,255,255,0.2)',
              backgroundColor: view === v ? 'rgba(167,139,250,0.10)' : 'transparent',
              border: `1px solid ${view === v ? 'rgba(167,139,250,0.20)' : 'rgba(255,255,255,0.04)'}`,
            }}
          >
            {v === 'bubbles' ? '◉ Map' : '≡ List'}
          </button>
        ))}
      </div>

      {/* Active view */}
      {view === 'bubbles' ? <BubbleView files={files} /> : <ListView files={files} />}

      {/* Footer */}
      <div className="mt-2 pt-2 border-t border-white/[0.04] flex items-center justify-between">
        <span className="text-[9px] text-white/20">
          <span className="font-mono text-[#A78BFA]">{totalCount}</span> files
        </span>
        <span className="text-[9px] text-white/20 font-mono">{formatSize(totalSize)}</span>
      </div>
    </GlassPanel>
  );
}
