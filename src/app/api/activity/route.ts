import { NextResponse } from 'next/server';
import { MOCK, mockActivities } from '@/mock-data';

export const dynamic = 'force-dynamic';

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export async function GET() {
  if (MOCK) {
    const activities = mockActivities.map(a => ({
      type: a.type,
      text: a.text,
      detail: a.detail,
      time: timeAgo(a.time),
    }));
    return NextResponse.json({ activities });
  }

  // Real mode: return recent session activity from logs
  // For now return hardcoded real activities (same as before)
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
  return NextResponse.json({ activities });
}
