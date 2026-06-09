import { getSweepstakeOverview } from '../lib/api';
import { OwnerCard } from '../components/OwnerCard';
import { LiveMatchCard } from '../components/LiveMatchCard';
import { TeamCard } from '../components/TeamCard';

export default async function HomePage() {
  const data = await getSweepstakeOverview();
  return (
    <main className="min-h-screen bg-[#070b14] text-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8">
        <section className="space-y-6 pb-10">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-neon backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">World Cup Sweepstake HQ</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight">48 teams. 8 hopefuls. One unbearable winner.</h1>
            <p className="mt-3 max-w-2xl text-slate-300">Live dashboard for the expanded 2026 format with group action, knockout chase, and owner hype.</p>
          </div>
        </section>
        <div className="grid gap-6 xl:grid-cols-[1.8fr_1.2fr]">
          <div className="space-y-6">
            <section className="grid gap-4 sm:grid-cols-2">
              {data.owners.map((owner) => (
                <OwnerCard key={owner.id} owner={owner} />
              ))}
            </section>
            <section className="grid gap-4 xl:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
                <h2 className="text-xl font-semibold text-slate-100">Live Now</h2>
                <div className="mt-4 space-y-3">
                  {data.liveMatches.map((match) => (
                    <LiveMatchCard key={match.id} match={match} />
                  ))}
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
                <h2 className="text-xl font-semibold text-slate-100">Next Up</h2>
                <div className="mt-4 space-y-3">
                  {data.upcomingMatches.slice(0, 4).map((match) => (
                    <div key={match.id} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                      <p className="text-sm text-slate-400">{match.stage}</p>
                      <p className="mt-1 text-base font-semibold">{match.home} vs {match.away}</p>
                      <p className="mt-1 text-sm text-slate-400">{match.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
          <aside className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
              <h2 className="text-xl font-semibold text-slate-100">Leaderboard</h2>
              <div className="mt-4 space-y-3">
                {data.owners.map((owner, index) => (
                  <div key={owner.id} className="flex items-center justify-between rounded-2xl bg-slate-900/80 p-4">
                    <div>
                      <p className="text-sm text-slate-400">#{index + 1}</p>
                      <p className="font-semibold">{owner.name}</p>
                    </div>
                    <div className="text-right text-sm text-slate-300">
                      <p>{owner.aliveCount} alive</p>
                      <p>{owner.knockoutCount} qualified</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
              <h2 className="text-xl font-semibold text-slate-100">Recent Chaos</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {data.events.slice(0, 5).map((event) => (
                  <li key={event.id}>{event.summary}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
