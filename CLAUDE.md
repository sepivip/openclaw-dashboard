# Bella Dashboard

Cyberpunk HUD dashboard for OpenClaw AI agents. Displays real-time agent stats, achievements, trading positions, logs, memories, and more in a full-screen 4x3 glass-morphism grid.

## Tech Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript 5**
- **Tailwind CSS 4** (via `@tailwindcss/postcss`) — dark theme only, glass-morphism panels
- Fonts: Inter + JetBrains Mono (Google Fonts)
- No database — reads from filesystem, PM2, and JSON files

## Commands

```bash
npm install        # install dependencies
npm run dev        # dev server on http://localhost:3000
npm run build      # production build
npm start          # run production build
npm run lint       # eslint
```

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main dashboard layout (4x3 grid)
│   ├── layout.tsx            # Root layout, fonts, dark theme
│   ├── globals.css           # Scrollbars, keyframe animations
│   └── api/                  # API routes (GET handlers, force-dynamic)
│       ├── bella/            # Agent state (mood, stats, XP, uptime)
│       ├── achievements/     # 30 computed achievements (7 categories)
│       ├── trading/          # Jupiter bot positions/trades
│       ├── logs/             # PM2 log tail
│       ├── memories/         # Memory file listing
│       ├── activity/         # Session activity feed
│       ├── cron/             # Scheduled cron jobs
│       ├── security/         # Security scan state
│       ├── usage/            # Token/cost tracking
│       ├── tasks/            # Active quests
│       └── control/          # PM2 start/stop/restart (POST)
├── components/               # All UI panels (client components)
│   ├── GlassPanel.tsx        # Reusable glass-morphism container
│   ├── Header.tsx            # Top bar (agent name, status, clock)
│   ├── BellaCard.tsx         # RPG character card (level, HP/MP/XP, stats)
│   ├── AchievementsPanel.tsx # Battle Pass grid with tooltips
│   ├── TradingPanel.tsx      # Portfolio table with sparklines
│   ├── TerminalFeed.tsx      # CRT terminal (green scanlines, live logs)
│   ├── ActivityPanel.tsx     # Activity feed (MAIN/CRON/SPAWN)
│   ├── TasksPanel.tsx        # Quest cards with progress bars
│   ├── MemoriesPanel.tsx     # SVG bubble map + list view
│   ├── CostPanel.tsx         # Cost/usage progress bars
│   ├── UptimeClock.tsx       # Live uptime counter
│   ├── CronPanel.tsx         # Scheduled job list
│   └── SecurityPanel.tsx     # Security scan status
├── config.ts                 # Centralized config (env vars + defaults)
└── mock-data.ts              # Demo data for MOCK_MODE=true
```

## Configuration

All config lives in `src/config.ts` with env var overrides via `.env.local`. Key variables:

- `OPENCLAW_STATE_DIR` — OpenClaw agent state directory
- `WORKSPACE_DIR` — Clawd workspace (memory files, tasks.json)
- `TRADING_BOT_DIR` — Jupiter swing-bot data
- `BELLA_FACE_DIR` — Live2D face state
- `WALLET_ADDRESS` — Solana wallet for trading panel
- `BELLA_BIRTH` — Agent birth date (ISO 8601), used for level/uptime
- `PM2_AGENT_NAME` — PM2 process name (default: `bella`)
- `MOCK_MODE` — Set `"true"` to use mock data for demos

## Conventions

- Path alias: `@/*` maps to `src/*`
- All components are client components (`'use client'`) with `useState`/`useEffect` for fetch + auto-refresh intervals
- API routes use `export const dynamic = 'force-dynamic'` and return mock data when `MOCK_MODE` is enabled
- Styling: Tailwind utility classes + inline styles for dynamic values. Glass-morphism via `bg-white/[0.03] border border-white/[0.06]`
- Color palette: background `#0d0d0d`, accents purple (`#A78BFA`), green (`#00C805`), orange (`#FF5000`), blue (`#3B82F6`)
