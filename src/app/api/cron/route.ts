import { NextResponse } from 'next/server';

export async function GET() {
  const cronJobs = [
    { name: 'Daily Build Ideas', schedule: '10:30 AM daily', active: true },
    { name: 'EGODNEWS Recap', schedule: '10:00 PM daily', active: true },
    { name: 'Security Scan', schedule: 'Every 6h', active: true },
    { name: 'Heartbeat', schedule: 'Every 15min', active: true },
  ];

  return NextResponse.json(
    { cronJobs },
    { headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate' } }
  );
}
