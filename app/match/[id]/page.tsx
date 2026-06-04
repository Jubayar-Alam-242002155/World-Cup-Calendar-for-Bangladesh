import { getMatchById } from '../../../src/data/matches';
import { getTeamBySlug } from '../../../src/data/teams';
import MatchDetailContent from '../../../src/components/MatchDetailContent';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return Array.from({ length: 50 }, (_, index) => ({ id: `${index + 1}` }));
}

export function generateMetadata({ params }: any) {
  const match = getMatchById(Number(params.id));
  if (!match) {
    return { title: 'Match not found' };
  }

  const homeTeam = getTeamBySlug(match.homeTeam)?.name ?? match.homeTeam;
  const awayTeam = getTeamBySlug(match.awayTeam)?.name ?? match.awayTeam;

  return {
    title: `${homeTeam} vs ${awayTeam} | World Cup 2026 Bangladesh Time`,
    description: `Match details and countdown for ${homeTeam} vs ${awayTeam} in Bangladesh time.`,
    openGraph: {
      title: `${homeTeam} vs ${awayTeam} | World Cup 2026`,
      description: `Bangladesh kickoff schedule, stadium details, and event countdown.`
    }
  };
}

export default function MatchPage({ params }: any) {
  const match = getMatchById(Number(params.id));

  if (!match) {
    notFound();
  }

  return <MatchDetailContent match={match} />;
}
