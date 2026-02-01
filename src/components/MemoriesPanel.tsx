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
  glow: string;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  const days = Math.floor(hrs / 24);
  return `${days}d`;
}

// Color gradient: recent = bright purple/cyan → old = dim gray
function getColor(modified: number, files: MemoryFile[]): { fill: string; glow: string } {
  const times = files.map(f => f.modified);
  const newest = Math.max(...times);
  const oldest = Math.min(...times);
  const range = newest - oldest || 1;
  const t = (modified - oldest) / range; // 0 = oldest, 1 = newest

  const colors = [
    { r: 113, g: 113, b: 122 },  // zinc-500 (old)
    { r: 251, g: 191, b: 36 },   // amber (medium)
    { r: 167, g: 139, b: 250 },  // purple (recent)
    { r: 96, g: 224, b: 240 },   // cyan (newest)
  ];

  const idx = t * (colors.length - 1);
  const lo = Math.floor(idx);
  const hi = Math.min(lo + 1, colors.length - 1);
  const f = idx - lo;

  const r = Math.round(colors[lo].r + (colors[hi].r - colors[lo].r) * f);
  const g = Math.round(colors[lo].g + (colors[hi].g - colors[lo].g) * f);
  const b = Math.round(colors[lo].b + (colors[hi].b - colors[lo].b) * f);

  return {
    fill: `rgba(${r},${g},${b},0.25)`,
    glow: `rgba(${r},${g},${b},0.4)`,
  };
}

function initBubbles(files: MemoryFile[], width: number, height: number): Bubble[] {
  const sizes = files.map(f => f.size);
  const maxSize = Math.max(...sizes, 1);
  const minR = 14;
  const maxR = Math.min(width, height) * 0.15;

  return files.map((file) => {
    const sizeRatio = Math.sqrt(file.size / maxSize);
    const r = minR + sizeRatio * (maxR - minR);
    const { fill, glow } = getColor(file.modified, files);

    return {
      x: r + Math.random() * (width - r * 2),
      y: r + Math.random() * (height - r * 2),
      r,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      file,
      color: fill,
      glow,
    };
  });
}

