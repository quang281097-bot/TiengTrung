import { promises as fs } from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { parse } from '../../../../game/map-editor/pixel/layers';

export const dynamic = 'force-dynamic';

const publishedFile = path.join(process.cwd(), 'public', 'game', 'map-editor', 'published-layout.json');

export async function GET() {
  try {
    const [text, stat] = await Promise.all([fs.readFile(publishedFile, 'utf8'), fs.stat(publishedFile)]);
    parse(text);
    return NextResponse.json(
      { layout: text, updatedAt: stat.mtime.toISOString() },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  } catch {
    return NextResponse.json(
      { layout: null, updatedAt: null },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
