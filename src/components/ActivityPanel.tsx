import GlassPanel from './GlassPanel';

const activities = [
  { type: 'MAIN', text: 'LinkedIn profile rewrite started', time: '12m ago', detail: 'Web3 + AI angle' },
  { type: 'SPAWN', text: 'bella-dashboard-enhance completed', time: '18m ago', detail: '6 components built' },
  { type: 'MAIN', text: 'Facebook recovery — support case filed', time: '32m ago', detail: '2 open cases, Meta Verified priority' },
  { type: 'CRON', text: 'Heartbeat — security scan', time: '45m ago', detail: 'No changes, 0 critical' },
  { type: 'SPAWN', text: 'bella-dashboard-scaffold completed', time: '1h ago', detail: 'Next.js + Tailwind' },
  { type: 'MAIN', text: 'Swing bot status check', time: '1h ago', detail: '3 positions, USDC low' },
  { type: 'CRON', text: 'Daily Build Ideas delivered', time: '3h ago', detail: '5 ideas generated' },
  { type: 'MAIN', text: 'Session started', time: '4h ago', detail: 'telegram → main' },
];

const dotColor: Record<string, string> = {
  MAIN: 'bg-purple-400',
  CRON: 'bg-amber-400',
  SPAWN: 'bg-[#00C805]',
};

const textColor: Record<string, string> = {
  MAIN: 'text-purple-400',
  CRON: 'text-amber-400',
  SPAWN: 'text-[#00C805]',
};

export default function ActivityPanel() {
  return (
    <GlassPanel className="h-full overflow-hidden flex flex-col" title="Activity">
      <div className="space-y-0.5 overflow-y-auto flex-1 min-h-0">
        {activities.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-3 py-1.5 px-1"
          >
            <span className={`w-2 h-2 rounded-full ${dotColor[item.type]} shrink-0 mt-1.5`} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-medium uppercase tracking-wide ${textColor[item.type]}`}>
                  {item.type}
                </span>
                <span className="text-xs text-white/60 truncate">{item.text}</span>
              </div>
              <div className="text-[10px] text-[#3F3F46] truncate">{item.detail}</div>
            </div>
            <span className="text-[10px] text-[#3F3F46] shrink-0 mt-0.5">{item.time}</span>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
