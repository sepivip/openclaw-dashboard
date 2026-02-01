import Header from '@/components/Header';
import BellaCard from '@/components/BellaCard';
import ActivityPanel from '@/components/ActivityPanel';
import AgentsPanel from '@/components/AgentsPanel';
import TradingPanel from '@/components/TradingPanel';
import MemoriesPanel from '@/components/MemoriesPanel';
import SecurityPanel from '@/components/SecurityPanel';
import CronPanel from '@/components/CronPanel';
import CostPanel from '@/components/CostPanel';
import TerminalFeed from '@/components/TerminalFeed';
import AchievementsPanel from '@/components/AchievementsPanel';
import UptimeClock from '@/components/UptimeClock';

export default function Home() {
  return (
    <div className="relative z-10 h-screen max-h-screen flex flex-col overflow-hidden">
      <Header />
      
      <main className="flex-1 min-h-0 p-3 gap-3 grid grid-cols-4 grid-rows-[1.2fr_1fr_0.6fr] overflow-hidden">
        {/* Row 1: Bella Card + Trading + Activity (2col) */}
        <div className="min-h-0 overflow-hidden"><BellaCard /></div>
        <div className="min-h-0 overflow-hidden"><TradingPanel /></div>
        <div className="col-span-2 min-h-0 overflow-hidden"><ActivityPanel /></div>

        {/* Row 2: Terminal + Achievements + Cron + Memories */}
        <div className="min-h-0 overflow-hidden"><TerminalFeed /></div>
        <div className="min-h-0 overflow-hidden"><AchievementsPanel /></div>
        <div className="min-h-0 overflow-hidden"><CronPanel /></div>
        <div className="min-h-0 overflow-hidden"><MemoriesPanel /></div>

        {/* Row 3: Cost+Uptime (2col) + Agents + Security */}
        <div className="col-span-2 min-h-0 overflow-hidden">
          <div className="h-full bg-white/[0.03] border border-white/[0.06] rounded-xl p-5 flex flex-col">
            <div className="mb-3 pb-2 border-b border-white/[0.06] flex items-center justify-between">
              <h2 className="text-sm font-medium text-white/40 uppercase tracking-wide">Cost & Usage</h2>
              <UptimeClock />
            </div>
            <CostPanelInner />
          </div>
        </div>
        <div className="min-h-0 overflow-hidden"><AgentsPanel /></div>
        <div className="min-h-0 overflow-hidden"><SecurityPanel /></div>
      </main>
    </div>
  );
}

/* Cost panel content without its own GlassPanel wrapper */
const models = [
  { name: 'Opus', cost: 10.20, pct: 81.6, color: 'bg-purple-500' },
  { name: 'Sonnet', cost: 1.80, pct: 14.4, color: 'bg-blue-500' },
  { name: 'Haiku', cost: 0.50, pct: 4.0, color: 'bg-emerald-500' },
];

function CostPanelInner() {
  return (
    <div className="flex items-center gap-4 flex-1 min-h-0">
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
      <div className="w-px h-full bg-white/[0.06]" />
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
      <div className="w-px h-full bg-white/[0.06]" />
      <div className="flex items-center gap-3 text-[10px] text-[#3F3F46]">
        <span>125K tokens today</span>
        <span className="text-white/10">&middot;</span>
        <span>Avg 18K/req</span>
        <span className="text-white/10">&middot;</span>
        <span>42 requests</span>
      </div>
    </div>
  );
}
