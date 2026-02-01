import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const { action, target } = await request.json();
    const { execSync } = require('child_process');
    
    const allowedTargets = ['bella', 'prestocks-bot', 'bella-face'];
    const allowedActions = ['start', 'stop', 'restart'];
    
    if (!allowedTargets.includes(target)) {
      return NextResponse.json({ error: 'Invalid target' }, { status: 400 });
    }
    if (!allowedActions.includes(action)) {
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }

    // Don't actually stop bella from the dashboard (it would kill the gateway)
    if (target === 'bella' && action === 'stop') {
      return NextResponse.json({ error: 'Cannot stop Bella from dashboard — use PM2 directly' }, { status: 403 });
    }

    const output = execSync(`pm2 ${action} ${target}`, { encoding: 'utf-8', timeout: 10000 });
    
    return NextResponse.json({ 
      success: true, 
      action, 
      target, 
      message: `${target} ${action}ed successfully`,
      output: output.trim()
    });
  } catch (error: any) {
    return NextResponse.json({ 
      error: error?.message || 'Command failed' 
    }, { status: 500 });
  }
}
