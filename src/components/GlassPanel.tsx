import React from 'react';

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  icon?: string;
}

export default function GlassPanel({ children, className = '', title }: GlassPanelProps) {
  return (
    <div className={`bg-white/[0.03] border border-white/[0.06] rounded-xl p-5 ${className}`}>
      {title && (
        <div className="mb-3 pb-2 border-b border-white/[0.06]">
          <h2 className="text-sm font-medium text-white/40 uppercase tracking-wide">{title}</h2>
        </div>
      )}
      {children}
    </div>
  );
}
