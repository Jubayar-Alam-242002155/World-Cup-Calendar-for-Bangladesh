'use client';

import Button from './ui/button';
import Input from './ui/input';
import { Team } from '../data/teams';

interface TeamFilterProps {
  teams: Team[];
  selectedSlugs: string[];
  onSelectionChange: (slugs: string[]) => void;
  searchValue: string;
  onSearchChange: (value: string) => void;
  labels: Record<string, string>;
}

export default function TeamFilter({ teams, selectedSlugs, onSelectionChange, searchValue, onSearchChange, labels }: TeamFilterProps) {
  const filteredTeams = teams.filter((team) => team.name.toLowerCase().includes(searchValue.toLowerCase()));
  const allSelected = selectedSlugs.length === teams.length;
  const toggleLabel = allSelected ? labels.deselectAll ?? 'Deselect all teams' : labels.selectAll;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
        <Input value={searchValue} onChange={(event) => onSearchChange(event.target.value)} placeholder={labels.searchPlaceholder} />
        <Button variant="secondary" onClick={() => onSelectionChange(allSelected ? [] : teams.map((team) => team.slug))}>
          {toggleLabel}
        </Button>
      </div>

      <div className="grid gap-2 md:grid-cols-2">
        {filteredTeams.map((team) => {
          const isSelected = selectedSlugs.includes(team.slug);
          return (
            <button
              key={team.slug}
              type="button"
              onClick={() => {
                const next = isSelected ? selectedSlugs.filter((slug) => slug !== team.slug) : [...selectedSlugs, team.slug];
                onSelectionChange(next);
              }}
              className={`group flex items-center justify-between rounded-3xl border px-4 py-3 text-left transition ${isSelected ? 'border-sky-400 bg-slate-900/80' : 'border-slate-700 bg-slate-950/70 hover:border-slate-500 hover:bg-slate-900/70'}`}>
              <div>
                <div className="text-sm font-semibold text-slate-100">{team.name}</div>
                <div className="mt-1 text-xs text-slate-400">{team.region}</div>
              </div>
              <div className="text-xl">{team.flag}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
