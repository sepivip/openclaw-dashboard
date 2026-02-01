import { NextResponse } from 'next/server';
import { MOCK, mockCron } from '@/mock-data';

export async function GET() {
  if (MOCK) {
    return NextResponse.json({ jobs: mockCron });
  }

  const jobs = [
    { name: 'Daily Build Ideas', schedule: '10:30 AM daily', nextRun: 'Tomorrow 10:30 AM', active: true },
    { name: 'EGODNEWS Recap', schedule: '10:00 PM daily', nextRun: 'Today 10:00 PM', active: true },
    { name: 'Security Scan', schedule: 'Every 6h', nextRun: 'In 2h', active: true },
    { name: 'Heartbeat', schedule: 'Every 15min', nextRun: 'In 3min', active: true },
  ];

  return NextResponse.json(
    { jobs },
    { headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate' } }
  );
}
