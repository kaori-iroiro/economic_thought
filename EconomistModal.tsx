import { useEffect, useRef } from 'react';
import { X, BookMarked, Layers, ArrowRight } from 'lucide-react';
import { ECONOMISTS } from '../data/economists';
import { EconomistPortrait } from './EconomistPortrait';

interface EconomistModalProps {
  economistId: string | null;
  onClose: () => void;
}

export function EconomistModal({ economistId, onClose }: EconomistModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const profile = economistId ? ECONOMISTS[economistId] : null;

  useEffect(() => {
    if (profile) {
      closeBtnRef.current?.focus();
    }
  }, [profile]);

  if (!profile) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="economist-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/20 bg-[#111315] p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/15 pb-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <EconomistPortrait
              id={profile.id}
              name={profile.name}
              className="h-24 w-24 shrink-0 sm:h-28 sm:w-28"
            />
            <div>
              <div className="font-mono text-xs text-[#C8F904]">{profile.archiveCode}</div>
              <h3
                id="economist-modal-title"
                className="mt-1 font-display text-2xl font-bold text-[#F2F4F3] sm:text-3xl"
              >
                {profile.name}
              </h3>
              <p className="font-mono text-xs text-[#8E969A]">
                {profile.englishName} · {profile.nationality} · {profile.eraTag}
              </p>
              <p className="mt-2 text-sm text-[#D0D5D5]">{profile.shortRole}</p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={`关闭 ${profile.name} 人物档案`}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-white/15 bg-[#181B1E] text-[#F2F4F3] transition-colors hover:border-[#C8F904] hover:text-[#C8F904] focus-visible:outline-2 focus-visible:outline-[#C8F904]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content grid */}
        <div className="space-y-6 text-sm leading-relaxed text-[#D8DCDC]">
          <section>
            <h4 className="mb-2 font-mono text-xs font-semibold tracking-wider text-[#8E969A]">
              历史背景
            </h4>
            <p>{profile.historicalContext}</p>
          </section>

          <section>
            <h4 className="mb-2.5 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#8E969A]">
              <BookMarked className="h-3.5 w-3.5 text-[#C8F904]" />
              代表著作
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              {profile.majorWorks.map((work) => (
                <div
                  key={work.title}
                  className="border border-white/10 bg-[#0B0C0E] p-3.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-[#F2F4F3]">{work.title}</span>
                    <span className="font-mono text-xs tabular-nums text-[#C8F904]">
                      {work.year}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-[#8E969A]">
                    {work.englishTitle}
                  </p>
                  <p className="mt-2 text-xs text-[#B9C0C2]">{work.note}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h4 className="mb-2.5 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#8E969A]">
              <Layers className="h-3.5 w-3.5 text-[#C8F904]" />
              核心理论架构
            </h4>
            <div className="space-y-2.5">
              {profile.coreTheories.map((theory) => (
                <div
                  key={theory.name}
                  className="border border-white/10 bg-[#15181B] px-4 py-3"
                >
                  <div className="font-medium text-[#F2F4F3]">{theory.name}</div>
                  <p className="mt-1 text-xs leading-relaxed text-[#B9C0C2]">
                    {theory.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
            <section>
              <h4 className="mb-2 font-mono text-xs font-semibold tracking-wider text-[#8E969A]">
                主要学术贡献
              </h4>
              <ul className="space-y-2 text-xs text-[#C7CDCE]">
                {profile.contributions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8F904]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h4 className="mb-2 font-mono text-xs font-semibold tracking-wider text-[#8E969A]">
                对后世思想影响
              </h4>
              <p className="text-xs leading-relaxed text-[#C7CDCE]">{profile.influence}</p>
            </section>
          </div>

          <blockquote className="border border-white/10 bg-[#0B0C0E] p-4 font-serif text-sm italic text-[#EAECEB]">
            “{profile.quote.text}”
            <footer className="mt-2 font-mono text-xs not-italic text-[#8E969A]">
              —— {profile.name} · {profile.quote.source}
            </footer>
          </blockquote>
        </div>

        <div className="mt-6 flex justify-end border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer border border-white/20 px-4 py-2 font-mono text-xs text-[#F2F4F3] transition-colors hover:border-[#C8F904] hover:text-[#C8F904]"
          >
            关闭档案 [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}
