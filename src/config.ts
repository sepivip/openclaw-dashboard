/**
 * OpenClaw Dashboard — Centralized Configuration
 *
 * All configurable paths and settings live here.
 * Environment variables take priority; defaults fall back to the original dev paths.
 *
 * Set these in your .env.local (see .env.example).
 */

import path from 'path';
import os from 'os';

const HOME = os.homedir();

// ── Directory Paths ──────────────────────────────────────────────────

/** OpenClaw state directory (agents, sessions, etc.) */
export const OPENCLAW_STATE_DIR =
  process.env.OPENCLAW_STATE_DIR || path.join(HOME, '.openclaw');

/** Main workspace / clawd directory */
export const WORKSPACE_DIR =
  process.env.WORKSPACE_DIR || path.join(HOME, 'clawd');

/** Jupiter swing-bot data directory */
export const TRADING_BOT_DIR =
  process.env.TRADING_BOT_DIR || path.join(HOME, 'jupiter-swing-bot');

/** Agent Face (Live2D) directory */
export const AGENT_FACE_DIR =
  process.env.AGENT_FACE_DIR || path.join(HOME, 'agent-face');

/** Dashboard directory (this project) */
export const DASHBOARD_DIR =
  process.env.DASHBOARD_DIR || process.cwd();

// ── Derived Paths ────────────────────────────────────────────────────

export const MEMORY_DIR = path.join(WORKSPACE_DIR, 'memory');
export const TASKS_PATH = path.join(WORKSPACE_DIR, 'tasks.json');
export const SECURITY_STATE_PATH = path.join(MEMORY_DIR, 'security-state.json');
export const AGENT_FACE_STATE = path.join(AGENT_FACE_DIR, 'state.txt');
export const POSITIONS_PATH = path.join(TRADING_BOT_DIR, 'data', 'positions.json');
export const TRADES_PATH = path.join(TRADING_BOT_DIR, 'data', 'trades.json');
export const SESSIONS_DIR = path.join(OPENCLAW_STATE_DIR, 'agents', 'main', 'sessions');

// ── Settings ─────────────────────────────────────────────────────────

/** Wallet address shown in trading panel */
export const WALLET_ADDRESS =
  process.env.WALLET_ADDRESS || '';

/** Agent birth date (used for uptime, level, achievements) */
export const AGENT_BIRTH = new Date(
  process.env.AGENT_BIRTH || '2026-01-01T00:00:00Z'
);

/** PM2 process name for the main agent */
export const PM2_AGENT_NAME = process.env.PM2_AGENT_NAME || 'agent';

/** Agent display name (shown in UI) */
export const AGENT_NAME = process.env.AGENT_NAME || 'Agent';

/** Agent emoji (used as favicon & identity) */
export const AGENT_EMOJI = process.env.AGENT_EMOJI || '💜';
