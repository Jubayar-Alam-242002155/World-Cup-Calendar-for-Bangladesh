import { NextResponse } from 'next/server';
import { buildIcsForMatches } from '../../../src/lib/calendar';
import { getMatchesByIds } from '../../../src/data/matches';

function parseIdsFromQuery(request: Request) {
  const url = new URL(request.url);
  const raw = url.searchParams.get('matchIds') ?? '';
  return raw
    .split(',')
    .map((value) => Number(value.trim()))
    .filter((value) => Number.isFinite(value));
}

export async function GET(request: Request) {
  const ids = parseIdsFromQuery(request);
  const matches = getMatchesByIds(ids);

  if (!matches.length) {
    return NextResponse.json({ error: 'No valid matches selected' }, { status: 400 });
  }

  const ics = buildIcsForMatches(matches);
  return new NextResponse(ics, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename="world-cup-2026-bangladesh.ics"'
    }
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const ids: number[] = Array.isArray(body.matchIds) ? body.matchIds : [];
  const matches = getMatchesByIds(ids);

  if (!matches.length) {
    return NextResponse.json({ error: 'No valid matches selected' }, { status: 400 });
  }

  const ics = buildIcsForMatches(matches);
  return new NextResponse(ics, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename="world-cup-2026-bangladesh.ics"'
    }
  });
}
