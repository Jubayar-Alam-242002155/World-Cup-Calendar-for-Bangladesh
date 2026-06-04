'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { format } from 'date-fns';
import { allTeams } from '../data/teams';
import { matches, Match } from '../data/matches';
import { labels, LocaleKey } from '../lib/i18n';
import { formatBangladeshTime, formatBangladeshTimeShort } from '../lib/time';
import Button from './ui/button';
import Card from './ui/card';
import Badge from './ui/badge';
import Input from './ui/input';
import TeamFilter from './TeamFilter';
import Countdown from './Countdown';
import CalendarExportControls from './CalendarExportControls';

const VIEWS = ['monthly', 'list', 'timeline'] as const;

type ViewType = (typeof VIEWS)[number];

function getMonthLabel(date: Date) {
  return format(date, 'MMMM yyyy');
}

export default function HomePage() {
  const [locale, setLocale] = useState<LocaleKey>('en');
  const [darkMode, setDarkMode] = useState(true);
  const [selectedTeams, setSelectedTeams] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [view, setView] = useState<ViewType>('monthly');

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('wc2026-theme');
    const savedLocale = window.localStorage.getItem('wc2026-locale') as LocaleKey | null;

    if (savedTheme === 'light') {
      setDarkMode(false);
    }
    if (savedLocale) {
      setLocale(savedLocale);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    window.localStorage.setItem('wc2026-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    window.localStorage.setItem('wc2026-locale', locale);
  }, [locale]);

  const trans = labels[locale];

  const selectedMatches = useMemo(() => {
    if (!selectedTeams.length) return [];
    return matches.filter((match) => selectedTeams.includes(match.homeTeam) || selectedTeams.includes(match.awayTeam));
  }, [selectedTeams]);

  const sortedMatches = useMemo(() => [...selectedMatches].sort((a, b) => new Date(a.utcKickoff).getTime() - new Date(b.utcKickoff).getTime()), [selectedMatches]);

  const nextMatch = sortedMatches.find((match) => new Date(match.utcKickoff) > new Date());
  const worldCupStart = matches.reduce((earliest, match) => (new Date(match.utcKickoff) < new Date(earliest.utcKickoff) ? match : earliest), matches[0]);
  const finalMatch = matches.find((match) => match.stage === 'Final') ?? matches[matches.length - 1];

  const groupedByMonth = useMemo(() => {
    return sortedMatches.reduce<Record<string, Match[]>>((acc, match) => {
      const month = getMonthLabel(new Date(match.utcKickoff));
      acc[month] = acc[month] ?? [];
      acc[month].push(match);
      return acc;
    }, {});
  }, [sortedMatches]);

  return (
    <main className="min-h-screen">
      <section className="container py-10">
        <div className="grid gap-8 rounded-[2rem] border border-slate-800/90 bg-slate-950/75 p-8 shadow-glow">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="space-y-4">
              <span className="inline-flex rounded-full bg-sky-500/15 px-4 py-2 text-sm uppercase tracking-[0.35em] text-sky-300">Bangladesh first World Cup hub</span>
              <h1 className="text-4xl font-semibold text-white sm:text-5xl">World Cup 2026 Bangladesh Calendar</h1>
              <p className="max-w-2xl text-lg text-slate-300">{trans.subtitle}</p>
              <div className="grid gap-4 sm:grid-cols-3">
                <Card className="p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{trans.worldCupStart}</p>
                  <p className="mt-3 text-2xl font-semibold text-white">{formatBangladeshTime(worldCupStart.utcKickoff, "dd MMM yyyy, p")}</p>
                </Card>
                <Card className="p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{trans.nextMatch}</p>
                  <p className="mt-3 text-2xl font-semibold text-white">{nextMatch ? formatBangladeshTime(nextMatch.utcKickoff, "dd MMM, p") : 'All matches completed'}</p>
                </Card>
                <Card className="p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{trans.finalCountdown}</p>
                  <p className="mt-3 text-2xl font-semibold text-white">{finalMatch ? formatBangladeshTime(finalMatch.utcKickoff, "dd MMM, p") : '-'}</p>
                </Card>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-sky-400">{trans.language}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <Button variant={locale === 'en' ? 'default' : 'secondary'} onClick={() => setLocale('en')}>
                        {trans.english}
                      </Button>
                      <Button variant={locale === 'bn' ? 'default' : 'secondary'} onClick={() => setLocale('bn')}>
                        {trans.bengali}
                      </Button>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{trans.darkMode}</p>
                    <Button variant={darkMode ? 'default' : 'secondary'} onClick={() => setDarkMode((prev) => !prev)}>
                      {darkMode ? 'On' : 'Off'}
                    </Button>
                  </div>
                </div>
                <div className="grid gap-3">
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-300">
                    Choose your favorite teams and build a Bangladesh-time schedule with exports for Google, Apple, and Outlook.
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    {VIEWS.map((value) => {
                      const viewLabel = value === 'monthly' ? trans.monthlyView : value === 'list' ? trans.listView : trans.timelineView;
                      return (
                        <Button key={value} variant={view === value ? 'default' : 'secondary'} onClick={() => setView(value)}>
                          {viewLabel}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-6">
              <Card>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-white">{trans.selectedTeams}</h2>
                    <p className="mt-3 text-slate-400">{selectedTeams.length} teams selected · {selectedMatches.length} matches available</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Button variant="secondary" onClick={() => setSelectedTeams(allTeams.map((team) => team.slug))}>
                      {trans.selectAll}
                    </Button>
                    <Button variant="ghost" onClick={() => setSelectedTeams([])}>
                      {trans.deselectAll}
                    </Button>
                  </div>
                </div>
              </Card>

              <Card>
                <TeamFilter
                  teams={allTeams}
                  selectedSlugs={selectedTeams}
                  onSelectionChange={setSelectedTeams}
                  searchValue={search}
                  onSearchChange={setSearch}
                  labels={trans}
                />
              </Card>

              <Card>
                <CalendarExportControls matches={selectedMatches} labels={trans} />
              </Card>
            </div>

            <section className="space-y-6">
              {view === 'monthly' && (
                <div className="space-y-6">
                  {sortedMatches.length === 0 ? (
                    <Card className="text-slate-400">Select teams to see matches in Bangladesh time.</Card>
                  ) : (
                    Object.entries(groupedByMonth).map(([month, entries]) => (
                      <Card key={month} className="space-y-4">
                        <h3 className="text-xl font-semibold text-white">{month}</h3>
                        <div className="grid gap-4">
                          {entries.map((match) => (
                            <div key={match.id} className="grid gap-3 rounded-3xl border border-slate-800/80 bg-slate-900/80 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
                              <div>
                                <div className="text-sm uppercase tracking-[0.2em] text-slate-400">{match.stage}</div>
                                <div className="mt-2 text-lg font-semibold text-white">
                                  {match.homeTeam.toUpperCase()} vs {match.awayTeam.toUpperCase()}
                                </div>
                                <p className="mt-2 text-slate-400">{formatBangladeshTimeShort(match.utcKickoff)} · {match.stadium}, {match.city}</p>
                              </div>
                              <Link
                                href={`/match/${match.id}`}
                                className="inline-flex items-center justify-center rounded-full bg-slate-800 px-4 py-2 text-sm text-sky-300 transition hover:bg-slate-700"
                              >
                                Details
                              </Link>
                            </div>
                          ))}
                        </div>
                      </Card>
                    ))
                  )}
                </div>
              )}

              {view === 'list' && (
                <Card>
                  {sortedMatches.length === 0 ? (
                    <div className="text-slate-400">Select teams to populate the list view.</div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="min-w-full border-separate border-spacing-y-3 text-left text-sm">
                        <thead>
                          <tr className="text-slate-400">
                            <th className="px-4 py-3">Match</th>
                            <th className="px-4 py-3">Kickoff</th>
                            <th className="px-4 py-3">Stage</th>
                            <th className="px-4 py-3">Venue</th>
                          </tr>
                        </thead>
                        <tbody>
                          {sortedMatches.map((match) => (
                            <tr key={match.id} className="bg-slate-950/80 transition hover:bg-slate-900">
                              <td className="px-4 py-4 font-semibold text-white">
                                {match.homeTeam.toUpperCase()} vs {match.awayTeam.toUpperCase()}
                              </td>
                              <td className="px-4 py-4 text-slate-300">{formatBangladeshTimeShort(match.utcKickoff)}</td>
                              <td className="px-4 py-4 text-slate-300">{match.stage}</td>
                              <td className="px-4 py-4 text-slate-300">{match.stadium}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </Card>
              )}

              {view === 'timeline' && (
                <Card className="space-y-4">
                  {sortedMatches.length === 0 ? (
                    <div className="text-slate-400">Select teams to build the timeline schedule.</div>
                  ) : (
                    sortedMatches.map((match) => (
                      <div key={match.id} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <div className="text-sm uppercase tracking-[0.2em] text-sky-400">
                              {formatBangladeshTime(new Date(match.utcKickoff).toISOString(), 'eeee')}
                            </div>
                            <h3 className="mt-1 text-xl font-semibold text-white">
                              {match.homeTeam.toUpperCase()} vs {match.awayTeam.toUpperCase()}
                            </h3>
                          </div>
                          <div className="text-sm text-slate-300">{formatBangladeshTimeShort(match.utcKickoff)}</div>
                        </div>
                        <p className="mt-3 text-slate-400">
                          {match.stage} · {match.stadium}, {match.city}
                        </p>
                      </div>
                    ))
                  )}
                </Card>
              )}
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
