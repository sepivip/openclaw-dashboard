'use client';

import { useEffect, useState } from 'react';
import GlassPanel from './GlassPanel';

interface CronJob {
  name: string;
  schedule: string;
  nextRun: string;
  active: boolean;
}

export default function CronPanel() {
  const [jobs, setJobs] = useState<CronJob[]>([]);

  useEffect(() => {
    fetch('/api/cron')
      .then(r => r.json())
      .then(d => setJobs(d.jobs || []))
      .catch(() => {});
  }, []);

  return (
    <GlassPanel className="h-full overflow-hidden flex flex-col" title="Cron Jobs">
      <div className="space-y-1 overflow-y-auto flex-1 min-h-0">
        {jobs.map((job, i) => (
          <div key={i} className="flex items-center gap-3 py-2 px-1">
            <span className="w-2 h-2 rounded-full bg-[#00C805] shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-xs text-white/70 font-medium truncate">{job.name}</div>
              <div className="text-[10px] text-[#3F3F46]">{job.schedule}</div>
            </div>
            <div className="text-[10px] text-[#71717A] shrink-0">{job.nextRun}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-[10px] text-[#3F3F46]">
        <span>{jobs.length} scheduled</span>
        <span className="text-[#00C805]">All active</span>
      </div>
    </GlassPanel>
  );
}
