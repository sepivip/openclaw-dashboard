/**
 * Bella Dashboard — Centralized Configuration
 *
 * All configurable paths and settings live here.
 * Environment variables take priority; defaults fall back to the original dev paths.
 *
 * Set these in your .env.local (see .env.example).
 */

import path from 'path';

// ── Directory Paths ──────────────────────────────────────────────────

/** OpenClaw state directory (agents, sessions, etc.) */
export const OPENCLAW_STATE_DIR =
  process.env.OPENCLAW_STATE_DIR || path.join('C:', 'Users', 'bekaz', '.openclaw');

/** Main workspace / clawd directory */
export const WORKSPACE_DIR =
  process.env.WORKSPACE_DIR || path.join('C:', 'Users', 'bekaz', 'clawd');

/** Jupiter swing-bot data directory */
export const TRADING_BOT_DIR =
  process.env.TRADING_BOT_DIR || path.join('E:', 'GIT', 'jupiter-swing-bot');

/** Bella Face (Live2D) directory */
export const BELLA_FACE_DIR =
  process.env.BELLA_FACE_DIR || path.join('E:', 'GIT', 'bella-face');

/** Bella Dashboard directory (this project) */
export const DASHBOARD_DIR =
  process.env.DASHBOARD_DIR || path.join('E:', 'GIT', 'bella-dashboard');

// ── Derived Paths ────────────────────────────────────────────────────

export const MEMORY_DIR = path.join(WORKSPACE_DIR, 'memory');
export const TASKS_PATH = path.join(WORKSPACE_DIR, 'tasks.json');
export const SECURITY_STATE_PATH = path.join(MEMORY_DIR, 'security-state.json');
export const BELLA_FACE_STATE = path.join(BELLA_FACE_DIR, 'state.txt');
export const POSITIONS_PATH = path.join(TRADING_BOT_DIR, 'data', 'positions.json');
export const TRADES_PATH = path.join(TRADING_BOT_DIR, 'data', 'trades.json');
export const SESSIONS_DIR = path.join(OPENCLAW_STATE_DIR, 'agents', 'main', 'sessions');

// ── Settings ─────────────────────────────────────────────────────────

/** Wallet address shown in trading panel */
export const WALLET_ADDRESS =
  process.env.WALLET_ADDRESS || '6cKATXGVd8Fu49dejBBtUgya3Bgw9xXDtUSDQs8hBpT';

/** Bella birth date (used for uptime, level, achievements) */
export const BELLA_BIRTH = new Date(
  process.env.BELLA_BIRTH || '2026-01-24T03:50:00+04:00'
);

/** PM2 process name for the main agent */
export const PM2_AGENT_NAME = process.env.PM2_AGENT_NAME || 'bella';

/** Agent display name (shown in UI) */
export const AGENT_NAME = process.env.AGENT_NAME || 'Bella';

/** Agent emoji (used as favicon & identity) */
export const AGENT_EMOJI = process.env.AGENT_EMOJI || '💜';
