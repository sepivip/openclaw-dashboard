import GlassPanel from './GlassPanel';

const models = [
  { name: 'Opus', cost: 10.20, pct: 81.6, color: 'bg-purple-500', glow: 'shadow-[0_0_6px_rgba(147,51,234,0.4)]' },
  { name: 'Sonnet', cost: 1.80, pct: 14.4, color: 'bg-blue-500', glow: 'shadow-[0_0_6px_rgba(59,130,246,0.4)]' },
  { name: 'Haiku', cost: 0.50, pct: 4.0, color: 'bg-emerald-500', glow: 'shadow-[0_0_6px_rgba(16,185,129,0.4)]' },
];

export default function CostPanel() {
  return (
    <GlassPanel className="h-full flex flex-col" title="Cost & Usage" icon="💰">
      <div className="flex items-center gap-4 flex-1 min-h-0">
        {/* Cost numbers */}
        <div className="flex items-center gap-3">
          <div className="text-center px-2">
            <div className="text-[9px] font-mono text-white/25 uppercase tracking-wider">Today</div>
            <div className="text-lg font-bold font-mono text-white/80">$0.42</div>
          </div>
          <div className="w-px h-6 bg-white/5" />
          <div className="text-center px-2">
            <div className="text-[9px] font-mono text-white/25 uppercase tracking-wider">Week</div>
            <div className="text-lg font-bold font-mono text-white/60">$3.85</div>
          </div>
          <div className="w-px h-6 bg-white/5" />
          <div className="text-center px-2">
            <div className="text-[9px] font-mono text-white/25 uppercase tracking-wider">Month</div>
            <div className="text-lg font-bold font-mono text-white/50">$12.50</div>
          </div>
          <div className="w-px h-6 bg-white/5" />
          <div className="text-center px-2">
            <div className="text-[9px] font-mono text-white/25 uppercase tracking-wider">Tokens</div>
            <div className="text-lg font-bold font-mono text-purple-400/70">125K</div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-px h-full bg-white/5" />

        {/* Model bars */}
        <div className="flex-1 flex flex-col justify-center gap-1">
          {models.map((m, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-white/35 w-12 shrink-0">{m.name}</span>
              <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                <div
                  className={`h-full ${m.color} rounded-full ${m.glow} opacity-60`}
                  style={{ width: `${m.pct}%` }}
                />
              </div>
              <span className="text-[10px] font-mono text-white/30 w-12 text-right shrink-0">${m.cost.toFixed(2)}</span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="w-px h-full bg-white/5" />

        {/* Extra stats */}
        <div className="flex items-center gap-3 text-[10px] font-mono text-white/25">
          <span>🪙 125K tokens today</span>
          <span>·</span>
          <span>Avg 18K/req</span>
          <span>·</span>
          <span>42 requests</span>
        </div>
      </div>
    </GlassPanel>
  );
}
