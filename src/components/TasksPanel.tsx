'use client';

import { useEffect, useState } from 'react';
import GlassPanel from './GlassPanel';

interface Subtask {
  text: string;
  done: boolean;
}

interface Task {
  id: string;
  title: string;
  status: 'in-progress' | 'waiting' | 'done' | 'failed';
  priority: 'low' | 'medium' | 'high';
  created: string;
  updated: string;
  subtasks: Subtask[];
  icon: string;
}

const statusConfig = {
  'in-progress': { color: '#A78BFA', label: 'IN PROGRESS', pulse: true },
  'waiting': { color: '#FBBF24', label: 'WAITING', pulse: false },
  'done': { color: '#00C805', label: 'DONE', pulse: false },
  'failed': { color: '#EF4444', label: 'FAILED', pulse: false },
};

const priorityColor = {
  high: '#EF4444',
  medium: '#FBBF24',
  low: '#71717A',
};

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

function TaskCard({ task }: { task: Task }) {
  const st = statusConfig[task.status];
  const doneCount = task.subtasks.filter(s => s.done).length;
  const totalCount = task.subtasks.length;
  const progress = totalCount > 0 ? (doneCount / totalCount) * 100 : 0;

  return (
    <div className="group relative bg-white/[0.02] border border-white/[0.05] rounded-lg p-3 hover:bg-white/[0.04] hover:border-white/[0.08] transition-all duration-300">
      {/* Status indicator line */}
      <div
        className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full"
        style={{ backgroundColor: st.color, opacity: 0.6 }}
      />

      {/* Header row */}
      <div className="flex items-start gap-2 ml-2">
        <span className="text-sm shrink-0">{task.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-white/80 truncate">{task.title}</span>
            <span
              className="shrink-0 text-[9px] font-bold tracking-wider px-1.5 py-0.5 rounded-full"
              style={{
                color: st.color,
                backgroundColor: `${st.color}15`,
                border: `1px solid ${st.color}30`,
              }}
            >
              {st.pulse && (
                <span className="inline-block w-1.5 h-1.5 rounded-full mr-1 animate-pulse" style={{ backgroundColor: st.color }} />
              )}
              {st.label}
            </span>
          </div>

          {/* Subtasks progress */}
          {totalCount > 0 && (
            <div className="mt-2">
              <div className="flex items-center gap-2 mb-1">
                <div className="flex-1 h-[3px] bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${progress}%`,
                      backgroundColor: st.color,
                      opacity: 0.7,
                    }}
                  />
                </div>
                <span className="text-[10px] text-white/30 shrink-0">{doneCount}/{totalCount}</span>
              </div>
              <div className="space-y-0.5">
                {task.subtasks.map((sub, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <span className={`text-[10px] ${sub.done ? 'text-white/20' : 'text-white/40'}`}>
                      {sub.done ? '✓' : '○'}
                    </span>
                    <span className={`text-[10px] ${sub.done ? 'text-white/20 line-through' : 'text-white/50'}`}>
                      {sub.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center gap-2 mt-2">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: priorityColor[task.priority] }}
            />
            <span className="text-[9px] text-white/20">{task.priority}</span>
            <span className="text-[9px] text-white/15 ml-auto">{timeAgo(task.updated)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TasksPanel() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const load = () => {
      fetch('/api/tasks')
        .then(r => r.json())
        .then(d => setTasks(d.tasks || []))
        .catch(() => {});
    };
    load();
    const iv = setInterval(load, 10000);
    return () => clearInterval(iv);
  }, []);

  const active = tasks.filter(t => t.status !== 'done');
  const done = tasks.filter(t => t.status === 'done');

  return (
    <GlassPanel className="h-full overflow-hidden flex flex-col" title="⚔️ Active Quests">
      <div className="space-y-2 overflow-y-auto flex-1 min-h-0 pr-1">
        {active.length === 0 && done.length === 0 && (
          <div className="text-xs text-white/20 text-center py-4">No active quests</div>
        )}
        {active.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
        {done.length > 0 && (
          <div className="pt-2 mt-2 border-t border-white/[0.04]">
            <div className="text-[9px] text-white/15 uppercase tracking-wider mb-1">Completed</div>
            {done.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between text-[10px] text-[#3F3F46]">
        <span>{active.length} active · {done.length} done</span>
        {active.some(t => t.priority === 'high') && (
          <span className="text-[#A78BFA]">● quest active</span>
        )}
      </div>
    </GlassPanel>
  );
}
