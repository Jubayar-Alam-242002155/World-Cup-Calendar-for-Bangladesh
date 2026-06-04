'use client';

import Link from 'next/link';
import Badge from './ui/badge';
import Card from './ui/card';
import Button from './ui/button';
import Countdown from './Countdown';
import { Match } from '../data/matches';
import { getTeamBySlug, getFlagUrl } from '../data/teams';
import { formatBangladeshTime } from '../lib/time';

interface MatchDetailContentProps {
  match: Match;
}

export default function MatchDetailContent({ match }: MatchDetailContentProps) {
  const homeTeam = getTeamBySlug(match.homeTeam);
  const awayTeam = getTeamBySlug(match.awayTeam);

  return (
    <main className="container py-8">
      <section className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Card className="rounded-[2rem] p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-sky-300">{match.stage}</div>
                <h1 className="mt-3 text-4xl font-semibold text-white">{homeTeam?.name ?? match.homeTeam} vs {awayTeam?.name ?? match.awayTeam}</h1>
                <p className="mt-3 text-slate-400">{formatBangladeshTime(match.utcKickoff, "eeee, MMMM d 'at' h:mm a")} • Asia/Dhaka</p>
              </div>
              <div className="grid gap-4 rounded-3xl border border-slate-800/90 bg-slate-950/70 p-4 text-center">
                <div className="text-xs uppercase tracking-[0.25em] text-sky-300">Kickoff</div>
                <div className="text-3xl font-semibold text-white">{formatBangladeshTime(match.utcKickoff, 'p')}</div>
                <div className="text-sm uppercase text-slate-400">Bangladesh time</div>
              </div>
            </div>
          </Card>

          <Card className="grid gap-6 md:grid-cols-2">
            <div>
              <div className="text-sm uppercase tracking-[0.3em] text-slate-400">Stadium</div>
              <div className="mt-2 text-lg font-semibold text-white">{match.stadium}</div>
            </div>
            <div>
              <div className="text-sm uppercase tracking-[0.3em] text-slate-400">Host City</div>
              <div className="mt-2 text-lg font-semibold text-white">{match.city}</div>
            </div>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            {[homeTeam, awayTeam].map((team) =>
              team ? (
                <Card key={team.slug} className="flex items-center gap-4">
                  <img src={getFlagUrl(team.code)} alt={`${team.name} flag`} className="h-10 w-14 rounded-xl object-cover" />
                  <div>
                    <div className="text-sm uppercase tracking-[0.2em] text-slate-400">{team.region}</div>
                    <div className="mt-1 text-xl font-semibold text-white">{team.name}</div>
                  </div>
                </Card>
              ) : null
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Countdown target={match.utcKickoff} label="Match kickoff" subtitle="Countdown to this match in Bangladesh time." />
            <div className="md:col-span-2 rounded-3xl border border-slate-800/90 bg-slate-950/70 p-6">
              <div className="text-sm uppercase tracking-[0.3em] text-sky-300">More actions</div>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Button onClick={() => window.history.back()}>Back</Button>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center rounded-full bg-slate-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-600"
                >
                  Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
