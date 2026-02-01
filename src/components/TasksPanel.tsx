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
  'in-progress': { color: '#A78BFA', bg: 'rgba(167,139,250,0.08)', border: 'rgba(167,139,250,0.15)', glow: 'rgba(167,139,250,0.06)', label: 'ACTIVE', icon: '▶' },
  'waiting': { color: '#FBBF24', bg: 'rgba(251,191,36,0.06)', border: 'rgba(251,191,36,0.12)', glow: 'rgba(251,191,36,0.04)', label: 'HOLD', icon: '⏸' },
  'done': { color: '#34D399', bg: 'rgba(52,211,153,0.06)', border: 'rgba(52,211,153,0.10)', glow: 'rgba(52,211,153,0.04)', label: 'DONE', icon: '✓' },
  'failed': { color: '#F87171', bg: 'rgba(248,113,113,0.06)', border: 'rgba(248,113,113,0.12)', glow: 'rgba(248,113,113,0.04)', label: 'FAIL', icon: '✕' },
};

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'now';
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  const days = Math.floor(hrs / 24);
  return `${days}d`;
}

function TaskCard({ task, compact = false }: { task: Task; compact?: boolean }) {
  const st = statusConfig[task.status];
  const doneCount = task.subtasks.filter(s => s.done).length;
  const totalCount = task.subtasks.length;
  const progress = totalCount > 0 ? (doneCount / totalCount) * 100 : task.status === 'done' ? 100 : 0;

  return (
    <div
      className="group relative rounded-lg overflow-hidden transition-all duration-300 hover:scale-[1.01]"
      style={{
        background: st.bg,
        border: `1px solid ${st.border}`,
        boxShadow: `0 0 20px ${st.glow}, inset 0 1px 0 rgba(255,255,255,0.03)`,
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{ background: `linear-gradient(90deg, transparent, ${st.color}40, transparent)` }}
      />

      <div className={`${compact ? 'p-2.5' : 'p-3'}`}>
        {/* Header */}
        <div className="flex items-center gap-2.5">
          <span className={`${compact ? 'text-xs' : 'text-sm'} shrink-0`}>{task.icon}</span>
          <span className={`${compact ? 'text-[11px]' : 'text-xs'} font-semibold text-white/85 truncate flex-1`}>
            {task.title}
          </span>
          <div
            className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[8px] font-bold tracking-widest shrink-0"
            style={{
              color: st.color,
              background: `${st.color}12`,
              border: `1px solid ${st.color}25`,
            }}
          >
            {task.status === 'in-progress' && (
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60" style={{ backgroundColor: st.color }} />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5" style={{ backgroundColor: st.color }} />
              </span>
            )}
            {task.status !== 'in-progress' && (
              <span className="text-[7px]">{st.icon}</span>
            )}
            {st.label}
          </div>
        </div>

        {/* Progress bar */}
        {totalCount > 0 && !compact && (
          <div className="mt-2.5 mb-1.5">
            <div className="flex items-center gap-2">
              <div className="flex-1 h-[3px] bg-white/[0.04] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{
                    width: `${progress}%`,
                    background: `linear-gradient(90deg, ${st.color}90, ${st.color})`,
                    boxShadow: `0 0 8px ${st.color}40`,
                  }}
                />
              </div>
              <span className="text-[9px] font-mono tabular-nums" style={{ color: `${st.color}90` }}>
                {doneCount}/{totalCount}
              </span>
            </div>
          </div>
        )}

        {/* Subtasks */}
        {!compact && task.subtasks.length > 0 && (
          <div className="mt-1.5 space-y-[3px] ml-0.5">
            {task.subtasks.map((sub, i) => (
              <div key={i} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-[3px] flex items-center justify-center shrink-0 text-[7px]"
                  style={{
                    border: `1px solid ${sub.done ? st.color + '50' : 'rgba(255,255,255,0.08)'}`,
                    backgroundColor: sub.done ? st.color + '15' : 'transparent',
                    color: sub.done ? st.color : 'transparent',
                  }}
                >
                  {sub.done && '✓'}
                </div>
                <span className={`text-[10px] leading-tight ${sub.done ? 'text-white/25 line-through decoration-white/15' : 'text-white/50'}`}>
                  {sub.text}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1.5">
            {['high', 'medium', 'low'].map((p, i) => (
              <div
                key={p}
                className="w-1 h-1 rounded-full"
                style={{
                  backgroundColor: i < (['high', 'medium', 'low'].indexOf(task.priority) + 1 <= i + 1 ? 0 : 3)
                    ? 'rgba(255,255,255,0.08)'
                    : task.priority === 'high' ? '#F87171' : task.priority === 'medium' ? '#FBBF24' : '#71717A',
                  opacity: ['high', 'medium', 'low'].indexOf(task.priority) <= i ? 0.3 : 1,
                }}
              />
            ))}
            <span className="text-[8px] text-white/15 uppercase tracking-wider ml-0.5">{task.priority}</span>
          </div>
          <span className="text-[9px] font-mono text-white/15">{timeAgo(task.updated)}</span>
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
      <div className="space-y-2 overflow-y-auto flex-1 min-h-0 pr-0.5">
        {active.length === 0 && done.length === 0 && (
          <div className="flex flex-col items-center justify-center py-6 text-white/15">
            <span className="text-2xl mb-2">🏰</span>
            <span className="text-[10px] tracking-wider uppercase">No active quests</span>
          </div>
        )}
        {active.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
        {done.length > 0 && (
          <div className="pt-2 mt-1">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
              <span className="text-[8px] text-white/15 uppercase tracking-[0.2em] font-medium">Completed</span>
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
            </div>
            {done.map(task => (
              <TaskCard key={task.id} task={task} compact />
            ))}
          </div>
        )}
      </div>

      {/* Footer stats */}
      <div className="mt-3 pt-2 border-t border-white/[0.04] flex items-center justify-between">
        <div className="flex items-center gap-3">
          {active.length > 0 && (
            <span className="text-[9px] text-white/25">
              <span className="font-mono" style={{ color: '#A78BFA' }}>{active.length}</span> active
            </span>
          )}
          {done.length > 0 && (
            <span className="text-[9px] text-white/25">
              <span className="font-mono" style={{ color: '#34D399' }}>{done.length}</span> done
            </span>
          )}
        </div>
        {active.some(t => t.status === 'in-progress') && (
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A78BFA] opacity-40" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#A78BFA]" />
            </span>
            <span className="text-[8px] text-[#A78BFA]/60 tracking-wider uppercase">Working</span>
          </div>
        )}
      </div>
    </GlassPanel>
  );
}
