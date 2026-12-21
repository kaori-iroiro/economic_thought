import { ArrowUpRight } from 'lucide-react';
import { ECONOMISTS } from '../data/economists';
import { EconomistPortrait } from './EconomistPortrait';

interface EconomistCardProps {
  economistId: string;
  onOpenDossier: (id: string) => void;
  compact?: boolean;
}

export function EconomistCard({
  economistId,
  onOpenDossier,
  compact = false,
}: EconomistCardProps) {
  const profile = ECONOMISTS[economistId];
  if (!profile) return null;

  return (
    <button
      type="button"
      onClick={() => onOpenDossier(profile.id)}
      aria-label={`打开 ${profile.name} (${profile.years}) 完整档案`}
      className="group relative flex w-full cursor-pointer flex-col border border-white/15 bg-[#111315] p-5 text-left transition-colors duration-200 hover:border-[#C8F904]/70 hover:bg-[#15181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F904]"
    >
      <div className="flex items-start gap-4">
        <EconomistPortrait
          id={profile.id}
          name={profile.name}
          className={compact ? 'h-20 w-20 shrink-0' : 'h-24 w-24 shrink-0'}
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] tabular-nums text-[#8E969A]">
              {profile.archiveCode}
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E969A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8F904]" />
          </div>
          <h3 className="mt-1 font-display text-xl font-bold text-[#F2F4F3] group-hover:text-[#C8F904]">
            {profile.name}
          </h3>
          <p className="font-mono text-xs text-[#8E969A]">
            {profile.englishName} · {profile.nationality}
          </p>
          <p className="mt-2 font-mono text-[11px] text-[#C8F904]/90">{profile.eraTag}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[#C7CDCE]">{profile.shortRole}</p>

      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-xs text-[#8E969A]">
        <span className="truncate">{profile.keyBadge}</span>
        <span className="ml-3 shrink-0 text-[#F2F4F3] transition-colors group-hover:text-[#C8F904]">
          展开档案
        </span>
      </div>
    </button>
  );
}
