import { allTeams } from './teams';

export type Match = {
  id: number;
  homeTeam: string;
  awayTeam: string;
  stadium: string;
  city: string;
  utcKickoff: string;
  stage: string;
};

export const matches: Match[] = [
  { id: 1, homeTeam: 'argentina', awayTeam: 'japan', stadium: 'MetLife Stadium', city: 'East Rutherford', utcKickoff: '2026-06-11T18:00:00Z', stage: 'Group Stage' },
  { id: 2, homeTeam: 'brazil', awayTeam: 'belgium', stadium: 'SoFi Stadium', city: 'Inglewood', utcKickoff: '2026-06-12T21:00:00Z', stage: 'Group Stage' },
  { id: 3, homeTeam: 'france', awayTeam: 'spain', stadium: 'AT&T Stadium', city: 'Arlington', utcKickoff: '2026-06-13T19:00:00Z', stage: 'Group Stage' },
  { id: 4, homeTeam: 'england', awayTeam: 'germany', stadium: 'NRG Stadium', city: 'Houston', utcKickoff: '2026-06-14T20:00:00Z', stage: 'Group Stage' },
  { id: 5, homeTeam: 'usa', awayTeam: 'mexico', stadium: 'Mercedes-Benz Stadium', city: 'Atlanta', utcKickoff: '2026-06-15T18:00:00Z', stage: 'Group Stage' },
  { id: 6, homeTeam: 'canada', awayTeam: 'australia', stadium: 'BC Place', city: 'Vancouver', utcKickoff: '2026-06-16T20:00:00Z', stage: 'Group Stage' },
  { id: 7, homeTeam: 'morocco', awayTeam: 'croatia', stadium: 'Gillette Stadium', city: 'Foxborough', utcKickoff: '2026-06-17T21:00:00Z', stage: 'Group Stage' },
  { id: 8, homeTeam: 'senegal', awayTeam: 'south-korea', stadium: 'Levi’s Stadium', city: 'Santa Clara', utcKickoff: '2026-06-18T22:00:00Z', stage: 'Group Stage' },
  { id: 9, homeTeam: 'portugal', awayTeam: 'netherlands', stadium: 'MetLife Stadium', city: 'East Rutherford', utcKickoff: '2026-06-19T21:00:00Z', stage: 'Group Stage' },
  { id: 10, homeTeam: 'switzerland', awayTeam: 'denmark', stadium: 'Hard Rock Stadium', city: 'Miami Gardens', utcKickoff: '2026-06-20T20:00:00Z', stage: 'Group Stage' },
  { id: 11, homeTeam: 'colombia', awayTeam: 'ghana', stadium: 'Emirates Stadium', city: 'London', utcKickoff: '2026-06-21T19:00:00Z', stage: 'Group Stage' },
  { id: 12, homeTeam: 'uruguay', awayTeam: 'nigeria', stadium: 'Rose Bowl Stadium', city: 'Pasadena', utcKickoff: '2026-06-22T18:00:00Z', stage: 'Group Stage' },
  { id: 13, homeTeam: 'argentina', awayTeam: 'brazil', stadium: 'SoFi Stadium', city: 'Inglewood', utcKickoff: '2026-06-27T20:00:00Z', stage: 'Round of 32' },
  { id: 14, homeTeam: 'france', awayTeam: 'england', stadium: 'NRG Stadium', city: 'Houston', utcKickoff: '2026-06-28T21:00:00Z', stage: 'Round of 32' },
  { id: 15, homeTeam: 'usa', awayTeam: 'canada', stadium: 'AT&T Stadium', city: 'Arlington', utcKickoff: '2026-06-29T18:00:00Z', stage: 'Round of 32' },
  { id: 16, homeTeam: 'japan', awayTeam: 'south-korea', stadium: 'Levi’s Stadium', city: 'Santa Clara', utcKickoff: '2026-06-30T19:00:00Z', stage: 'Round of 32' },
  { id: 17, homeTeam: 'netherlands', awayTeam: 'portugal', stadium: 'Mercedes-Benz Stadium', city: 'Atlanta', utcKickoff: '2026-07-02T21:00:00Z', stage: 'Round of 16' },
  { id: 18, homeTeam: 'germany', awayTeam: 'brazil', stadium: 'Gillette Stadium', city: 'Foxborough', utcKickoff: '2026-07-03T20:00:00Z', stage: 'Round of 16' },
  { id: 19, homeTeam: 'morocco', awayTeam: 'argentina', stadium: 'Rose Bowl Stadium', city: 'Pasadena', utcKickoff: '2026-07-05T22:00:00Z', stage: 'Quarterfinal' },
  { id: 20, homeTeam: 'spain', awayTeam: 'france', stadium: 'Hard Rock Stadium', city: 'Miami Gardens', utcKickoff: '2026-07-06T19:00:00Z', stage: 'Quarterfinal' },
  { id: 21, homeTeam: 'argentina', awayTeam: 'france', stadium: 'AT&T Stadium', city: 'Arlington', utcKickoff: '2026-07-11T20:00:00Z', stage: 'Semifinal' },
  { id: 22, homeTeam: 'brazil', awayTeam: 'england', stadium: 'NRG Stadium', city: 'Houston', utcKickoff: '2026-07-12T22:00:00Z', stage: 'Semifinal' },
  { id: 23, homeTeam: 'argentina', awayTeam: 'brazil', stadium: 'MetLife Stadium', city: 'East Rutherford', utcKickoff: '2026-07-18T19:00:00Z', stage: 'Final' }
];

export const getMatchById = (id: number) => matches.find((match) => match.id === id);
export const getMatchesByTeamSlug = (slug: string) => matches.filter((match) => match.homeTeam === slug || match.awayTeam === slug);
export const getMatchesByIds = (ids: number[]) => matches.filter((match) => ids.includes(match.id));
export const getAllMatchIds = () => matches.map((match) => match.id);
export const matchWithTeam = (match: Match) => ({ ...match, homeTeamName: allTeams.find((team) => team.slug === match.homeTeam)?.name ?? match.homeTeam, awayTeamName: allTeams.find((team) => team.slug === match.awayTeam)?.name ?? match.awayTeam });
