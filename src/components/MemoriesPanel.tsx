'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import GlassPanel from './GlassPanel';

interface MemoryFile {
  name: string;
  size: number;
  modified: number;
  path: string;
}

interface Bubble {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  file: MemoryFile;
  color: string;
  borderColor: string;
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

function getColor(modified: number, files: MemoryFile[]): { fill: string; border: string } {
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

  return {
    fill: `rgba(${r},${g},${b},0.20)`,
    border: `rgba(${r},${g},${b},0.35)`,
  };
}

function initBubbles(files: MemoryFile[], width: number, height: number): Bubble[] {
  const sizes = files.map(f => f.size);
  const maxSize = Math.max(...sizes, 1);
  const minR = 10;
  const maxR = Math.min(width, height) * 0.2;

  return files.map((file) => {
    const sizeRatio = Math.sqrt(file.size / maxSize);
    const r = minR + sizeRatio * (maxR - minR);
    const { fill, border } = getColor(file.modified, files);

    return {
      x: r + Math.random() * Math.max(0, width - r * 2),
      y: r + Math.random() * Math.max(0, height - r * 2),
      r,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      file,
      color: fill,
      borderColor: border,
    };
  });
}

export default function MemoriesPanel() {
  const [files, setFiles] = useState<MemoryFile[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bubblesRef = useRef<Bubble[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    fetch('/api/memories')
      .then(res => res.json())
      .then(d => {
        setFiles(d.files || []);
        setTotalCount(d.totalCount || 0);
      })
      .catch(() => {});
  }, []);

  const simulate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const W = canvas.width / dpr;
    const H = canvas.height / dpr;
    const bubbles = bubblesRef.current;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // Physics — no mouse interaction, just gentle drift
    for (let i = 0; i < bubbles.length; i++) {
      const b = bubbles[i];

      // Bubble-bubble soft repulsion
      for (let j = i + 1; j < bubbles.length; j++) {
        const o = bubbles[j];
        const dx = o.x - b.x;
        const dy = o.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const minDist = b.r + o.r + 3;

        if (dist < minDist && dist > 0.1) {
          const force = (minDist - dist) * 0.003;
          const nx = dx / dist;
          const ny = dy / dist;
          b.vx -= nx * force;
          b.vy -= ny * force;
          o.vx += nx * force;
          o.vy += ny * force;
        }
      }

      // Center gravity
      b.vx += (W / 2 - b.x) * 0.0001;
      b.vy += (H / 2 - b.y) * 0.0001;

      // Speed cap
      const speed = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
      if (speed > 0.5) {
        b.vx = (b.vx / speed) * 0.5;
        b.vy = (b.vy / speed) * 0.5;
      }

      b.vx *= 0.98;
      b.vy *= 0.98;
      b.x += b.vx;
      b.y += b.vy;

      // Hard bounds
      if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.2; }
      if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * 0.2; }
      if (b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy) * 0.2; }
      if (b.y > H - b.r) { b.y = H - b.r; b.vy = -Math.abs(b.vy) * 0.2; }
    }

    // Draw
    for (const b of bubbles) {
      const isHovered = hoveredName === b.file.name;

      // Glow
      const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      grad.addColorStop(0, isHovered ? b.borderColor : b.color);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Border
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * 0.9, 0, Math.PI * 2);
      ctx.strokeStyle = isHovered ? b.borderColor : b.color;
      ctx.lineWidth = isHovered ? 1.5 : 0.5;
      ctx.stroke();

      // Label
      if (b.r > 18) {
        ctx.fillStyle = isHovered ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.3)';
        ctx.font = `${Math.max(7, Math.min(10, b.r * 0.28))}px "Inter", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const label = b.file.name.replace('memory/', '').replace('.md', '').replace('.json', '');
        const maxChars = Math.floor(b.r * 0.2);
        ctx.fillText(label.length > maxChars ? label.slice(0, maxChars) + '…' : label, b.x, b.y);
      }
    }

    ctx.restore();
    animRef.current = requestAnimationFrame(simulate);
  }, [hoveredName]);

  // Init
  useEffect(() => {
    if (files.length === 0 || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    bubblesRef.current = initBubbles(files, rect.width, rect.height);
    animRef.current = requestAnimationFrame(simulate);
    return () => cancelAnimationFrame(animRef.current);
  }, [files, simulate]);

  const totalSize = files.reduce((acc, f) => acc + f.size, 0);

  return (
    <GlassPanel className="h-full overflow-hidden flex flex-col" title="🧠 Memories">
      {/* Bubble map — top section */}
      <div
        ref={containerRef}
        className="h-[45%] shrink-0 relative overflow-hidden rounded-lg"
      >
        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
      </div>

      {/* File list — bottom section */}
      <div className="flex-1 min-h-0 mt-2 overflow-y-auto space-y-0.5">
        {files.map((mem, i) => (
          <div
            key={i}
            className="flex items-center gap-2 py-1 px-1.5 rounded-md transition-colors cursor-default"
            style={{
              backgroundColor: hoveredName === mem.name ? 'rgba(167,139,250,0.06)' : 'transparent',
            }}
            onMouseEnter={() => setHoveredName(mem.name)}
            onMouseLeave={() => setHoveredName(null)}
          >
            <div
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: getColor(mem.modified, files).border }}
            />
            <div className="flex-1 min-w-0">
              <div className="text-[10px] text-white/50 truncate">{mem.name}</div>
            </div>
            <span className="text-[9px] font-mono text-white/15 shrink-0">{formatSize(mem.size)}</span>
            <span className="text-[9px] text-white/15 shrink-0">{timeAgo(mem.modified)}</span>
          </div>
        ))}
      </div>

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
