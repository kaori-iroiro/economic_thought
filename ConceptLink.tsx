import { CONCEPTS } from '../data/concepts';

interface ConceptLinkProps {
  conceptId: string;
  label?: string;
  onSelect: (conceptId: string) => void;
  activeConceptId?: string | null;
}

/**
 * Interactive underlined economic term trigger.
 * Uses native <button> with distinct accent underline instead of browser hyperlink style.
 */
export function ConceptLink({
  conceptId,
  label,
  onSelect,
  activeConceptId,
}: ConceptLinkProps) {
  const concept = CONCEPTS[conceptId];
  const displayLabel = label ?? concept?.term ?? conceptId;
  const isActive = activeConceptId === conceptId;

  return (
    <button
      type="button"
      onClick={() => onSelect(conceptId)}
      aria-expanded={isActive}
      aria-label={`查看概念解析：${displayLabel}`}
      className={`inline cursor-pointer border-b-2 px-0.5 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F904] ${
        isActive
          ? 'border-[#C8F904] bg-[#C8F904]/15 text-[#C8F904]'
          : 'border-[#C8F904]/70 text-[#F2F4F3] hover:border-[#C8F904] hover:bg-[#C8F904]/10 hover:text-[#C8F904]'
      }`}
    >
      {displayLabel}
    </button>
  );
}
