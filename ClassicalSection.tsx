import { ConceptLink } from '../ConceptLink';
import { EconomistCard } from '../EconomistCard';
import { RelationshipGraph } from '../RelationshipGraph';

interface ClassicalSectionProps {
  activeConceptId: string | null;
  onSelectConcept: (id: string) => void;
  onOpenEconomist: (id: string) => void;
}

export function ClassicalSection({
  activeConceptId,
  onSelectConcept,
  onOpenEconomist,
}: ClassicalSectionProps) {
  return (
    <section
      id="part-02"
      aria-labelledby="part-02-heading"
      className="border-b border-white/12 bg-[#0C0D0F] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Header */}
        <div className="border-b border-white/12 pb-6">
          <div className="font-mono text-xs text-[#C8F904]">
            PART 02 · 1798–1834 · 古典学派的并行发展与内部张力
          </div>
          <h2
            id="part-02-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F2F4F3] sm:text-4xl"
          >
            古典经济学的发展与分化
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#A3ACAF]">
            继斯密之后，李嘉图、萨伊与马尔萨斯处于相近历史时期，他们并非简单的单线师承关系，而是分别从<span className="text-[#F2F4F3]">价值分配、市场出清、人口与有效需求</span>三条维度并列推进并分化了古典政治经济学。
          </p>
        </div>

        {/* Parallel Trio Archive Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {/* 1. Ricardo */}
          <article className="flex flex-col border border-white/15 bg-[#111315] p-5">
            <EconomistCard
              economistId="ricardo"
              onOpenDossier={onOpenEconomist}
              compact
            />
            <div className="mt-5 flex-1 space-y-3 text-sm leading-relaxed text-[#D0D5D5]">
              <p>
                李嘉图以严谨的抽象演绎法深化斯密体系，提出{' '}
                <ConceptLink
                  conceptId="labor_theory_of_value"
                  activeConceptId={activeConceptId}
                  onSelect={onSelectConcept}
                />
                ，认为商品交换价值主要由生产耗费的劳动时间决定。
              </p>
              <p>
                在国际贸易上提出{' '}
                <ConceptLink
                  conceptId="comparative_advantage"
                  activeConceptId={activeConceptId}
                  onSelect={onSelectConcept}
                />
                ，证明即便一国所有部门绝对效率均落后，只要存在相对成本差异仍可从贸易获益；在分配领域以{' '}
                <ConceptLink
                  conceptId="differential_rent"
                  activeConceptId={activeConceptId}
                  onSelect={onSelectConcept}
                />{' '}
                揭示工资、利润与地租的长期此消彼长关系。
              </p>
            </div>
            <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-[#8E969A]">
              视角重心：价值尺度 · 收入分配 · 自由贸易
            </div>
          </article>

          {/* 2. Say */}
          <article className="flex flex-col border border-white/15 bg-[#111315] p-5">
            <EconomistCard
              economistId="say"
              onOpenDossier={onOpenEconomist}
              compact
            />
            <div className="mt-5 flex-1 space-y-3 text-sm leading-relaxed text-[#D0D5D5]">
              <p>
                萨伊将斯密思想整理为“生产—分配—消费”三分体例，提出生产是创造效用，并由<span className="text-[#F2F4F3]">劳动、资本与土地三要素</span>共同完成，分别获得工资、利息与地租。
              </p>
              <p>
                他最著名的贡献是{' '}
                <ConceptLink
                  conceptId="says_law"
                  activeConceptId={activeConceptId}
                  onSelect={onSelectConcept}
                />
                （供给创造自身的需求）：在市场机制畅通下，供给同时创造了等值购买力，经济危机多属部门间结构失调，而非永久性总需求不足（注意：不应将其简单等同于现代宏观总需求理论的全部解释）。
              </p>
            </div>
            <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-[#8E969A]">
              视角重心：生产三要素 · 市场法则 · 企业家职能
            </div>
          </article>

          {/* 3. Malthus */}
          <article className="flex flex-col border border-white/15 bg-[#111315] p-5">
            <EconomistCard
              economistId="malthus"
              onOpenDossier={onOpenEconomist}
              compact
            />
            <div className="mt-5 flex-1 space-y-3 text-sm leading-relaxed text-[#D0D5D5]">
              <p>
                马尔萨斯在《人口原理》中提出{' '}
                <ConceptLink
                  conceptId="population_theory"
                  activeConceptId={activeConceptId}
                  onSelect={onSelectConcept}
                />
                ，指出人口按几何级数增长与生活资料按算术级数增长之间的长期矛盾。
              </p>
              <p>
                在《政治经济学原理》中，他与李嘉图在价值尺度、地租及危机问题上产生深刻分歧：马尔萨斯强调{' '}
                <ConceptLink
                  conceptId="effective_demand"
                  activeConceptId={activeConceptId}
                  onSelect={onSelectConcept}
                />
                （Effective Demand）的重要性，认为过度储蓄导致消费不足时，完全可能出现普遍生产过剩。
              </p>
            </div>
            <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-[#FF6B35]">
              视角重心：人口限制 · 有效需求 · 李马论战
            </div>
          </article>
        </div>

        {/* Explicit Ricardo vs Malthus Debate Box */}
        <div className="mt-8 border border-[#FF6B35]/30 bg-[#141211] p-5 sm:p-6">
          <div className="font-mono text-xs font-semibold text-[#FF6B35]">
            古典学派内部核心争论 · 李嘉图 vs. 马尔萨斯
          </div>
          <div className="mt-3 grid gap-4 text-xs leading-relaxed text-[#D0D5D5] md:grid-cols-3">
            <div>
              <span className="font-semibold text-[#F2F4F3]">1. 价值决定分歧：</span>
              李嘉图坚持以生产耗费劳动解释价值；马尔萨斯主张“支配劳动”并强调即期市场供求比例的作用。
            </div>
            <div>
              <span className="font-semibold text-[#F2F4F3]">2. 地租与《谷物法》：</span>
              李嘉图反对高谷物关税保护地主利益以免挤压工业利润；马尔萨斯认为地主消费有助维持总需求。
            </div>
            <div>
              <span className="font-semibold text-[#F2F4F3]">3. 普遍过剩可能：</span>
              李嘉图与萨伊否认长期普遍过剩；马尔萨斯警示有效需求缺口可导致全面商业停滞，启发百年后凯恩斯主义。
            </div>
          </div>
        </div>

        {/* Interactive Intellectual Relationship Graph */}
        <div className="mt-10">
          <RelationshipGraph onOpenEconomist={onOpenEconomist} />
        </div>
      </div>
    </section>
  );
}
