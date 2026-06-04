export type Team = {
  slug: string;
  name: string;
  short: string;
  code: string;
  region: string;
  description: string;
  flag: string;
};

export const allTeams: Team[] = [
  { slug: 'argentina', name: 'Argentina', short: 'ARG', code: 'ar', region: 'CONMEBOL', description: 'Six-time champions with a history of late drama and blistering attack.', flag: '🇦🇷' },
  { slug: 'brazil', name: 'Brazil', short: 'BRA', code: 'br', region: 'CONMEBOL', description: 'Five-time winners with samba flair and world-class talent across every line.', flag: '🇧🇷' },
  { slug: 'france', name: 'France', short: 'FRA', code: 'fr', region: 'UEFA', description: 'A dynamic squad balancing experience, pace, and a relentless winning culture.', flag: '🇫🇷' },
  { slug: 'england', name: 'England', short: 'ENG', code: 'gb', region: 'UEFA', description: 'Talented young core and a nation chasing its first trophy since 1966.', flag: '🏴' },
  { slug: 'germany', name: 'Germany', short: 'GER', code: 'de', region: 'UEFA', description: 'Tactical precision, depth, and efficiency make them perennial contenders.', flag: '🇩🇪' },
  { slug: 'spain', name: 'Spain', short: 'ESP', code: 'es', region: 'UEFA', description: 'Possession masters with an eye for intricate passing and late surges.', flag: '🇪🇸' },
  { slug: 'portugal', name: 'Portugal', short: 'POR', code: 'pt', region: 'UEFA', description: 'Blend of flair and resilience with a reputation for clutch performances.', flag: '🇵🇹' },
  { slug: 'netherlands', name: 'Netherlands', short: 'NED', code: 'nl', region: 'UEFA', description: 'A skilled attacking team with a strong tradition of total football.', flag: '🇳🇱' },
  { slug: 'japan', name: 'Japan', short: 'JPN', code: 'jp', region: 'AFC', description: 'Organized, fast, and capable of pulling shocks with disciplined pressing.', flag: '🇯🇵' },
  { slug: 'south-korea', name: 'South Korea', short: 'KOR', code: 'kr', region: 'AFC', description: 'A hardworking side with energetic wings and rapid transitions.', flag: '🇰🇷' },
  { slug: 'senegal', name: 'Senegal', short: 'SEN', code: 'sn', region: 'CAF', description: 'Physical, athletic, and always a threat on fast counterattacks.', flag: '🇸🇳' },
  { slug: 'morocco', name: 'Morocco', short: 'MAR', code: 'ma', region: 'CAF', description: 'Strong defensive foundation and creative play from midfield.', flag: '🇲🇦' },
  { slug: 'usa', name: 'USA', short: 'USA', code: 'us', region: 'CONCACAF', description: 'Young, powerful squad with growing confidence on the world stage.', flag: '🇺🇸' },
  { slug: 'canada', name: 'Canada', short: 'CAN', code: 'ca', region: 'CONCACAF', description: 'Quick attackers and rising talent aiming to shape their first deep run.', flag: '🇨🇦' },
  { slug: 'mexico', name: 'Mexico', short: 'MEX', code: 'mx', region: 'CONCACAF', description: 'Technical flair and passionate support make them a tough opponent.', flag: '🇲🇽' },
  { slug: 'australia', name: 'Australia', short: 'AUS', code: 'au', region: 'AFC', description: 'Resilient and physical, always prepared for intense knockout battles.', flag: '🇦🇺' },
  { slug: 'switzerland', name: 'Switzerland', short: 'SUI', code: 'ch', region: 'UEFA', description: 'Defensive discipline and strong team unity form the core of their game.', flag: '🇨🇭' },
  { slug: 'croatia', name: 'Croatia', short: 'CRO', code: 'hr', region: 'UEFA', description: 'Midfield maestros with experience in deep tournament runs.', flag: '🇭🇷' },
  { slug: 'belgium', name: 'Belgium', short: 'BEL', code: 'be', region: 'UEFA', description: 'A golden generation built on attacking creativity and game intelligence.', flag: '🇧🇪' },
  { slug: 'colombia', name: 'Colombia', short: 'COL', code: 'co', region: 'CONMEBOL', description: 'Skillful and explosive, especially when attacking down the wings.', flag: '🇨🇴' },
  { slug: 'uruguay', name: 'Uruguay', short: 'URU', code: 'uy', region: 'CONMEBOL', description: 'A compact, aggressive team that thrives on big-match mentality.', flag: '🇺🇾' },
  { slug: 'ghana', name: 'Ghana', short: 'GHA', code: 'gh', region: 'CAF', description: 'Quick, physical, and capable of disrupting the opposition with sharp press.', flag: '🇬🇭' },
  { slug: 'nigeria', name: 'Nigeria', short: 'NGA', code: 'ng', region: 'CAF', description: 'Energetic wingers and a reputation for dramatic, high-scoring contests.', flag: '🇳🇬' },
  { slug: 'denmark', name: 'Denmark', short: 'DEN', code: 'dk', region: 'UEFA', description: 'Structured, efficient, and built on a strong defensive spine.', flag: '🇩🇰' }
];

export const getTeamBySlug = (slug: string) => allTeams.find((team) => team.slug === slug);

export const getTeamLabel = (slug: string) => getTeamBySlug(slug)?.name ?? slug;

export const getFlagUrl = (code: string) => `https://flagcdn.com/w80/${code.toLowerCase()}.png`;
