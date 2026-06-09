import { Owner, Team, Match, MatchEvent, SweepstakeOverview } from './model';

export const owners: Owner[] = [
  { id: 'willie', name: 'Willie', slug: 'willie', teams: ['Spain', 'Belgium', 'Croatia', 'Paraguay', 'Democratic Republic of the Congo', 'Saudi Arabia'] },
  { id: 'tracey', name: 'Tracey', slug: 'tracey', teams: ['Netherlands', 'Uruguay', 'Canada', 'Korea Republic', 'Bosnia and Herzegovina', 'Iraq'] },
  { id: 'lucy', name: 'Lucy', slug: 'lucy', teams: ['Brazil', 'Mexico', 'Sweden', 'Scotland', 'Australia', 'Haiti'] },
  { id: 'holly', name: 'Holly', slug: 'holly', teams: ['France', 'United States', 'Switzerland', 'Czechia', 'Panama', 'New Zealand'] },
  { id: 'alice', name: 'Alice', slug: 'alice', teams: ['Germany', 'Japan', 'Senegal', 'Côte d'Ivoire', 'Qatar', 'Cape Verde'] },
  { id: 'patrick', name: 'Patrick', slug: 'patrick', teams: ['England', 'Colombia', 'Austria', 'Egypt', 'Iran', 'Jordan'] },
  { id: 'luke-oc', name: 'Luke O\'C', slug: 'luke-oc', teams: ['Portugal', 'Morocco', 'Ecuador', 'Algeria', 'Tunisia', 'Curaçao'] },
  { id: 'luke-k', name: 'Luke K', slug: 'luke-k', teams: ['Argentina', 'Norway', 'Türkiye', 'Ghana', 'Uzbekistan', 'South Africa'] },
];

export const teamAliases: Record<string, string> = {
  US: 'United States',
  USA: 'United States',
  'United States of America': 'United States',
  'South Korea': 'Korea Republic',
  Korea: 'Korea Republic',
  Czech: 'Czechia',
  'Czech Republic': 'Czechia',
  Turkey: 'Türkiye',
  Turkiye: 'Türkiye',
  'Ivory Coast': 'Côte d'Ivoire',
  'Cote d'Ivoire': 'Côte d'Ivoire',
  'Cote dIvoire': 'Côte d'Ivoire',
  Bosnia: 'Bosnia and Herzegovina',
  'Bosnia & Herzegovina': 'Bosnia and Herzegovina',
  'DR Congo': 'Democratic Republic of the Congo',
  DRC: 'Democratic Republic of the Congo',
  'Congo DR': 'Democratic Republic of the Congo',
  Curacao: 'Curaçao',
};

export const teamFlags: Record<string, string> = {
  Spain: '🇪🇸',
  Belgium: '🇧🇪',
  Croatia: '🇭🇷',
  Paraguay: '🇵🇾',
  'Democratic Republic of the Congo': '🇨🇩',
  'Saudi Arabia': '🇸🇦',
  Netherlands: '🇳🇱',
  Uruguay: '🇺🇾',
  Canada: '🇨🇦',
  'Korea Republic': '🇰🇷',
  'Bosnia and Herzegovina': '🇧🇦',
  Iraq: '🇮🇶',
  Brazil: '🇧🇷',
  Mexico: '🇲🇽',
  Sweden: '🇸🇪',
  Scotland: '🏴',
  Australia: '🇦🇺',
  Haiti: '🇭🇹',
  France: '🇫🇷',
  'United States': '🇺🇸',
  Switzerland: '🇨🇭',
  Czechia: '🇨🇿',
  Panama: '🇵🇦',
  'New Zealand': '🇳🇿',
  Germany: '🇩🇪',
  Japan: '🇯🇵',
  Senegal: '🇸🇳',
  'Côte d'Ivoire': '🇨🇮',
  Qatar: '🇶🇦',
  'Cape Verde': '🇨🇻',
  England: '🏴',
  Colombia: '🇨🇴',
  Austria: '🇦🇹',
  Egypt: '🇪🇬',
  Iran: '🇮🇷',
  Jordan: '🇯🇴',
  Portugal: '🇵🇹',
  Morocco: '🇲🇦',
  Ecuador: '🇪🇨',
  Algeria: '🇩🇿',
  Tunisia: '🇹🇳',
  'Curaçao': '🇨🇼',
  Argentina: '🇦🇷',
  Norway: '🇳🇴',
  'Türkiye': '🇹🇷',
  Ghana: '🇬🇭',
  Uzbekistan: '🇺🇿',
  'South Africa': '🇿🇦',
};

export const teams: Team[] = owners.flatMap((owner) =>
  owner.teams.map((name, index) => ({
    id: `${owner.id}-${name.toLowerCase().replace(/[^a-z]+/g, '-')}`,
    name,
    aliases: [name, teamAliases[name] ?? name].filter(Boolean),
    flag: teamFlags[name] ?? '',
    group: String.fromCharCode(65 + (index % 12)),
    ownerId: owner.id,
    status: 'alive',
    goalsFor: 0,
    goalsAgainst: 0,
    points: 0,
  }))
);

export const liveMatches: Match[] = [
  {
    id: 'm1',
    home: 'Spain',
    away: 'Cape Verde',
    homeScore: 2,
    awayScore: 1,
    minute: "62'",
    stage: 'Group H',
    owners: ['willie', 'alice'],
    status: 'live',
  },
  {
    id: 'm2',
    home: 'Brazil',
    away: 'Canada',
    homeScore: 1,
    awayScore: 0,
    minute: "47'",
    stage: 'Group D',
    owners: ['lucy', 'tracey'],
    status: 'live',
  },
];

export const upcomingMatches: Match[] = [
  { id: 'u1', home: 'Argentina', away: 'Morocco', homeScore: 0, awayScore: 0, minute: '', stage: 'Group C', owners: ['luke-k', 'luke-oc'], status: 'upcoming' },
  { id: 'u2', home: 'France', away: 'Qatar', homeScore: 0, awayScore: 0, minute: '', stage: 'Group F', owners: ['holly', 'alice'], status: 'upcoming' },
];

export const events: MatchEvent[] = [
  { id: 'e1', type: 'GOAL', summary: 'Spain score — Willie is gaining points.' },
  { id: 'e2', type: 'GOAL', summary: 'Brazil strike first — Lucy is thriving.' },
  { id: 'e3', type: 'FULL_TIME', summary: 'Australia hold on in their opener.' },
];

export function getOwnerByTeam(teamName: string) {
  return owners.find((owner) => owner.teams.includes(teamName));
}

export function getSweepstakeOverview(): SweepstakeOverview {
  return {
    owners: owners.map((owner) => {
      const ownedTeams = teams.filter((team) => team.ownerId === owner.id);
      return {
        id: owner.id,
        name: owner.name,
        aliveCount: ownedTeams.filter((team) => team.status !== 'eliminated').length,
        knockoutCount: ownedTeams.filter((team) => team.status === 'qualified').length,
        points: ownedTeams.reduce((sum, team) => sum + team.points, 0),
        goals: ownedTeams.reduce((sum, team) => sum + team.goalsFor, 0),
      };
    }),
    liveMatches,
    upcomingMatches,
    events,
  };
}
