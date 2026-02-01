import Header from '@/components/Header';
import BellaCard from '@/components/BellaCard';
import ActivityPanel from '@/components/ActivityPanel';
import TradingPanel from '@/components/TradingPanel';
import MemoriesPanel from '@/components/MemoriesPanel';
import SecurityPanel from '@/components/SecurityPanel';
import CronPanel from '@/components/CronPanel';
import CostPanel from '@/components/CostPanel';
import TerminalFeed from '@/components/TerminalFeed';
import AchievementsPanel from '@/components/AchievementsPanel';
import TasksPanel from '@/components/TasksPanel';
import UptimeClock from '@/components/UptimeClock';

export default function Home() {
  return (
    <div className="relative z-10 h-screen max-h-screen flex flex-col overflow-hidden">
      <Header />
      
      <main className="flex-1 min-h-0 p-3 gap-3 grid grid-cols-4 grid-rows-[1.2fr_1fr_0.6fr] overflow-hidden">
        {/* Row 1: Bella + Achievements + Portfolio + Terminal */}
        <div className="min-h-0 overflow-hidden"><BellaCard /></div>
        <div className="min-h-0 overflow-hidden"><AchievementsPanel /></div>
        <div className="min-h-0 overflow-hidden"><TradingPanel /></div>
        <div className="min-h-0 overflow-hidden"><TerminalFeed /></div>

        {/* Row 2: Activity (2col) + Tasks + Memories */}
        <div className="col-span-2 min-h-0 overflow-hidden"><ActivityPanel /></div>
        <div className="min-h-0 overflow-hidden"><TasksPanel /></div>
        <div className="min-h-0 overflow-hidden"><MemoriesPanel /></div>

        {/* Row 3: Cost+Uptime (2col) + Cron + Security */}
        <div className="col-span-2 min-h-0 overflow-hidden">
          <div className="h-full bg-white/[0.03] border border-white/[0.06] rounded-xl p-5 flex flex-col">
            <div className="mb-3 pb-2 border-b border-white/[0.06] flex items-center justify-between">
              <h2 className="text-sm font-medium text-white/40 uppercase tracking-wide">💰 Cost & Usage</h2>
              <UptimeClock />
            </div>
            <CostPanel />
          </div>
        </div>
        <div className="min-h-0 overflow-hidden"><CronPanel /></div>
        <div className="min-h-0 overflow-hidden"><SecurityPanel /></div>
      </main>
    </div>
  );
}
