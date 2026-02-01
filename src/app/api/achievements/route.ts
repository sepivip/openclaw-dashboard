import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

interface Achievement {
  id: string;
  name: string;
  emoji: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
}

const BELLA_BIRTH = new Date('2026-01-24T03:50:00+04:00');

export async function GET() {
  const achievements: Achievement[] = [];

  // Always unlocked: Born
  achievements.push({
    id: 'born',
    name: 'Born',
    emoji: '🌟',
    description: 'Bella came into existence',
    unlocked: true,
    unlockedAt: '2026-01-24',
  });

  // First Trade — check trades.json for any sell
  try {
    const tradesPath = path.join('E:', 'GIT', 'jupiter-swing-bot', 'data', 'trades.json');
    const trades = JSON.parse(fs.readFileSync(tradesPath, 'utf-8'));
    const hasSell = Array.isArray(trades) && trades.some((t: any) => t.side === 'sell' || t.type === 'sell' || t.action === 'sell');
    achievements.push({
      id: 'first-trade',
      name: 'First Trade',
      emoji: '🏆',
      description: 'Executed the first sell trade',
      unlocked: hasSell,
      unlockedAt: hasSell ? trades.find((t: any) => t.side === 'sell' || t.type === 'sell' || t.action === 'sell')?.timestamp : undefined,
    });
  } catch {
    achievements.push({
      id: 'first-trade',
      name: 'First Trade',
      emoji: '🏆',
      description: 'Execute a sell trade',
      unlocked: false,
    });
  }

  // In Profit — check positions.json
  try {
    const posPath = path.join('E:', 'GIT', 'jupiter-swing-bot', 'data', 'positions.json');
    const positions = JSON.parse(fs.readFileSync(posPath, 'utf-8'));
    const inProfit = Array.isArray(positions) && positions.some((p: any) => (p.pl || p.pnl || p.profit || 0) > 0);
    achievements.push({
      id: 'in-profit',
      name: 'In Profit',
      emoji: '📈',
      description: 'Have a position with positive P/L',
      unlocked: inProfit,
    });
  } catch {
    achievements.push({
      id: 'in-profit',
      name: 'In Profit',
      emoji: '📈',
      description: 'Have a position with positive P/L',
      unlocked: false,
    });
  }

  // Memory Keeper / Loremaster — count memory files
  try {
    const memDir = path.join('C:', 'Users', 'bekaz', 'clawd', 'memory');
    const files = fs.readdirSync(memDir).filter(f => f.endsWith('.md'));
    const count = files.length;
    achievements.push({
      id: 'memory-keeper',
      name: 'Memory Keeper',
      emoji: '🧠',
      description: 'Store more than 5 memory files',
      unlocked: count > 5,
    });
    achievements.push({
      id: 'loremaster',
      name: 'Loremaster',
      emoji: '📚',
      description: 'Store more than 10 memory files',
      unlocked: count > 10,
    });
  } catch {
    achievements.push({
      id: 'memory-keeper',
      name: 'Memory Keeper',
      emoji: '🧠',
      description: 'Store more than 5 memory files',
      unlocked: false,
    });
    achievements.push({
      id: 'loremaster',
      name: 'Loremaster',
      emoji: '📚',
      description: 'Store more than 10 memory files',
      unlocked: false,
    });
  }

  // PM2 checks — 24h streak and unkillable
  try {
    const pm2Output = execSync('pm2 jlist', { encoding: 'utf-8', timeout: 5000 });
    const pm2List = JSON.parse(pm2Output);
    const bella = pm2List.find((p: any) => p.name === 'bella');
    if (bella) {
      const uptimeMs = Date.now() - (bella.pm2_env?.pm_uptime || Date.now());
      const restarts = bella.pm2_env?.restart_time || 0;
      achievements.push({
        id: '24h-streak',
        name: '24h Streak',
        emoji: '⚡',
        description: 'Stay online for 24 hours straight',
        unlocked: uptimeMs > 86400000,
      });
      achievements.push({
        id: 'unkillable',
        name: 'Unkillable',
        emoji: '💀',
        description: 'Survive more than 50 restarts',
        unlocked: restarts > 50,
      });
    } else {
      throw new Error('bella not found');
    }
  } catch {
    achievements.push({
      id: '24h-streak',
      name: '24h Streak',
      emoji: '⚡',
      description: 'Stay online for 24 hours straight',
      unlocked: false,
    });
    achievements.push({
      id: 'unkillable',
      name: 'Unkillable',
      emoji: '💀',
      description: 'Survive more than 50 restarts',
      unlocked: false,
    });
  }

  // One Week Old
  const daysAlive = (Date.now() - BELLA_BIRTH.getTime()) / 86400000;
  achievements.push({
    id: 'one-week',
    name: 'One Week Old',
    emoji: '🎂',
    description: 'Survive for 7 days',
    unlocked: daysAlive > 7,
  });

  return NextResponse.json({ achievements });
}
