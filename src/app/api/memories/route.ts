import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const MEMORY_DIR = 'C:\\Users\\bekaz\\clawd\\memory';
const EXTRA_FILES = [
  'C:\\Users\\bekaz\\clawd\\MEMORY.md',
  'C:\\Users\\bekaz\\clawd\\SOUL.md',
];

export async function GET() {
  try {
    const files: Array<{ name: string; size: number; modified: number; path: string }> = [];

    // Read memory directory
    try {
      const entries = fs.readdirSync(MEMORY_DIR);
      for (const entry of entries) {
        const fullPath = path.join(MEMORY_DIR, entry);
        try {
          const stat = fs.statSync(fullPath);
          if (stat.isFile()) {
            files.push({
              name: `memory/${entry}`,
              size: stat.size,
              modified: stat.mtimeMs,
              path: fullPath,
            });
          }
        } catch { /* skip inaccessible files */ }
      }
    } catch { /* directory not accessible */ }

    // Check extra files
    for (const filePath of EXTRA_FILES) {
      try {
        const stat = fs.statSync(filePath);
        files.push({
          name: path.basename(filePath),
          size: stat.size,
          modified: stat.mtimeMs,
          path: filePath,
        });
      } catch { /* file not found */ }
    }

    // Sort by modified descending
    files.sort((a, b) => b.modified - a.modified);

    return NextResponse.json(
      { files, totalCount: files.length },
      { headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate' } }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to read memories', files: [], totalCount: 0 },
      { status: 500, headers: { 'Cache-Control': 'no-cache' } }
    );
  }
}
