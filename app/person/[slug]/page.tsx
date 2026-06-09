import { notFound } from 'next/navigation';
import { owners, teams, teamFlags } from '../../../lib/mock-data';

export default function PersonPage({ params }: { params: { slug: string } }) {
  const owner = owners.find((item) => item.slug === params.slug);
  if (!owner) return notFound();
  const ownedTeams = teams.filter((team) => team.ownerId === owner.id);
  return (
    <main className="min-h-screen bg-[#070b14] text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-neon backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">{owner.name}'s Hype Room</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">{owner.name}</h1>
          <p className="mt-2 text-slate-300">{ownedTeams.length} flags still flying</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {ownedTeams.map((team) => (
              <span key={team.id} className="rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-2 text-sm">{teamFlags[team.name]} {team.name}</span>
            ))}
          </div>
        </div>
        <section className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {ownedTeams.map((team) => (
            <div key={team.id} className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
              <p className="text-sm text-slate-400">{team.group}</p>
              <h2 className="mt-2 text-xl font-semibold">{teamFlags[team.name]} {team.name}</h2>
              <p className="mt-3 text-sm text-slate-300">Owner: {owner.name}</p>
              <p className="mt-2 text-sm text-slate-300">Status: {team.status}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
