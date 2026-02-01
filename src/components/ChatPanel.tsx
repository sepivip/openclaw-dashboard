'use client';

import dynamic from 'next/dynamic';
import GlassPanel from './GlassPanel';

const Facehash = dynamic(() => import('facehash').then(mod => mod.Facehash), { 
  ssr: false,
  loading: () => <div className="w-20 h-20 rounded-full bg-purple-500/20 animate-pulse" />
});

const messages = [
  { role: 'system', text: '[session started]', time: '14:22' },
  { role: 'user', text: 'bella, check if there are any new emails', time: '14:23' },
  { role: 'bella', text: 'Checking inbox... Found 3 new emails. One from Vercel about deployment limits, one newsletter, and a calendar invite for tomorrow at 2pm.', time: '14:23' },
  { role: 'user', text: 'accept the calendar invite', time: '14:24' },
  { role: 'bella', text: 'Done ✓ Accepted: "Project Sync" tomorrow at 2:00 PM. I\'ve added a reminder 15 minutes before.', time: '14:24' },
  { role: 'user', text: 'how are the markets looking?', time: '14:26' },
  { role: 'bella', text: 'Mixed signals. ANTHROPIC down 2.4% at $390, but OPENAI recovering nicely at $1040 (+2.2%). KALSHI taking a hit at -6.2%. Want me to adjust any positions?', time: '14:26' },
  { role: 'system', text: '[heartbeat: all systems nominal]', time: '14:30' },
];

export default function ChatPanel() {
  return (
    <GlassPanel className="flex flex-col h-full" title="Chat" icon="💬">
      {/* Avatar */}
      <div className="flex items-center gap-4 mb-4 p-3 bg-purple-500/5 rounded-xl border border-purple-500/10">
        <div className="relative">
          <Facehash 
            name="Bella" 
            size={80} 
            intensity3d="dramatic"
            colors={["#9333ea", "#7c3aed", "#6d28d9"]}
          />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-[#0a0a0f] shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
        </div>
        <div>
          <div className="text-white font-mono font-semibold text-sm">Bella</div>
          <div className="text-green-400 text-xs font-mono flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
            online · opus
          </div>
          <div className="text-white/30 text-xs font-mono mt-0.5">session: 16h 42m</div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-2 mb-3 scrollbar-thin scrollbar-thumb-white/10">
        {messages.map((msg, i) => (
          <div key={i} className="group">
            {msg.role === 'system' ? (
              <div className="text-center text-white/20 text-xs font-mono py-1">
                {msg.text}
              </div>
            ) : (
              <div className="flex gap-2 text-xs font-mono">
                <span className="text-white/20 shrink-0">{msg.time}</span>
                <span className={`shrink-0 ${
                  msg.role === 'bella' ? 'text-purple-400' : 'text-blue-400'
                }`}>
                  {msg.role === 'bella' ? 'bella›' : 'you›'}
                </span>
                <span className={`${
                  msg.role === 'bella' ? 'text-white/70' : 'text-white/50'
                }`}>
                  {msg.text}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 p-2 bg-white/[0.03] rounded-xl border border-white/5">
        <span className="text-purple-400 text-xs font-mono pl-1">›</span>
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 bg-transparent text-white/70 text-xs font-mono placeholder:text-white/20 focus:outline-none"
          readOnly
        />
        <button className="text-xs text-purple-400/50 hover:text-purple-400 font-mono px-2 py-1 rounded-lg hover:bg-purple-500/10 transition-colors">
          send
        </button>
      </div>
    </GlassPanel>
  );
}
