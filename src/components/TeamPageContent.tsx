'use client';

import Link from 'next/link';
import Button from './ui/button';
import Card from './ui/card';
import Badge from './ui/badge';
import CalendarExportControls from './CalendarExportControls';
import { Team } from '../data/teams';
import { Match } from '../data/matches';
import { formatBangladeshTimeShort } from '../lib/time';
import { labels } from '../lib/i18n';

interface TeamPageContentProps {
  team: Team;
  matches: Match[];
}

export default function TeamPageContent({ team, matches }: TeamPageContentProps) {
  const pageLabels = labels.en;
  return (
    <main className="container py-8">
      <section className="mb-10 grid gap-6 rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 shadow-glow">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-sky-400">{team.region}</div>
            <h1 className="mt-2 text-4xl font-semibold text-white">{team.name}</h1>
            <p className="mt-3 max-w-2xl text-slate-300">{team.description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-5xl">{team.flag}</span>
            <Badge>{team.short}</Badge>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <div className="text-sm text-slate-400">{pageLabels.teamSchedule}</div>
            <div className="mt-4 text-3xl font-semibold text-white">{matches.length} matches</div>
            <p className="mt-2 text-slate-400">All times are shown in Bangladesh time (Asia/Dhaka).</p>
          </Card>
          <CalendarExportControls matches={matches} labels={pageLabels} />
        </div>
      </section>

      <section className="grid gap-4">
        {matches.length === 0 ? (
          <Card className="text-slate-300">No matches are scheduled yet for this team.</Card>
        ) : (
          matches.map((match) => (
            <Card key={match.id} className="group hover:border-sky-400/80">
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
                <div>
                  <div className="text-base uppercase tracking-[0.2em] text-sky-300">{match.stage}</div>
                  <h2 className="mt-2 text-2xl font-semibold text-white">
                    {match.homeTeam.toUpperCase()} vs {match.awayTeam.toUpperCase()}
                  </h2>
                  <p className="mt-2 text-slate-400">{formatBangladeshTimeShort(match.utcKickoff)} · {match.stadium}, {match.city}</p>
                </div>
                <div className="flex flex-col items-start gap-3 sm:items-end">
                  <Link href={`/match/${match.id}`} className="text-sky-300 hover:text-sky-100">
                    View match details
                  </Link>
                  <Link
                    href={`/match/${match.id}`}
                    className="inline-flex items-center justify-center rounded-full bg-slate-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-600"
                  >
                    {pageLabels.matchDetails}
                  </Link>
                </div>
              </div>
            </Card>
          ))
        )}
      </section>
    </main>
  );
}
