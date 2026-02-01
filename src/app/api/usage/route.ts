import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import readline from 'readline';

const SESSIONS_DIR = path.join('C:', 'Users', 'bekaz', '.openclaw', 'agents', 'main', 'sessions');

async function parseSessionCosts(filePath: string): Promise<{ totalCost: number; totalTokens: number }> {
  let totalCost = 0;
  let totalTokens = 0;

  return new Promise((resolve) => {
    try {
      const stream = fs.createReadStream(filePath, { encoding: 'utf-8' });
      const rl = readline.createInterface({ input: stream, crlfDelay: Infinity });

      rl.on('line', (line) => {
        try {
          const obj = JSON.parse(line);
          // Usage is inside message.usage for assistant messages
          const usage = obj?.usage || obj?.message?.usage;
          if (usage) {
            if (usage.cost?.total) {
              totalCost += usage.cost.total;
            }
            if (usage.totalTokens) {
              totalTokens += usage.totalTokens;
            }
          }
        } catch {
          // skip malformed lines
        }
      });

      rl.on('close', () => resolve({ totalCost, totalTokens }));
      rl.on('error', () => resolve({ totalCost, totalTokens }));
    } catch {
      resolve({ totalCost, totalTokens });
    }
  });
}

export async function GET() {
  try {
    // Count session files
    let sessionFiles: string[] = [];
    try {
      const files = fs.readdirSync(SESSIONS_DIR);
      sessionFiles = files.filter(f => f.endsWith('.jsonl'));
    } catch {}

    // Parse ALL session files for total costs
    let totalCost = 0;
    let totalTokens = 0;

    for (const file of sessionFiles) {
      const filePath = path.join(SESSIONS_DIR, file);
      const result = await parseSessionCosts(filePath);
      totalCost += result.totalCost;
      totalTokens += result.totalTokens;
    }

    return NextResponse.json({
      todayCost: Math.round(totalCost * 100) / 100,
      totalTokens,
      sessionCount: sessionFiles.length,
      model: 'opus',
    });
  } catch (err) {
    return NextResponse.json({
      todayCost: 0,
      totalTokens: 0,
      sessionCount: 0,
      model: 'opus',
      error: String(err),
    });
  }
}
