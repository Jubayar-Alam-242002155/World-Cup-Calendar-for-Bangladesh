import { allTeams, getTeamBySlug } from '../../../src/data/teams';
import { getMatchesByTeamSlug } from '../../../src/data/matches';
import TeamPageContent from '../../../src/components/TeamPageContent';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return allTeams.map((team) => ({ slug: team.slug }));
}

export function generateMetadata({ params }: any) {
  const team = getTeamBySlug(params.slug);
  if (!team) {
    return { title: 'Team not found' };
  }

  return {
    title: `${team.name} World Cup 2026 Schedule Bangladesh Time`,
    description: `See all ${team.name} matches in World Cup 2026 with kickoffs in Bangladesh time, stadiums, cities, and calendar export.`,
    openGraph: {
      title: `${team.name} World Cup 2026 Schedule`,
      description: `Bangladesh time schedule, countdown, and calendar export for ${team.name}.`
    }
  };
}

export default function TeamPage({ params }: any) {
  const team = getTeamBySlug(params.slug);

  if (!team) {
    notFound();
  }

  const matches = getMatchesByTeamSlug(team.slug);

  return <TeamPageContent team={team} matches={matches} />;
}
