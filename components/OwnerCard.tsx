import { SweepstakeOverview } from '../lib/model';

export function OwnerCard({ owner }: { owner: SweepstakeOverview['owners'][number] }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-neon backdrop-blur-xl">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">{owner.name}</h3>
        <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs text-cyan-200">{owner.aliveCount} alive</span>
      </div>
      <div className="mt-4 grid gap-3 text-sm text-slate-300">
        <div className="flex items-center justify-between">
          <span>Qualified</span>
          <span>{owner.knockoutCount}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Points</span>
          <span>{owner.points}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Goals</span>
          <span>{owner.goals}</span>
        </div>
      </div>
    </div>
  );
}
