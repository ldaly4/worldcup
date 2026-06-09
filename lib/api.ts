import { events, getSweepstakeOverview, liveMatches, upcomingMatches } from './mock-data';

export async function getLive() {
  return { matches: liveMatches };
}

export async function getFixtures() {
  return { fixtures: upcomingMatches };
}

export async function getStandings() {
  return { groups: [] };
}

export async function getEvents() {
  return { events };
}

export async function getSweepstakeOverview() {
  return getSweepstakeOverview();
}

// TODO: replace mock provider with live WorldCupAPI integration and server cache.
