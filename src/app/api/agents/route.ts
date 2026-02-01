import { NextResponse } from 'next/server';
import { execSync } from 'child_process';

export async function GET() {
  try {
    const raw = execSync('pm2 jlist', { encoding: 'utf-8', timeout: 5000 });
    const processes = JSON.parse(raw);

    const agents = processes.map((proc: any) => ({
      name: proc.name,
      status: proc.pm2_env?.status || 'unknown',
      uptime: proc.pm2_env?.pm_uptime || 0,
      memory: proc.monit?.memory || 0,
      cpu: proc.monit?.cpu || 0,
      restarts: proc.pm2_env?.restart_time || 0,
      pid: proc.pid,
    }));

    return NextResponse.json(
      { agents },
      { headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate' } }
    );
  } catch (error) {
    return NextResponse.json(
      {
        agents: [
          { name: 'bella', status: 'unknown', uptime: 0, memory: 0, cpu: 0, restarts: 0, pid: 0 },
          { name: 'prestocks-bot', status: 'unknown', uptime: 0, memory: 0, cpu: 0, restarts: 0, pid: 0 },
        ],
      },
      { headers: { 'Cache-Control': 'no-cache' } }
    );
  }
}
