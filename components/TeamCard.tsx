import { Team } from '../lib/model';
import { teamFlags } from '../lib/mock-data';

export function TeamCard({ team }: { team: Team }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{teamFlags[team.name]}</span>
        <div>
          <p className="text-lg font-semibold">{team.name}</p>
          <p className="text-sm text-slate-400">{team.group}</p>
        </div>
      </div>
      <div className="mt-4 grid gap-2 text-sm text-slate-300">
        <div className="flex justify-between"><span>Status</span><span>{team.status}</span></div>
        <div className="flex justify-between"><span>Record</span><span>W0 D0 L0</span></div>
        <div className="flex justify-between"><span>Goals</span><span>{team.goalsFor}</span></div>
      </div>
    </div>
  );
}
