import GlassPanel from './GlassPanel';

const cronJobs = [
  { name: 'Daily Build Ideas', schedule: '10:30 AM daily', nextRun: 'Tomorrow 10:30 AM', active: true },
  { name: 'EGODNEWS Recap', schedule: '10:00 PM daily', nextRun: 'Today 10:00 PM', active: true },
  { name: 'Security Scan', schedule: 'Every 6h', nextRun: 'In 2h', active: true },
  { name: 'Heartbeat', schedule: 'Every 15min', nextRun: 'In 3min', active: true },
];

export default function CronPanel() {
  return (
    <GlassPanel className="h-full overflow-hidden flex flex-col" title="Cron Jobs" icon="⏰">
      <div className="space-y-1 overflow-y-auto max-h-[calc(100%-2rem)] scrollbar-thin scrollbar-thumb-white/10">
        {cronJobs.map((job, i) => (
          <div
            key={i}
            className="flex items-center gap-3 py-2 px-2 rounded-lg hover:bg-white/[0.02] transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.6)] animate-pulse shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-mono text-white/70 font-medium truncate">{job.name}</div>
              <div className="text-[10px] font-mono text-white/25">{job.schedule}</div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-[10px] font-mono text-purple-400/60">{job.nextRun}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-white/20">
        <span>{cronJobs.length} scheduled jobs</span>
        <span className="text-green-400/50">All active</span>
      </div>
    </GlassPanel>
  );
}
