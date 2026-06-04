'use client';

import { useEffect, useState } from 'react';
import { differenceInSeconds, parseISO } from 'date-fns';

interface CountdownProps {
  target: string;
  label: string;
  subtitle?: string;
}

function formatInterval(seconds: number) {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${days}d ${hours}h ${minutes}m ${secs}s`;
}

export default function Countdown({ target, label, subtitle }: CountdownProps) {
  const [remaining, setRemaining] = useState(() => {
    const diff = differenceInSeconds(parseISO(target), new Date());
    return diff > 0 ? diff : 0;
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const diff = differenceInSeconds(parseISO(target), new Date());
      setRemaining(diff > 0 ? diff : 0);
    }, 1000);
    return () => clearInterval(interval);
  }, [target]);

  return (
    <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-6 shadow-glow">
      <div className="text-sm uppercase tracking-[0.3em] text-sky-300">{label}</div>
      <div className="mt-3 text-3xl font-semibold text-white">{formatInterval(remaining)}</div>
      {subtitle ? <p className="mt-2 text-sm text-slate-400">{subtitle}</p> : null}
    </div>
  );
}