export default function MemoriesPanel() {
  const [files, setFiles] = useState<MemoryFile[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [hovered, setHovered] = useState<MemoryFile | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bubblesRef = useRef<Bubble[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number } | null>(null);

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
    const W = canvas.width;
    const H = canvas.height;
    const bubbles = bubblesRef.current;

    ctx.clearRect(0, 0, W, H);

    // Physics
    for (let i = 0; i < bubbles.length; i++) {
      const b = bubbles[i];

      // Mouse repulsion (gentle — just nudge, don't launch)
      if (mouseRef.current) {
        const dx = b.x - mouseRef.current.x;
        const dy = b.y - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < b.r + 30 && dist > 0.1) {
          const force = Math.min((b.r + 30 - dist) * 0.005, 0.4);
          b.vx += (dx / dist) * force;
          b.vy += (dy / dist) * force;
        }
      }

      // Bubble-bubble collision
      for (let j = i + 1; j < bubbles.length; j++) {
        const o = bubbles[j];
        const dx = o.x - b.x;
        const dy = o.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const minDist = b.r + o.r + 2;

        if (dist < minDist && dist > 0.1) {
          const force = (minDist - dist) * 0.008;
          const nx = dx / dist;
          const ny = dy / dist;
          b.vx -= nx * force;
          b.vy -= ny * force;
          o.vx += nx * force;
          o.vy += ny * force;
        }
      }

      // Center gravity (gentle)
      b.vx += (W / 2 - b.x) * 0.0003;
      b.vy += (H / 2 - b.y) * 0.0003;

      // Velocity cap — prevent bubbles from flying off
      const maxSpeed = 1.5;
      const speed = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
      if (speed > maxSpeed) {
        b.vx = (b.vx / speed) * maxSpeed;
        b.vy = (b.vy / speed) * maxSpeed;
      }

      // Damping
      b.vx *= 0.95;
      b.vy *= 0.95;

      // Move
      b.x += b.vx;
      b.y += b.vy;

      // Hard bounds — clamp strictly inside
      const pad = 1;
      if (b.x - b.r < pad) { b.x = b.r + pad; b.vx = Math.abs(b.vx) * 0.3; }
      if (b.x + b.r > W - pad) { b.x = W - b.r - pad; b.vx = -Math.abs(b.vx) * 0.3; }
      if (b.y - b.r < pad) { b.y = b.r + pad; b.vy = Math.abs(b.vy) * 0.3; }
      if (b.y + b.r > H - pad) { b.y = H - b.r - pad; b.vy = -Math.abs(b.vy) * 0.3; }
    }

    // Draw
    for (const b of bubbles) {
      const isHovered = hovered && b.file.name === hovered.name;

      // Glow
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      const gradient = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      gradient.addColorStop(0, isHovered ? b.glow : b.color);
      gradient.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gradient;
      ctx.fill();

      // Border
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.strokeStyle = isHovered ? b.glow : b.color.replace('0.25', '0.15');
      ctx.lineWidth = isHovered ? 1.5 : 0.5;
      ctx.stroke();

      // Inner fill
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * 0.85, 0, Math.PI * 2);
      ctx.fillStyle = b.color.replace('0.25', '0.08');
      ctx.fill();

      // Label (only if bubble big enough)
      if (b.r > 22) {
        ctx.fillStyle = isHovered ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.35)';
        ctx.font = `${Math.max(8, Math.min(11, b.r * 0.28))}px "Inter", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const label = b.file.name.replace('memory/', '').replace('.md', '').replace('.json', '');
        const maxChars = Math.floor(b.r * 0.18);
        const display = label.length > maxChars ? label.slice(0, maxChars) + '…' : label;
        ctx.fillText(display, b.x, b.y - (b.r > 30 ? 4 : 0));

        if (b.r > 30) {
          ctx.fillStyle = 'rgba(255,255,255,0.15)';
          ctx.font = `${Math.max(7, b.r * 0.2)}px "JetBrains Mono", monospace`;
          ctx.fillText(formatSize(b.file.size), b.x, b.y + 8);
        }
      }
    }

    animRef.current = requestAnimationFrame(simulate);
  }, [hovered]);

  // Init bubbles when files load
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
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.scale(dpr, dpr);

    bubblesRef.current = initBubbles(files, rect.width, rect.height);

    animRef.current = requestAnimationFrame(simulate);
    return () => cancelAnimationFrame(animRef.current);
  }, [files, simulate]);

  // Mouse tracking
  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseRef.current = { x, y };

    // Check hover
    const hit = bubblesRef.current.find(b => {
      const dx = b.x - x;
      const dy = b.y - y;
      return Math.sqrt(dx * dx + dy * dy) < b.r;
    });
    setHovered(hit?.file ?? null);
  };

  const handleMouseLeave = () => {
    mouseRef.current = null;
    setHovered(null);
  };

  const totalSize = files.reduce((acc, f) => acc + f.size, 0);

  return (
    <GlassPanel className="h-full overflow-hidden flex flex-col" title="🧠 Memories">
      {/* Bubble canvas */}
      <div
        ref={containerRef}
        className="flex-1 min-h-0 relative cursor-default overflow-hidden rounded-lg"
        style={{ clipPath: 'inset(0 round 8px)' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

        {/* Tooltip */}
        {hovered && (
          <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-sm border border-white/[0.08] rounded-lg px-3 py-2 pointer-events-none z-10">
            <div className="text-[11px] text-white/80 font-medium truncate">{hovered.name}</div>
            <div className="flex gap-3 mt-0.5">
              <span className="text-[9px] text-white/30">{formatSize(hovered.size)}</span>
              <span className="text-[9px] text-white/30">{timeAgo(hovered.modified)} ago</span>
            </div>
          </div>
        )}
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
