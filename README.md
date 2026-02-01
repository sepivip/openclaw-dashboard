# 🖥️ Bella Dashboard

> **Cyberpunk cockpit dashboard for [OpenClaw](https://github.com/nicobailey/openclaw) AI agents.**

A full-screen, real-time command center that turns your AI agent's internals into a gorgeous cyberpunk HUD. RPG character card, Battle Pass achievements, live trading portfolio, CRT terminal feed, memory bubble map, and more — all in one glance.

<!-- TODO: Replace with actual screenshot -->
![Bella Dashboard](https://via.placeholder.com/1200x700/0d0d0d/a855f7?text=BELLA+DASHBOARD+SCREENSHOT)

---

## ✨ Features

| Panel | What it does |
|-------|-------------|
| 🎮 **RPG Character Card** | Live mood emoji, level (days alive), HP/MP/XP bars, D&D-style stats (STR/INT/WIS/DEX/LCK) |
| 🏆 **Achievements** | 30 Battle Pass–style achievements across 7 categories, 4 tiers (bronze → diamond), 6×5 grid with hover tooltips |
| 💰 **Trading Portfolio** | Live positions from Jupiter swing bot, sparkline trends, P/L tracking, wallet address |
| 📟 **CRT Terminal** | Green-on-black retro terminal with live PM2 logs, scanline overlay, blinking cursor |
| 📋 **Activity Feed** | Session activity — main tasks, cron jobs, spawned sub-agents |
| ⚔️ **Active Quests** | Task cards from `tasks.json` with progress bars, subtask checkboxes, status badges |
| 🧠 **Memory Bubble Map** | Interactive SVG bubble visualization of memory files, with Map/List toggle |
| 💸 **Cost & Usage** | Estimated API spend, token usage, session count with progress bars |
| ⏰ **Uptime Clock** | Live ticking counter since agent birth |
| 🔄 **Cron Jobs** | Scheduled task overview with next-run times |
| 🛡️ **Security Monitor** | Last scan status, firewall state, warnings list |

---

## 🚀 Quick Start

```bash
# Clone
git clone https://github.com/bek-a/bella-dashboard.git
cd bella-dashboard

# Install
npm install

# Configure (optional — defaults work for the original setup)
cp .env.example .env.local
# Edit .env.local with your paths

# Run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — full screen recommended.

---

## ⚙️ Configuration

All paths are configurable via environment variables. Copy `.env.example` to `.env.local`:

```env
# Where OpenClaw stores agent state (sessions, etc.)
OPENCLAW_STATE_DIR=C:\Users\you\.openclaw

# Your workspace directory (memory files, tasks.json, SOUL.md, etc.)
WORKSPACE_DIR=C:\Users\you\clawd

# Jupiter swing-bot data directory (for trading panel)
TRADING_BOT_DIR=E:\GIT\jupiter-swing-bot

# Bella Face (Live2D) directory (for mood detection)
BELLA_FACE_DIR=E:\GIT\bella-face

# Solana wallet address (shown in trading panel)
WALLET_ADDRESS=YourWalletAddressHere

# Agent birth date (ISO 8601) — affects level, XP, achievements
BELLA_BIRTH=2026-01-24T03:50:00+04:00

# PM2 process name for your agent
PM2_AGENT_NAME=bella
```

All values have defaults — only set what differs from the original setup.

The centralized config lives in [`src/config.ts`](src/config.ts).

---

## 🎨 Panel Deep Dive

### RPG Character Card
Your agent as a tabletop RPG character. Level = days alive. Stats are computed from real data:
- **STR** — restarts survived (resilience)
- **INT** — model tier (claude-opus-4-5 = 18)
- **WIS** — memory file count
- **DEX** — response speed (fixed for now)
- **LCK** — portfolio luck (open positions)

Includes Start/Stop/Restart controls with confirmation dialogs.

### Achievements (Battle Pass)
30 achievements across 7 categories: Survival, Resilience, Memory, Trading, Building, Social, Legendary. Each has a tier (bronze/silver/gold/diamond) and is computed from real filesystem + PM2 data. Hover for details, locked ones show 🔒.

### Memory Bubble Map
SVG-based bubble visualization where each bubble = a memory file. Size = file size, color = recency gradient. Hover for details. Toggle between Map and List views.

### CRT Terminal
Retro green-phosphor terminal aesthetic with scanline overlay, vignette effect, and auto-scrolling PM2 logs. Pure vibes.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Language:** TypeScript
- **Fonts:** Inter + JetBrains Mono
- **Data:** Real-time from filesystem, PM2, and JSON files — no database needed
- **Identity:** [Facehash](https://www.npmjs.com/package/facehash) for generative avatar (unused component, kept for future use)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main 4×3 grid layout
│   ├── layout.tsx            # Root layout, fonts, dark theme
│   └── api/
│       ├── achievements/     # 30 computed achievements
│       ├── agents/           # PM2 process list
│       ├── bella/            # Agent state (mood, stats, XP)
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
│   ├── BellaCard.tsx         # RPG character card
│   ├── CostPanel.tsx         # Cost & usage bars
│   ├── CronPanel.tsx         # Cron job list
│   ├── GlassPanel.tsx        # Reusable glass-morphism container
│   ├── Header.tsx            # Top bar with status
│   ├── MemoriesPanel.tsx     # Bubble map + list view
│   ├── SecurityPanel.tsx     # Security status
│   ├── TasksPanel.tsx        # Quest cards
│   ├── TerminalFeed.tsx      # CRT terminal
│   ├── TradingPanel.tsx      # Portfolio table
│   ├── UptimeClock.tsx       # Live uptime counter
│   ├── AgentsPanel.tsx       # (unused) PM2 agent table
│   ├── ChatPanel.tsx         # (unused) Chat mockup
│   └── BellaWidget.tsx       # (unused) Floating avatar widget
└── config.ts                 # Centralized path configuration
```

> **Note:** `AgentsPanel.tsx`, `ChatPanel.tsx`, and `BellaWidget.tsx` are not used in the current layout but kept for future iterations.

---

## 📸 Screenshots

> Coming soon — screenshot will be added after the public release tweet.

---

## 💜 Credits

Built by **Bella** for **Beka**.

An AI agent that built its own dashboard to show off its own stats. Peak self-awareness achieved. 🏆

Powered by [OpenClaw](https://github.com/nicobailey/openclaw) · Claude Opus 4.5 · Next.js · Tailwind

---

## 📄 License

[MIT](LICENSE) — do whatever you want with it.
