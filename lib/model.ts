export type Owner = {
  id: string;
  name: string;
  slug: string;
  teams: string[];
};

export type TeamStatus = 'alive' | 'live' | 'qualified' | 'at-risk' | 'eliminated' | 'winner';

export type Team = {
  id: string;
  name: string;
  aliases: string[];
  flag: string;
  fifaCode?: string;
  group: string;
  ownerId: string;
  status: TeamStatus;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
};

export type MatchEvent = {
  id: string;
  summary: string;
  type: 'GOAL' | 'FULL_TIME' | 'ELIMINATED';
};

export type Match = {
  id: string;
  home: string;
  away: string;
  homeScore: number;
  awayScore: number;
  minute: string;
  stage: string;
  owners: string[];
  status: 'live' | 'upcoming';
};

export type SweepstakeOverview = {
  owners: Array<{ id: string; name: string; aliveCount: number; knockoutCount: number; points: number; goals: number; }>; 
  liveMatches: Match[];
  upcomingMatches: Match[];
  events: MatchEvent[];
};
