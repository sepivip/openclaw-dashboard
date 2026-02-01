import { NextResponse } from 'next/server';
import fs from 'fs';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // Read current mood
    let mood = 'idle';
    try {
      mood = fs.readFileSync('E:\\GIT\\bella-face\\state.txt', 'utf-8').trim();
    } catch { mood = 'idle'; }

    // PM2 data for bella
    let status = 'online';
    let uptime = '—';
    let memory = 0;
    let restarts = 0;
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
        memory = Math.round((bella.monit?.memory || 0) / 1024 / 1024);
        restarts = bella.pm2_env?.restart_time || 0;
      }
    } catch {
      status = 'online';
    }

    // Count memory files for WIS stat
    let memoryCount = 0;
    try {
      const files = fs.readdirSync('C:\\Users\\bekaz\\clawd\\memory');
      memoryCount = files.length;
      // Add top-level md files
      const topFiles = fs.readdirSync('C:\\Users\\bekaz\\clawd').filter(f => f.endsWith('.md'));
      memoryCount += topFiles.length;
    } catch { memoryCount = 0; }

    // Days alive (born Jan 24 2026)
    const bornDate = new Date('2026-01-24T03:50:00+04:00');
    const daysAlive = Math.floor((Date.now() - bornDate.getTime()) / 86400000);

    // Trading P/L for LCK stat
    let portfolioPL = 0;
    try {
      const positions = JSON.parse(fs.readFileSync('E:\\GIT\\jupiter-swing-bot\\data\\positions.json', 'utf-8'));
      // Simple: count open positions as luck factor
      const posCount = Object.keys(positions).length;
      portfolioPL = posCount > 0 ? posCount * 2 : 0;
    } catch { portfolioPL = 0; }

    return NextResponse.json({
      mood,
      status,
      uptime,
      memory,
      restarts,
      model: 'claude-opus-4-5',
      session: 'active',
      // RPG stats
      level: daysAlive,
      daysAlive,
      memoryCount,
      portfolioPL,
      xp: restarts * 10 + memoryCount * 20 + daysAlive * 50, // XP formula
    }, {
      headers: { 'Cache-Control': 'no-store' }
    });
  } catch (error) {
    return NextResponse.json({
      mood: 'idle', status: 'unknown', uptime: '—', memory: 0, restarts: 0,
      model: 'claude-opus-4-5', session: 'unknown',
      level: 8, daysAlive: 8, memoryCount: 0, portfolioPL: 0, xp: 0,
    });
  }
}
