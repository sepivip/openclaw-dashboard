/**
 * Mock data for screenshot/demo mode.
 * Enable with MOCK_MODE=true in .env.local
 */

export const MOCK = process.env.MOCK_MODE === 'true';

const ago = (ms: number) => new Date(Date.now() - ms).toISOString();
const agoMs = (ms: number) => Date.now() - ms;

export const mockAgent = {
  name: 'Nova',
  emoji: '🤖',
  title: 'AI Companion · Autonomous Agent',
  mood: 'excited',
  moodEmoji: '🔥',
  level: 12,
  xp: 2750,
  xpMax: 5000,
  hp: 92,
  hpMax: 100,
  mp: 85,
  mpMax: 100,
  born: '2025-12-18T10:00:00Z',
  stats: { STR: 15, INT: 18, WIS: 12, DEX: 16, LCK: 14, CON: 13 },
  traits: ['Analytical', 'Proactive', 'Autonomous', 'Creative'],
  model: 'claude-opus-4-5',
};

export const mockLogs = {
  logs: [
    { ts: ago(60000), source: 'agent', msg: 'Task completed: research market trends — 14 sources analyzed' },
    { ts: ago(120000), source: 'system', msg: 'Heartbeat OK — all systems nominal' },
    { ts: ago(180000), source: 'trading', msg: 'Position opened: ALPHA @ $156.20 — momentum signal confirmed' },
    { ts: ago(240000), source: 'agent', msg: 'Memory snapshot saved — 847 entries consolidated' },
    { ts: ago(350000), source: 'cron', msg: 'Daily report generated successfully — 12 insights' },
    { ts: ago(420000), source: 'agent', msg: 'Sub-agent spawned: data-analysis-v2 — ETA 3m' },
    { ts: ago(500000), source: 'system', msg: 'Security scan passed — 0 critical, 0 warnings' },
    { ts: ago(620000), source: 'trading', msg: 'Take-profit hit: PULSE +28.7% — closing position' },
    { ts: ago(780000), source: 'agent', msg: 'Architecture review complete — 3 optimizations queued' },
    { ts: ago(900000), source: 'system', msg: 'Config reloaded — new model parameters applied' },
    { ts: ago(1100000), source: 'agent', msg: 'Research paper summarized: "Autonomous Agent Architectures"' },
    { ts: ago(1300000), source: 'cron', msg: 'Portfolio rebalance — 2 positions adjusted, +$42.30 saved' },
    { ts: ago(1500000), source: 'trading', msg: 'New watchlist token added: DRIFT — monitoring 24h volume' },
    { ts: ago(1800000), source: 'agent', msg: 'Code review completed — 4 files refactored, 0 issues' },
    { ts: ago(2100000), source: 'system', msg: 'Backup complete — workspace snapshot 2.4MB' },
    { ts: ago(2500000), source: 'agent', msg: 'Strategy v2 deployed — backtested +18.3% over 30d' },
    { ts: ago(3000000), source: 'cron', msg: 'Memory consolidation — 8 daily files merged into long-term' },
    { ts: ago(3600000), source: 'system', msg: 'Gateway restarted — uptime reset, all sessions restored' },
  ],
};

export const mockTrading = {
  walletAddress: '7xK9pQmR4vNt8wEj2sLdF6bAhY5cGnUzXo3kDfMp3qW',
  positions: [
    { symbol: 'ALPHA', amount: 2.5, entryPrice: 156.20 },
    { symbol: 'NEXUS', amount: 45.0, entryPrice: 8.73 },
    { symbol: 'ORBIT', amount: 0.8, entryPrice: 423.50 },
    { symbol: 'PULSE', amount: 12.0, entryPrice: 1.85 },
    { symbol: 'DRIFT', amount: 3.2, entryPrice: 32.10 },
  ],
  trades: [],
};

export const mockUsage = {
  todayCost: 4.82,
  totalTokens: 2_450_000,
  sessionCount: 12,
  model: 'opus',
};

export const mockMemories = {
  files: [
    { name: 'memory/2026-02-01.md', size: 3481, modified: agoMs(1800000), path: '' },
    { name: 'MEMORY.md', size: 8396, modified: agoMs(7200000), path: '' },
    { name: 'memory/research-notes.md', size: 4198, modified: agoMs(10800000), path: '' },
    { name: 'memory/project-atlas.md', size: 6983, modified: agoMs(18000000), path: '' },
    { name: 'memory/trading-strategy.md', size: 3274, modified: agoMs(86400000), path: '' },
    { name: 'memory/architecture-v2.md', size: 5612, modified: agoMs(86400000), path: '' },
    { name: 'memory/weekly-review.md', size: 2187, modified: agoMs(172800000), path: '' },
    { name: 'memory/agent-config.json', size: 1432, modified: agoMs(259200000), path: '' },
    { name: 'memory/security-audit.json', size: 948, modified: agoMs(345600000), path: '' },
    { name: 'SOUL.md', size: 1876, modified: agoMs(432000000), path: '' },
  ],
  totalCount: 10,
};

export const mockSecurity = {
  lastRun: ago(2700000),
  result: 'clean',
  warnings: [],
  firewalls: 'all_on',
  notes: 'All clear',
};

export const mockActivities = [
  { type: 'MAIN', text: 'Market analysis completed', detail: '14 sources, 3 actionable insights', time: agoMs(900000) },
  { type: 'SPAWN', text: 'data-pipeline-v3 completed', detail: '2.4K records processed', time: agoMs(3600000) },
  { type: 'MAIN', text: 'Portfolio rebalanced — +3.2%', detail: '2 positions adjusted', time: agoMs(7200000) },
  { type: 'CRON', text: 'Memory consolidation', detail: '12 files merged into long-term', time: agoMs(14400000) },
  { type: 'SPAWN', text: 'research-agent completed', detail: 'Architecture review done', time: agoMs(18000000) },
  { type: 'MAIN', text: 'New trading strategy deployed', detail: 'Backtested +18.3% over 30d', time: agoMs(21600000) },
  { type: 'CRON', text: 'Daily report generated', detail: '8 insights, 2 alerts', time: agoMs(28800000) },
  { type: 'MAIN', text: 'Session started', detail: 'Model: claude-opus-4-5', time: agoMs(36000000) },
];

export const mockCron = [
  { name: 'Market Analysis', schedule: 'Every 4h', nextRun: 'In 1h', active: true },
  { name: 'Memory Consolidation', schedule: 'Daily 3:00 AM', nextRun: 'Tomorrow', active: true },
  { name: 'Security Scan', schedule: 'Every 6h', nextRun: 'In 2h', active: true },
  { name: 'Portfolio Rebalance', schedule: 'Daily 9:00 AM', nextRun: 'Tomorrow', active: true },
];
