import GlassPanel from './GlassPanel';

const models = [
  { name: 'Opus', cost: 10.20, pct: 81.6, color: 'bg-purple-500' },
  { name: 'Sonnet', cost: 1.80, pct: 14.4, color: 'bg-blue-500' },
  { name: 'Haiku', cost: 0.50, pct: 4.0, color: 'bg-emerald-500' },
];

export default function CostPanel() {
  return (
    <GlassPanel className="h-full flex flex-col" title="Cost & Usage">
      <div className="flex items-center gap-4 flex-1 min-h-0">
        {/* Cost numbers */}
        <div className="flex items-center gap-4">
          <div className="text-center">
            <div className="text-[9px] text-[#3F3F46] uppercase tracking-wider">Today</div>
            <div className="text-lg font-bold font-[family-name:var(--font-jetbrains-mono)] text-white">$0.42</div>
          </div>
          <div className="w-px h-6 bg-white/[0.06]" />
          <div className="text-center">
            <div className="text-[9px] text-[#3F3F46] uppercase tracking-wider">Week</div>
            <div className="text-lg font-bold font-[family-name:var(--font-jetbrains-mono)] text-white/70">$3.85</div>
          </div>
          <div className="w-px h-6 bg-white/[0.06]" />
          <div className="text-center">
            <div className="text-[9px] text-[#3F3F46] uppercase tracking-wider">Month</div>
            <div className="text-lg font-bold font-[family-name:var(--font-jetbrains-mono)] text-white/60">$12.50</div>
          </div>
          <div className="w-px h-6 bg-white/[0.06]" />
          <div className="text-center">
            <div className="text-[9px] text-[#3F3F46] uppercase tracking-wider">Tokens</div>
            <div className="text-lg font-bold font-[family-name:var(--font-jetbrains-mono)] text-[#00C805]">125K</div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-px h-full bg-white/[0.06]" />

        {/* Model bars */}
        <div className="flex-1 flex flex-col justify-center gap-1.5">
          {models.map((m, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-[10px] text-[#71717A] w-12 shrink-0">{m.name}</span>
              <div className="flex-1 h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                <div
                  className={`h-full ${m.color} rounded-full opacity-70`}
                  style={{ width: `${m.pct}%` }}
                />
              </div>
              <span className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-[#3F3F46] w-12 text-right shrink-0">${m.cost.toFixed(2)}</span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="w-px h-full bg-white/[0.06]" />

        {/* Extra stats */}
        <div className="flex items-center gap-3 text-[10px] text-[#3F3F46]">
          <span>125K tokens today</span>
          <span className="text-white/10">&middot;</span>
          <span>Avg 18K/req</span>
          <span className="text-white/10">&middot;</span>
          <span>42 requests</span>
        </div>
      </div>
    </GlassPanel>
  );
}
