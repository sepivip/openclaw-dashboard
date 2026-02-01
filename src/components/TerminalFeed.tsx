'use client';

import { useEffect, useRef, useState } from 'react';
import GlassPanel from './GlassPanel';

interface LogLine {
  text: string;
  type: 'out' | 'err';
  timestamp: string;
}

export default function TerminalFeed() {
  const [lines, setLines] = useState<LogLine[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchLogs = () => {
      fetch('/api/logs')
        .then(res => res.json())
        .then(d => setLines(d.lines || []))
        .catch(() => {});
    };
    fetchLogs();
    const interval = setInterval(fetchLogs, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <GlassPanel className="h-full flex flex-col" title="Terminal">
      <div className="flex-1 min-h-0 flex flex-col rounded-lg overflow-hidden bg-black/40">
        {/* Terminal header bar */}
        <div className="flex items-center gap-2 px-3 py-1.5 border-b border-white/[0.06] bg-white/[0.02]">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
          </div>
          <span className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-[#00C805]/70 ml-2">
            bella@homebeast:~$
          </span>
        </div>

        {/* Log content */}
        <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto p-2 space-y-0.5">
          {lines.length === 0 && (
            <div className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-[#3F3F46]">
              No logs available...
            </div>
          )}
          {lines.map((line, i) => (
            <div
              key={i}
              className={`text-[10px] font-[family-name:var(--font-jetbrains-mono)] leading-relaxed break-all ${
                line.type === 'err' ? 'text-[#FF5000]' : 'text-white/60'
              }`}
            >
              {line.text}
            </div>
          ))}
          {/* Blinking cursor */}
          <span className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-[#00C805] animate-blink">
            ▌
          </span>
        </div>
      </div>
    </GlassPanel>
  );
}
