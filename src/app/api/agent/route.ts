import { NextResponse } from 'next/server';
import { MOCK, mockAgent } from '@/mock-data';
import fs from 'fs';
import { execSync } from 'child_process';
import {
  AGENT_BIRTH,
  AGENT_FACE_STATE,
  WORKSPACE_DIR,
  MEMORY_DIR,
  POSITIONS_PATH,
  PM2_AGENT_NAME,
  AGENT_NAME,
  AGENT_EMOJI,
} from '@/config';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (MOCK) return NextResponse.json(mockAgent);
  try {
    // Read current mood
    let mood = 'idle';
    try {
      mood = fs.readFileSync(AGENT_FACE_STATE, 'utf-8').trim();
    } catch { mood = 'idle'; }

    // PM2 data
    let status = 'online';
    let uptime = '—';
    let memory = 0;
    let restarts = 0;
    try {
      const pm2Raw = execSync('pm2 jlist', { encoding: 'utf-8', timeout: 5000 });
      const pm2Data = JSON.parse(pm2Raw);
      const agent = pm2Data.find((p: any) => p.name === PM2_AGENT_NAME);
      if (agent) {
        status = agent.pm2_env?.status || 'unknown';
        const uptimeMs = Date.now() - (agent.pm2_env?.pm_uptime || Date.now());
        const hours = Math.floor(uptimeMs / 3600000);
        const mins = Math.floor((uptimeMs % 3600000) / 60000);
        uptime = `${hours}h ${mins}m`;
        memory = Math.round((agent.monit?.memory || 0) / 1024 / 1024);
        restarts = agent.pm2_env?.restart_time || 0;
      }
    } catch {
      status = 'online';
    }

    // Count memory files for WIS stat
    let memoryCount = 0;
    try {
      const files = fs.readdirSync(MEMORY_DIR);
      memoryCount = files.length;
      const topFiles = fs.readdirSync(WORKSPACE_DIR).filter(f => f.endsWith('.md'));
      memoryCount += topFiles.length;
    } catch { memoryCount = 0; }

    // Days alive
    const daysAlive = Math.floor((Date.now() - AGENT_BIRTH.getTime()) / 86400000);

    // Trading P/L for LCK stat
    let portfolioPL = 0;
    try {
      const positions = JSON.parse(fs.readFileSync(POSITIONS_PATH, 'utf-8'));
      const posCount = Object.keys(positions).length;
      portfolioPL = posCount > 0 ? posCount * 2 : 0;
    } catch { portfolioPL = 0; }

    return NextResponse.json({
      name: AGENT_NAME,
      emoji: AGENT_EMOJI,
      mood,
      status,
      uptime,
      memory,
      restarts,
      model: 'claude-opus-4-5',
      session: 'active',
      level: daysAlive,
      daysAlive,
      memoryCount,
      portfolioPL,
      xp: restarts * 10 + memoryCount * 20 + daysAlive * 50,
      birth: AGENT_BIRTH.toISOString(),
    }, {
      headers: { 'Cache-Control': 'no-store' }
    });
  } catch {
    return NextResponse.json({
      name: AGENT_NAME,
      emoji: AGENT_EMOJI,
      mood: 'idle', status: 'unknown', uptime: '—', memory: 0, restarts: 0,
      model: 'claude-opus-4-5', session: 'unknown',
      level: 8, daysAlive: 8, memoryCount: 0, portfolioPL: 0, xp: 0,
    });
  }
}
