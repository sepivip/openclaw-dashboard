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
  const [agentName, setAgentName] = useState('agent');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('/api/bella').then(r => r.json()).then(d => setAgentName((d.name || 'agent').toLowerCase())).catch(() => {});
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
      <div className="flex-1 min-h-0 flex flex-col rounded-lg overflow-hidden border border-[#00C805]/10 relative">
        {/* CRT scanline overlay */}
        <div 
          className="absolute inset-0 pointer-events-none z-10 opacity-[0.03]"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0,200,5,0.15) 1px, rgba(0,200,5,0.15) 2px)',
            backgroundSize: '100% 2px',
          }}
        />

        {/* Subtle CRT vignette */}
        <div 
          className="absolute inset-0 pointer-events-none z-10 opacity-30"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.8) 100%)',
          }}
        />

        {/* Terminal header bar */}
        <div className="relative z-20 flex items-center gap-2 px-3 py-1.5 border-b border-[#00C805]/10 bg-[#0a120a]">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
          </div>
          <span className="flex-1 text-center text-[9px] font-mono text-[#00C805]/40">
            {agentName}@homebeast — pm2 logs {agentName}
          </span>
        </div>

        {/* Log content — green on black CRT style */}
        <div 
          ref={scrollRef} 
          className="relative z-20 flex-1 min-h-0 overflow-y-auto p-2.5 space-y-0.5"
          style={{ backgroundColor: '#040d04' }}
        >
          {lines.length === 0 && (
            <div className="text-[10px] font-mono text-[#00C805]/30">
              Waiting for logs...
            </div>
          )}
          {lines.map((line, i) => (
            <div
              key={i}
              className={`text-[10px] font-mono leading-relaxed break-all ${
                line.type === 'err' 
                  ? 'text-[#FF5F57]' 
                  : 'text-[#00C805]/80'
              }`}
              style={{
                textShadow: line.type === 'err' 
                  ? '0 0 4px rgba(255,95,87,0.3)' 
                  : '0 0 4px rgba(0,200,5,0.2)',
              }}
            >
              {line.text}
            </div>
          ))}
          {/* Blinking cursor */}
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-mono text-[#00C805]/50">$</span>
            <span 
              className="text-[10px] font-mono text-[#00C805]"
              style={{ 
                animation: 'blink 1s step-end infinite',
                textShadow: '0 0 6px rgba(0,200,5,0.5)',
              }}
            >
              ▌
            </span>
          </div>
        </div>
      </div>
    </GlassPanel>
  );
}
