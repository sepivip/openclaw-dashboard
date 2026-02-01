import { NextResponse } from 'next/server';
import { MOCK, mockSecurity } from '@/mock-data';
import fs from 'fs';
import { SECURITY_STATE_PATH } from '@/config';

export async function GET() {
  if (MOCK) return NextResponse.json(mockSecurity);
  try {
    const raw = fs.readFileSync(SECURITY_STATE_PATH, 'utf-8');
    const data = JSON.parse(raw);

    return NextResponse.json(
      data,
      { headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate' } }
    );
  } catch {
    return NextResponse.json(
      {
        lastRun: null,
        result: 'unknown',
        warnings: [],
        firewalls: 'unknown',
        notes: 'Security state file not found',
      },
      { headers: { 'Cache-Control': 'no-cache' } }
    );
  }
}
