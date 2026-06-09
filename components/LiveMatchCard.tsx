import { Match } from '../lib/model';

export function LiveMatchCard({ match }: { match: Match }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-4">
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex rounded-full bg-red-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-red-300">LIVE</span>
        <span className="text-sm text-slate-400">{match.minute}</span>
      </div>
      <div className="mt-4 text-lg font-semibold text-slate-50">
        {match.home} {match.homeScore}–{match.awayScore} {match.away}
      </div>
      <p className="mt-2 text-sm text-slate-400">{match.stage}</p>
      <p className="mt-3 text-sm text-slate-300">{match.owners.map((id) => id).join(', ')} own these teams.</p>
    </div>
  );
}
