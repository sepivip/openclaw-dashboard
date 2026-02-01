'use client';

export default function BellaWidget() {
  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Pulsing purple ring */}
      <div className="absolute -inset-2 rounded-full bg-purple-500/15 animate-ping" />
      <div className="absolute -inset-3 rounded-full bg-purple-500/10 animate-pulse" />
      
      {/* Main circle */}
      <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-purple-500/90 to-purple-800/90 backdrop-blur-xl border-2 border-purple-400/40 shadow-[0_0_30px_rgba(147,51,234,0.5)] flex items-center justify-center cursor-pointer hover:shadow-[0_0_40px_rgba(147,51,234,0.7)] hover:scale-105 transition-all duration-300">
        {/* Face */}
        <svg width="40" height="40" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="12" fill="url(#bellaGrad)" opacity="0.9" />
          <circle cx="10" cy="11" r="2" fill="white" opacity="0.9" />
          <circle cx="18" cy="11" r="2" fill="white" opacity="0.9" />
          <circle cx="10.5" cy="11" r="0.8" fill="#1a1a2e" />
          <circle cx="18.5" cy="11" r="0.8" fill="#1a1a2e" />
          <path d="M9 17 Q14 21 19 17" stroke="white" strokeWidth="1.5" fill="none" opacity="0.8" strokeLinecap="round" />
          <defs>
            <linearGradient id="bellaGrad" x1="2" y1="2" x2="26" y2="26">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#6d28d9" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Online status dot */}
        <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-green-500 border-2 border-[#0a0a0f] shadow-[0_0_10px_rgba(34,197,94,0.6)] animate-pulse" />
      </div>

      {/* Label */}
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-purple-400/60 whitespace-nowrap">
        bella online
      </div>
    </div>
  );
}
