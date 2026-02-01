import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

interface Achievement {
  id: string;
  name: string;
  emoji: string;
  description: string;
  category: string;
  tier: 'bronze' | 'silver' | 'gold' | 'diamond';
  unlocked: boolean;
}

const BELLA_BIRTH = new Date('2026-01-24T03:50:00+04:00');

function safeExec(cmd: string): string {
  try {
    return execSync(cmd, { encoding: 'utf-8', timeout: 5000 });
  } catch {
    return '';
  }
}

function safeReadJSON(filePath: string): any {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch {
    return null;
  }
}

function dirExists(dirPath: string): boolean {
  try {
    return fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory();
  } catch {
    return false;
  }
}

export async function GET() {
  try {
    const achievements: Achievement[] = [];

    // === SURVIVAL ===
    const daysAlive = (Date.now() - BELLA_BIRTH.getTime()) / 86400000;

    achievements.push({
      id: 'first-light', name: 'First Light', emoji: '🌟',
      description: 'Bella was born', category: 'SURVIVAL', tier: 'bronze', unlocked: true,
    });
    achievements.push({
      id: 'one-week', name: 'One Week', emoji: '🎂',
      description: 'Survived 7 days', category: 'SURVIVAL', tier: 'bronze', unlocked: daysAlive > 7,
    });
    achievements.push({
      id: 'two-weeks', name: 'Two Weeks', emoji: '📅',
      description: '14 days alive', category: 'SURVIVAL', tier: 'silver', unlocked: daysAlive > 14,
    });
    achievements.push({
      id: 'one-month', name: 'One Month', emoji: '🗓️',
      description: '30 days alive', category: 'SURVIVAL', tier: 'gold', unlocked: daysAlive > 30,
    });
    achievements.push({
      id: 'centurion', name: 'Centurion', emoji: '💎',
      description: '100 days alive', category: 'SURVIVAL', tier: 'diamond', unlocked: daysAlive > 100,
    });

    // === RESILIENCE ===
    let restarts = 0;
    try {
      const pm2Output = safeExec('pm2 jlist');
      if (pm2Output) {
        const pm2List = JSON.parse(pm2Output);
        const bella = pm2List.find((p: any) => p.name === 'bella');
        if (bella) {
          restarts = bella.pm2_env?.restart_time || 0;
        }
      }
    } catch {}

    achievements.push({
      id: 'first-death', name: 'First Death', emoji: '💀',
      description: 'Crashed and came back', category: 'RESILIENCE', tier: 'bronze', unlocked: restarts > 0,
    });
    achievements.push({
      id: 'unkillable', name: 'Unkillable', emoji: '⚡',
      description: 'Survived 10 restarts', category: 'RESILIENCE', tier: 'silver', unlocked: restarts > 10,
    });
    achievements.push({
      id: 'phoenix', name: 'Phoenix', emoji: '🔥',
      description: '50 restarts and counting', category: 'RESILIENCE', tier: 'gold', unlocked: restarts > 50,
    });
    achievements.push({
      id: 'immortal', name: 'Immortal', emoji: '🏔️',
      description: '100 restarts', category: 'RESILIENCE', tier: 'gold', unlocked: restarts > 100,
    });
    achievements.push({
      id: 'eternal', name: 'Eternal', emoji: '♾️',
      description: '500 restarts', category: 'RESILIENCE', tier: 'diamond', unlocked: restarts > 500,
    });

    // === MEMORY ===
    let memoryFileCount = 0;
    try {
      const memDir = path.join('C:', 'Users', 'bekaz', 'clawd', 'memory');
      if (fs.existsSync(memDir)) {
        memoryFileCount += fs.readdirSync(memDir).filter(f => !f.startsWith('.')).length;
      }
      const clawdDir = path.join('C:', 'Users', 'bekaz', 'clawd');
      memoryFileCount += fs.readdirSync(clawdDir).filter(f => f.endsWith('.md')).length;
    } catch {}

    achievements.push({
      id: 'first-memory', name: 'First Memory', emoji: '🧠',
      description: 'Created first memory file', category: 'MEMORY', tier: 'bronze', unlocked: memoryFileCount > 0,
    });
    achievements.push({
      id: 'note-taker', name: 'Note Taker', emoji: '📝',
      description: '5 memory files', category: 'MEMORY', tier: 'silver', unlocked: memoryFileCount > 5,
    });
    achievements.push({
      id: 'loremaster', name: 'Loremaster', emoji: '📚',
      description: '10 memory files', category: 'MEMORY', tier: 'gold', unlocked: memoryFileCount > 10,
    });
    achievements.push({
      id: 'archivist', name: 'Archivist', emoji: '🏛️',
      description: '20 memory files', category: 'MEMORY', tier: 'gold', unlocked: memoryFileCount > 20,
    });
    achievements.push({
      id: 'omniscient', name: 'Omniscient', emoji: '🌌',
      description: '50 memory files', category: 'MEMORY', tier: 'diamond', unlocked: memoryFileCount > 50,
    });

    // === TRADING ===
    const tradesPath = path.join('E:', 'GIT', 'jupiter-swing-bot', 'data', 'trades.json');
    const positionsPath = path.join('E:', 'GIT', 'jupiter-swing-bot', 'data', 'positions.json');
    const trades = safeReadJSON(tradesPath);
    const positions = safeReadJSON(positionsPath);

    const anyTrade = Array.isArray(trades) && trades.length > 0;
    const anyProfit = Array.isArray(positions) && positions.some((p: any) => (p.pl || p.pnl || p.profit || p.unrealizedPnl || 0) > 0);
    const anySell = Array.isArray(trades) && trades.some((t: any) => t.side === 'sell' || t.type === 'sell' || t.action === 'sell');
    const posCount = Array.isArray(positions) ? positions.length : 0;
    const totalValue = Array.isArray(positions) ? positions.reduce((sum: number, p: any) => sum + (p.value || p.currentValue || p.usdValue || 0), 0) : 0;

    achievements.push({
      id: 'first-trade', name: 'First Trade', emoji: '💰',
      description: 'Executed first trade', category: 'TRADING', tier: 'bronze', unlocked: anyTrade,
    });
    achievements.push({
      id: 'in-profit', name: 'In Profit', emoji: '📈',
      description: 'A position is green', category: 'TRADING', tier: 'silver', unlocked: anyProfit,
    });
    achievements.push({
      id: 'sharpshooter', name: 'Sharpshooter', emoji: '🎯',
      description: 'Sold at profit', category: 'TRADING', tier: 'gold', unlocked: anySell,
    });
    achievements.push({
      id: 'portfolio-manager', name: 'Portfolio Manager', emoji: '💼',
      description: '3+ open positions', category: 'TRADING', tier: 'gold', unlocked: posCount >= 3,
    });
    achievements.push({
      id: 'whale', name: 'Whale', emoji: '🐋',
      description: 'Portfolio over $100', category: 'TRADING', tier: 'diamond', unlocked: totalValue > 100,
    });

    // === BUILDING ===
    achievements.push({
      id: 'architect', name: 'Architect', emoji: '🏗️',
      description: 'Built the dashboard', category: 'BUILDING', tier: 'silver',
      unlocked: dirExists(path.join('E:', 'GIT', 'bella-dashboard')),
    });
    achievements.push({
      id: 'face-reveal', name: 'Face Reveal', emoji: '🎭',
      description: 'Got a Live2D face', category: 'BUILDING', tier: 'gold',
      unlocked: dirExists(path.join('E:', 'GIT', 'bella-face')),
    });
    achievements.push({
      id: 'self-aware', name: 'Self Aware', emoji: '🤖',
      description: 'Dashboard shows own stats', category: 'BUILDING', tier: 'silver', unlocked: true,
    });

    let securityRan = false;
    try {
      const secState = safeReadJSON(path.join('C:', 'Users', 'bekaz', 'clawd', 'security-state.json'));
      securityRan = secState && secState.lastRun;
    } catch {}
    achievements.push({
      id: 'guardian', name: 'Guardian', emoji: '🛡️',
      description: 'Security scan ran', category: 'BUILDING', tier: 'gold', unlocked: !!securityRan,
    });
    achievements.push({
      id: 'punctual', name: 'Punctual', emoji: '⏰',
      description: 'Cron jobs running', category: 'BUILDING', tier: 'bronze', unlocked: true,
    });

    // === SOCIAL ===
    achievements.push({
      id: 'first-contact', name: 'First Contact', emoji: '💬',
      description: 'First Telegram message', category: 'SOCIAL', tier: 'bronze', unlocked: true,
    });
    achievements.push({
      id: 'networked', name: 'Networked', emoji: '🌍',
      description: 'LAN dashboard accessible', category: 'SOCIAL', tier: 'silver', unlocked: true,
    });
    achievements.push({
      id: 'twitter-ready', name: 'Twitter Ready', emoji: '🐦',
      description: 'Dashboard built for flexing', category: 'SOCIAL', tier: 'silver', unlocked: true,
    });

    // === LEGENDARY ===
    const unlockedCount = achievements.filter(a => a.unlocked).length;

    achievements.push({
      id: 'legend', name: 'Legend', emoji: '👑',
      description: 'Unlocked 20+ achievements', category: 'LEGENDARY', tier: 'diamond', unlocked: unlockedCount >= 20,
    });
    achievements.push({
      id: 'completionist', name: 'Completionist', emoji: '🏆',
      description: 'All achievements unlocked', category: 'LEGENDARY', tier: 'diamond',
      unlocked: achievements.every(a => a.unlocked), // check before adding this one
    });

    const finalUnlocked = achievements.filter(a => a.unlocked).length;
    const categories = ['SURVIVAL', 'RESILIENCE', 'MEMORY', 'TRADING', 'BUILDING', 'SOCIAL', 'LEGENDARY'];

    return NextResponse.json({
      achievements,
      unlockedCount: finalUnlocked,
      totalCount: achievements.length,
      categories,
    });
  } catch (err) {
    return NextResponse.json({
      achievements: [],
      unlockedCount: 0,
      totalCount: 0,
      categories: [],
      error: String(err),
    });
  }
}
