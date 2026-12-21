import { useEffect, useRef } from 'react';
import { X, BookOpen, GitCompare } from 'lucide-react';
import { CONCEPTS } from '../data/concepts';

interface ConceptInspectorProps {
  conceptId: string | null;
  onClose: () => void;
}

export function ConceptInspector({ conceptId, onClose }: ConceptInspectorProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const concept = conceptId ? CONCEPTS[conceptId] : null;

  useEffect(() => {
    if (concept) {
      closeBtnRef.current?.focus();
    }
  }, [concept]);

  if (!concept) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end bg-black/65 backdrop-blur-[2px] sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="concept-inspector-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full overflow-y-auto border border-white/20 bg-[#111315] p-6 shadow-2xl sm:max-w-lg sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#C8F904]">
              理论概念档案 · {concept.era}
            </p>
            <h3
              id="concept-inspector-title"
              className="mt-1 font-display text-2xl font-bold text-[#F2F4F3]"
            >
              {concept.term}
            </h3>
            <p className="mt-0.5 font-mono text-xs text-[#8E969A]">{concept.englishTerm}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="关闭概念解释面板"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-white/15 bg-[#181B1E] text-[#F2F4F3] transition-colors hover:border-[#C8F904] hover:text-[#C8F904] focus-visible:outline-2 focus-visible:outline-[#C8F904]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 text-sm leading-relaxed text-[#D8DCDC]">
          <div className="border border-white/10 bg-[#0B0C0E] px-4 py-3 font-mono text-xs text-[#A3ACAF]">
            提出 / 深化：<span className="text-[#F2F4F3]">{concept.proposer}</span>
          </div>

          <div>
            <h4 className="mb-1.5 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#8E969A]">
              <BookOpen className="h-3.5 w-3.5 text-[#C8F904]" />
              核心定义
            </h4>
            <p>{concept.definition}</p>
          </div>

          <div>
            <h4 className="mb-1.5 font-mono text-xs font-semibold tracking-wider text-[#8E969A]">
              经济学意义
            </h4>
            <p>{concept.significance}</p>
          </div>

          <div>
            <h4 className="mb-1.5 font-mono text-xs font-semibold tracking-wider text-[#8E969A]">
              历史影响
            </h4>
            <p>{concept.historicalImpact}</p>
          </div>

          {concept.comparison && (
            <div className="border border-[#C8F904]/30 bg-[#C8F904]/[0.05] p-4">
              <h4 className="mb-1.5 flex items-center gap-2 font-mono text-xs font-semibold text-[#C8F904]">
                <GitCompare className="h-3.5 w-3.5" />
                易混淆概念辨析：{concept.comparison.title}
              </h4>
              <p className="text-xs leading-relaxed text-[#E3E7E6]">
                {concept.comparison.detail}
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer border border-white/20 px-4 py-2 font-mono text-xs text-[#F2F4F3] transition-colors hover:border-[#C8F904] hover:text-[#C8F904]"
          >
            关闭面板 [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}
