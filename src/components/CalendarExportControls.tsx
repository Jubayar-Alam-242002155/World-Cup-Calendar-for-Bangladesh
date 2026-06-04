'use client';

import { useEffect, useMemo, useState } from 'react';
import { buildGoogleCalendarImportLink, buildIcsUrlForMatches } from '../lib/calendar';
import { Match } from '../data/matches';
import Button from './ui/button';
import { cn } from '../lib/utils';

interface CalendarExportControlsProps {
  matches: Match[];
  labels: Record<string, string>;
}

export default function CalendarExportControls({ matches, labels }: CalendarExportControlsProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [hrefsReady, setHrefsReady] = useState(false);
  const [googleUrl, setGoogleUrl] = useState('#');
  const [webcalUrl, setWebcalUrl] = useState('');
  const matchIds = useMemo(() => matches.map((match) => match.id), [matches]);
  const icsUrl = useMemo(() => buildIcsUrlForMatches(matchIds), [matchIds]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const origin = window.location.origin;
    setGoogleUrl(buildGoogleCalendarImportLink(origin, matchIds));
    setWebcalUrl(`webcal://${origin.replace(/^https?:\/\//, '')}${icsUrl}`);
    setHrefsReady(true);
  }, [matchIds, icsUrl]);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const response = await fetch('/api/calendar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matchIds: matches.map((match) => match.id) })
      });
      if (!response.ok) {
        throw new Error('Download failed');
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'world-cup-2026-bangladesh.ics';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="grid gap-3 sm:grid-cols-4">
      <Button onClick={handleDownload} disabled={isDownloading || matches.length === 0}>
        {labels.downloadIcs}
      </Button>
      <a
        href={googleUrl}
        target="_blank"
        rel="noreferrer noopener"
        className={cn(
          'inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition',
          matches.length === 0 || !hrefsReady ? 'pointer-events-none opacity-50 bg-[var(--surface)] text-[var(--muted)]' : 'bg-[var(--primary)] text-white hover:bg-[var(--primary-strong)]'
        )}
      >
        {labels.googleImport}
      </a>
      <button
        type="button"
        onClick={() => hrefsReady && window.location.assign(webcalUrl)}
        disabled={matches.length === 0 || !hrefsReady}
        className={cn(
          'inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition',
          matches.length === 0 || !hrefsReady ? 'pointer-events-none opacity-50 bg-[var(--surface)] text-[var(--muted)]' : 'bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] hover:bg-[rgba(148,163,184,0.14)]'
        )}
      >
        {labels.appleDownload}
      </button>
      <button
        type="button"
        onClick={() => hrefsReady && window.location.assign(webcalUrl)}
        disabled={matches.length === 0 || !hrefsReady}
        className={cn(
          'inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition',
          matches.length === 0 || !hrefsReady ? 'pointer-events-none opacity-50 bg-[var(--surface)] text-[var(--muted)]' : 'bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] hover:bg-[rgba(148,163,184,0.14)]'
        )}
      >
        {labels.androidDownload}
      </button>
    </div>
  );
}
