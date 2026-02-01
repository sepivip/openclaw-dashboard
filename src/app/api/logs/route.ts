import { NextResponse } from 'next/server';
import { MOCK, mockLogs } from '@/mock-data';
import { execSync } from 'child_process';
import { PM2_AGENT_NAME } from '@/config';

interface LogLine {
  text: string;
  type: 'out' | 'err';
  timestamp: string;
}

function stripAnsi(str: string): string {
  return str.replace(/\x1B\[[0-9;]*[a-zA-Z]/g, '').replace(/\x1B\].*?\x07/g, '');
}

export async function GET() {
  if (MOCK) {
    const lines = mockLogs.logs.map(l => ({
      text: `[${l.source}] ${l.msg}`,
      type: 'out' as const,
      timestamp: l.ts,
    }));
    return NextResponse.json({ lines });
  }
  try {
    const raw = execSync(`pm2 logs ${PM2_AGENT_NAME} --lines 15 --nostream 2>&1`, {
      encoding: 'utf-8',
      timeout: 5000,
    });

    const lines: LogLine[] = raw
      .split('\n')
      .filter(l => l.trim().length > 0)
      .map(line => {
        const clean = stripAnsi(line).trim();
        const isErr = line.includes('|err|') || line.includes('stderr') || line.includes('Error') || line.includes('error');
        const tsMatch = clean.match(/^(\d{4}-\d{2}-\d{2}T[\d:.]+)/);
        return {
          text: clean,
          type: (isErr ? 'err' : 'out') as 'out' | 'err',
          timestamp: tsMatch ? tsMatch[1] : new Date().toISOString(),
        };
      });

    return NextResponse.json({ lines });
  } catch {
    return NextResponse.json({ lines: [] });
  }
}
