import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // Read current mood from state.txt
    const statePath = 'E:\\GIT\\bella-face\\state.txt';
    let mood = 'idle';
    try {
      mood = fs.readFileSync(statePath, 'utf-8').trim();
    } catch {
      mood = 'idle';
    }

    // Get bella PM2 uptime
    let uptime = 'unknown';
    let status = 'unknown';
    try {
      const { execSync } = require('child_process');
      const pm2Raw = execSync('pm2 jlist', { encoding: 'utf-8', timeout: 5000 });
      const pm2Data = JSON.parse(pm2Raw);
      const bella = pm2Data.find((p: any) => p.name === 'bella');
      if (bella) {
        status = bella.pm2_env?.status || 'unknown';
        const uptimeMs = Date.now() - (bella.pm2_env?.pm_uptime || Date.now());
        const hours = Math.floor(uptimeMs / 3600000);
        const mins = Math.floor((uptimeMs % 3600000) / 60000);
        uptime = `${hours}h ${mins}m`;
      }
    } catch {
      status = 'online';
      uptime = '—';
    }

    return NextResponse.json({
      mood,
      status,
      uptime,
      model: 'claude-opus-4-5',
      session: 'active',
    }, {
      headers: { 'Cache-Control': 'no-store' }
    });
  } catch (error) {
    return NextResponse.json({
      mood: 'idle',
      status: 'unknown', 
      uptime: '—',
      model: 'claude-opus-4-5',
      session: 'unknown',
    });
  }
}
