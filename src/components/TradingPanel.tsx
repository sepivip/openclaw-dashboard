'use client';

import { useEffect, useState } from 'react';
import GlassPanel from './GlassPanel';

interface Position {
  token: string;
  entryPrice: number;
  amount: number;
  symbol: string;
  timestamp?: number;
}

interface TradingData {
  positions: Position[];
  trades: any[];
  walletAddress: string;
}

const sparklines = [
  'M0,4 L4,3 L8,5 L12,4 L16,6 L20,5 L24,7 L28,8 L32,7 L36,9',
  'M0,10 L4,9 L8,8 L12,7 L16,6 L20,7 L24,5 L28,4 L32,3 L36,2',
  'M0,3 L4,4 L8,3 L12,5 L16,6 L20,5 L24,7 L28,8 L32,9 L36,10',
  'M0,5 L4,6 L8,4 L12,3 L16,5 L20,7 L24,6 L28,8 L32,7 L36,5',
];

export default function TradingPanel() {
  const [data, setData] = useState<TradingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/trading')
      .then(res => res.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(() => { setError(true); setLoading(false); });
  }, []);

  if (loading) {
    return (
      <GlassPanel className="h-full" title="Portfolio">
        <div className="space-y-3">
          <div className="h-10 bg-white/[0.03] rounded" />
          <div className="h-6 bg-white/[0.03] rounded" />
          <div className="h-6 bg-white/[0.03] rounded" />
        </div>
      </GlassPanel>
    );
  }

  if (error || !data) {
    return (
      <GlassPanel className="h-full" title="Portfolio">
        <div className="text-[#FF5000] text-xs">Error loading trading data</div>
      </GlassPanel>
    );
  }

  const positions = data.positions;
  const portfolioValue = positions.reduce((acc, p) => acc + p.entryPrice * p.amount, 0);
  const dailyChange = -1.3;
  const walletShort = data.walletAddress
    ? `${data.walletAddress.slice(0, 6)}...${data.walletAddress.slice(-4)}`
    : '';

  return (
    <GlassPanel className="h-full flex flex-col" title="Portfolio">
      {/* Portfolio value */}
      <div className="mb-4">
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold font-[family-name:var(--font-jetbrains-mono)] text-white">
            ${portfolioValue.toFixed(2)}
          </span>
          <span className={`text-sm font-[family-name:var(--font-jetbrains-mono)] ${dailyChange >= 0 ? 'text-[#00C805]' : 'text-[#FF5000]'}`}>
            {dailyChange >= 0 ? '▲' : '▼'} {Math.abs(dailyChange)}% today
          </span>
        </div>
      </div>

      {/* Positions */}
      <div className="flex-1 overflow-y-auto min-h-0">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-[#3F3F46] border-b border-white/[0.06]">
              <th className="text-left py-2 font-normal">Token</th>
              <th className="text-center py-2 font-normal">Trend</th>
              <th className="text-right py-2 font-normal">Price</th>
              <th className="text-right py-2 font-normal">P/L</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((pos, i) => {
              const value = pos.entryPrice * pos.amount;
              const pl = (Math.random() - 0.5) * 10;
              const spark = sparklines[i % sparklines.length];
              return (
                <tr key={i} className="border-b border-white/[0.03]">
                  <td className="py-2.5 text-white/70 font-medium">{pos.symbol}</td>
                  <td className="py-2.5">
                    <svg width="40" height="14" viewBox="0 0 40 14" className="mx-auto">
                      <path
                        d={spark}
                        fill="none"
                        stroke={pl >= 0 ? '#00C805' : '#FF5000'}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity="0.7"
                      />
                    </svg>
                  </td>
                  <td className="py-2.5 text-[#71717A] text-right font-[family-name:var(--font-jetbrains-mono)]">
                    ${pos.entryPrice.toFixed(2)}
                  </td>
                  <td className={`py-2.5 text-right font-[family-name:var(--font-jetbrains-mono)] font-medium ${pl >= 0 ? 'text-[#00C805]' : 'text-[#FF5000]'}`}>
                    {pl >= 0 ? '+' : ''}{pl.toFixed(2)}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Wallet */}
      <div className="mt-3 text-[11px] font-[family-name:var(--font-jetbrains-mono)] text-[#3F3F46]">
        {walletShort}
      </div>
    </GlassPanel>
  );
}
