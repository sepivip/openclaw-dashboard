import GlassPanel from './GlassPanel';

const activities = [
  { type: 'MAIN', text: 'LinkedIn profile rewrite started', time: '12m ago', detail: 'Web3 + AI angle' },
  { type: 'SPAWN', text: 'bella-dashboard-enhance completed', time: '18m ago', detail: '6 components built' },
  { type: 'MAIN', text: 'Facebook recovery — support case filed', time: '32m ago', detail: '2 open cases, Meta Verified priority' },
  { type: 'CRON', text: 'Heartbeat — security scan', time: '45m ago', detail: 'No changes, 0 critical' },
  { type: 'SPAWN', text: 'bella-dashboard-scaffold completed', time: '1h ago', detail: 'Next.js + Tailwind + Facehash' },
  { type: 'MAIN', text: 'Swing bot status check', time: '1h ago', detail: '3 positions, USDC low' },
  { type: 'CRON', text: 'Daily Build Ideas delivered', time: '3h ago', detail: '5 ideas: SnapSplit, TrailMix, MoodRing, ShipLog, WaitlistIQ' },
  { type: 'MAIN', text: 'Session started', time: '4h ago', detail: 'telegram → main' },
];

const badgeStyles: Record<string, string> = {
  MAIN: 'bg-purple-500/20 text-purple-400 shadow-[0_0_6px_rgba(147,51,234,0.3)]',
  CRON: 'bg-amber-500/20 text-amber-400 shadow-[0_0_6px_rgba(245,158,11,0.3)]',
  SPAWN: 'bg-green-500/20 text-green-400 shadow-[0_0_6px_rgba(34,197,94,0.3)]',
};

export default function ActivityPanel() {
  return (
    <GlassPanel className="h-full overflow-hidden flex flex-col" title="Activity" icon="⚡">
      <div className="space-y-0.5 overflow-y-auto flex-1 scrollbar-thin scrollbar-thumb-white/10">
        {activities.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-3 py-1.5 px-2 rounded-lg hover:bg-white/[0.02] transition-colors"
          >
            <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded mt-0.5 shrink-0 ${badgeStyles[item.type]}`}>
              {item.type}
            </span>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-mono text-white/60 truncate">{item.text}</div>
              <div className="text-[10px] font-mono text-white/20 truncate">{item.detail}</div>
            </div>
            <span className="text-[10px] font-mono text-white/15 shrink-0 mt-0.5">{item.time}</span>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
