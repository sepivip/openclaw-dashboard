# OpenClaw Dashboard

> **Cyberpunk cockpit dashboard for [OpenClaw](https://github.com/nicobailey/openclaw) AI agents.**

A full-screen, real-time command center that turns your AI agent's internals into a gorgeous cyberpunk HUD. RPG character card, Battle Pass achievements, live trading portfolio, CRT terminal feed, memory bubble map, and more — all in one glance.

<!-- TODO: Replace with actual screenshot -->
![OpenClaw Dashboard](https://via.placeholder.com/1200x700/0d0d0d/a855f7?text=OPENCLAW+DASHBOARD+SCREENSHOT)

---

## Features

| Panel | What it does |
|-------|-------------|
| **RPG Character Card** | Live mood emoji, level (days alive), HP/MP/XP bars, D&D-style stats (STR/INT/WIS/DEX/LCK) |
| **Achievements** | 30 Battle Pass-style achievements across 7 categories, 4 tiers (bronze to diamond), 6x5 grid with hover tooltips |
| **Trading Portfolio** | Live positions from Jupiter swing bot, sparkline trends, P/L tracking, wallet address |
| **CRT Terminal** | Green-on-black retro terminal with live PM2 logs, scanline overlay, blinking cursor |
| **Activity Feed** | Session activity — main tasks, cron jobs, spawned sub-agents |
| **Active Quests** | Task cards from `tasks.json` with progress bars, subtask checkboxes, status badges |
| **Memory Bubble Map** | Interactive SVG bubble visualization of memory files, with Map/List toggle |
| **Cost & Usage** | Estimated API spend, token usage, session count with progress bars |
| **Uptime Clock** | Live ticking counter since agent birth |
| **Cron Jobs** | Scheduled task overview with next-run times |
| **Security Monitor** | Last scan status, firewall state, warnings list |

---

## Quick Start

```bash
# Clone
git clone https://github.com/your-username/openclaw-dashboard.git
cd openclaw-dashboard

# Install
npm install

# Configure
cp .env.example .env.local
# Edit .env.local with your paths

# Run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — full screen recommended.

---

## Configuration

All paths are configurable via environment variables. Copy `.env.example` to `.env.local`:

```env
# Where OpenClaw stores agent state (sessions, etc.)
OPENCLAW_STATE_DIR=~/.openclaw

# Your workspace directory (memory files, tasks.json, SOUL.md, etc.)
WORKSPACE_DIR=~/clawd

# Jupiter swing-bot data directory (for trading panel)
TRADING_BOT_DIR=/path/to/jupiter-swing-bot

# Agent Face (Live2D) directory (for mood detection)
AGENT_FACE_DIR=/path/to/agent-face

# Solana wallet address (shown in trading panel)
WALLET_ADDRESS=YourWalletAddressHere

# Agent birth date (ISO 8601) — affects level, XP, achievements
AGENT_BIRTH=2026-01-01T00:00:00Z

# PM2 process name for your agent
PM2_AGENT_NAME=agent
```

All values have sensible defaults. The centralized config lives in [`src/config.ts`](src/config.ts).

---

## Panel Deep Dive

### RPG Character Card
Your agent as a tabletop RPG character. Level = days alive. Stats are computed from real data:
- **STR** — restarts survived (resilience)
- **INT** — model tier (claude-opus-4-5 = 18)
- **WIS** — memory file count
- **DEX** — response speed (fixed for now)
- **LCK** — portfolio luck (open positions)

Includes Start/Stop/Restart controls with confirmation dialogs.

### Achievements (Battle Pass)
30 achievements across 7 categories: Survival, Resilience, Memory, Trading, Building, Social, Legendary. Each has a tier (bronze/silver/gold/diamond) and is computed from real filesystem + PM2 data. Hover for details, locked ones show locked.

### Memory Bubble Map
SVG-based bubble visualization where each bubble = a memory file. Size = file size, color = recency gradient. Hover for details. Toggle between Map and List views.

### CRT Terminal
Retro green-phosphor terminal aesthetic with scanline overlay, vignette effect, and auto-scrolling PM2 logs.

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Language:** TypeScript
- **Fonts:** Inter + JetBrains Mono
- **Data:** Real-time from filesystem, PM2, and JSON files — no database needed

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main 4x3 grid layout
│   ├── layout.tsx            # Root layout, fonts, dark theme
│   └── api/
│       ├── achievements/     # 30 computed achievements
│       ├── agent/            # Agent state (mood, stats, XP)
│       ├── agents/           # PM2 process list
│       ├── control/          # Start/stop/restart via PM2
│       ├── cron/             # Scheduled jobs
│       ├── logs/             # PM2 log tail
│       ├── memories/         # Memory file listing
│       ├── security/         # Security scan state
│       ├── tasks/            # Active quests from tasks.json
│       ├── trading/          # Jupiter bot positions/trades
│       └── usage/            # Token/cost tracking from sessions
├── components/
│   ├── AchievementsPanel.tsx # Battle Pass grid
│   ├── ActivityPanel.tsx     # Activity feed
│   ├── AgentCard.tsx         # RPG character card
│   ├── CostPanel.tsx         # Cost & usage bars
│   ├── CronPanel.tsx         # Cron job list
│   ├── GlassPanel.tsx        # Reusable glass-morphism container
│   ├── Header.tsx            # Top bar with status
│   ├── MemoriesPanel.tsx     # Bubble map + list view
│   ├── SecurityPanel.tsx     # Security status
│   ├── TasksPanel.tsx        # Quest cards
│   ├── TerminalFeed.tsx      # CRT terminal
│   ├── TradingPanel.tsx      # Portfolio table
│   └── UptimeClock.tsx       # Live uptime counter
├── config.ts                 # Centralized configuration
└── mock-data.ts              # Demo data (MOCK_MODE=true)
```

---

## Screenshots

> Coming soon.

---

## Credits

Powered by [OpenClaw](https://github.com/nicobailey/openclaw) · Next.js · Tailwind

---

## License

[MIT](LICENSE)
