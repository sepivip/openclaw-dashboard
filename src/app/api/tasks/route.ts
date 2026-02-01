import { NextResponse } from 'next/server';
import { readFile } from 'fs/promises';
import { join } from 'path';

const TASKS_PATH = join('C:', 'Users', 'bekaz', 'clawd', 'tasks.json');

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const raw = await readFile(TASKS_PATH, 'utf-8');
    const data = JSON.parse(raw);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ tasks: [] });
  }
}
