import { ConceptLink } from '../ConceptLink';
import { EconomistCard } from '../EconomistCard';
import { MarginalUtilityChart } from '../MarginalUtilityChart';

interface MarginalismSectionProps {
  activeConceptId: string | null;
  onSelectConcept: (id: string) => void;
  onOpenEconomist: (id: string) => void;
}

export function MarginalismSection({
  activeConceptId,
  onSelectConcept,
  onOpenEconomist,
}: MarginalismSectionProps) {
  return (
    <section
      id="part-04"
      aria-labelledby="part-04-heading"
      className="math-grid-bg border-b border-[#C8F904]/25 bg-[#0A0C0E] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Turning Point Banner */}
        <div className="border-b border-white/15 pb-7">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
            <span className="text-[#C8F904]">
              PART 04 · 1871–1874 · 思想转折与数理坐标转向
            </span>
            <span className="text-[#8E969A]">
              ∂U/∂Q · EQUILIBRIUM PARADIGM SHIFT
            </span>
          </div>
          <h2
            id="part-04-heading"
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F2F4F3] sm:text-5xl"
          >
            THE MARGINAL REVOLUTION
          </h2>
          <p className="mt-2 font-serif text-xl text-[#E3E7E6]">
            思想转折：19世纪70年代的边际主义革命
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#B9C0C2]">
            1871至1874年间，奥地利的门格尔、英国的杰文斯与瑞士洛桑学派的瓦尔拉斯几乎同时且相对独立地发表各自代表作，推动经济学从古典“客观生产成本与阶级分配”转向以个体决策、{' '}
            <ConceptLink
              conceptId="marginal_utility"
              activeConceptId={activeConceptId}
              onSelect={onSelectConcept}
            />{' '}
            和数学均衡为核心的分析系统。
          </p>
        </div>

        {/* Three Independent Thinkers */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {/* Menger */}
          <article className="flex flex-col border border-white/15 bg-[#111315] p-5">
            <EconomistCard
              economistId="menger"
              onOpenDossier={onOpenEconomist}
              compact
            />
            <div className="mt-5 flex-1 space-y-3 text-sm leading-relaxed text-[#D0D5D5]">
              <p>
                门格尔（1871，《国民经济学原理》）立足{' '}
                <ConceptLink
                  conceptId="subjective_value"
                  activeConceptId={activeConceptId}
                  onSelect={onSelectConcept}
                />
                ，认为物品价值完全源自个人对其满足最不迫切欲望之边际重要性的主观评价。
              </p>
              <p>
                他建立消费品（低阶财货）向生产资料（高阶财货）反向传导价值的归属逻辑，并坚持文字因果演绎而不使用微积分公式。
              </p>
            </div>
            <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-[#C8F904]">
              维也纳 · 主观评价与财货等级
            </div>
          </article>

          {/* Jevons */}
          <article className="flex flex-col border border-white/15 bg-[#111315] p-5">
            <EconomistCard
              economistId="jevons"
              onOpenDossier={onOpenEconomist}
              compact
            />
            <div className="mt-5 flex-1 space-y-3 text-sm leading-relaxed text-[#D0D5D5]">
              <p>
                杰文斯（1871，《政治经济学理论》）提出“最后效用程度（Final Degree of Utility）”概念，将经济学定义为快乐与痛苦的边际计算科学。
              </p>
              <p>
                他运用微积分导数推导交易均衡：两国或两人交换达到均衡时，各商品的{' '}
                <ConceptLink
                  conceptId="marginal_utility"
                  label="边际效用之比"
                  activeConceptId={activeConceptId}
                  onSelect={onSelectConcept}
                />{' '}
                必然等于交换价格之比。
              </p>
            </div>
            <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-[#C8F904]">
              曼彻斯特/伦敦 · 微积分最优化
            </div>
          </article>

          {/* Walras */}
          <article className="flex flex-col border border-white/15 bg-[#111315] p-5">
            <EconomistCard
              economistId="walras"
              onOpenDossier={onOpenEconomist}
              compact
            />
            <div className="mt-5 flex-1 space-y-3 text-sm leading-relaxed text-[#D0D5D5]">
              <p>
                瓦尔拉斯（1874，《纯粹经济学要义》）在“稀缺性（Rareté）”边际概念之上建立{' '}
                <ConceptLink
                  conceptId="general_equilibrium"
                  label="一般均衡理论"
                  activeConceptId={activeConceptId}
                  onSelect={onSelectConcept}
                />
                ，以多组联立方程刻画商品市场、要素市场与资本市场的全局相互依存关系。
              </p>
              <p>
                他提出“试探（Tâtonnement）”调价过程，奠定了现代数理经济学的最高形式框架。
              </p>
            </div>
            <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-[#C8F904]">
              洛桑 · 联立方程一般均衡
            </div>
          </article>
        </div>

        {/* Side-by-Side Comparison Module */}
        <div className="mt-10 border border-white/15 bg-[#111315] p-5 sm:p-7">
          <div className="border-b border-white/10 pb-4">
            <p className="font-mono text-xs text-[#C8F904]">
              边际主义三杰并列比较矩阵 · COMPARATIVE MATRIX
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-[#F2F4F3]">
              三位先驱的理论共识、方法分歧与历史转向
            </h3>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            <div className="border border-white/10 bg-[#0B0C0E] p-4">
              <div className="font-mono text-xs font-semibold text-[#C8F904]">
                01. 理论共同点（Common Ground）
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#C7CDCE]">
                <li>· 否定古典学派单纯以历史劳动或生产成本决定价值的客观主义视角。</li>
                <li>· 强调价值源于主观效用评价，决定交换比率的是“最后一单位”的增量（边际分析）。</li>
                <li>· 研究重心从宏观阶级收入分配转向个体消费者在稀缺约束下的理性选择。</li>
              </ul>
            </div>

            <div className="border border-white/10 bg-[#0B0C0E] p-4">
              <div className="font-mono text-xs font-semibold text-[#F2F4F3]">
                02. 核心差异（Divergences）
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#C7CDCE]">
                <li>
                  · <span className="text-[#F2F4F3]">门格尔：</span>
                  反对数学形式化，强调主观因果过程、不确定性与离散财货等级（奥地利学派）。
                </li>
                <li>
                  · <span className="text-[#F2F4F3]">杰文斯：</span>
                  全面引入微积分边际计算，聚焦局部交换均衡与效用最大化。
                </li>
                <li>
                  · <span className="text-[#F2F4F3]">瓦尔拉斯：</span>
                  以多市场联立方程组刻画全社会价格体系的同时出清（一般均衡）。
                </li>
              </ul>
            </div>

            <div className="border border-white/10 bg-[#0B0C0E] p-4">
              <div className="font-mono text-xs font-semibold text-[#F2F4F3]">
                03. 范式历史影响（Impact）
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#C7CDCE]">
                边际主义革命彻底改写了经济学问题意识：从探讨“国民财富的增长与阶级分配”转向“稀缺资源在竞争用途间的边际最优配置”，为随后的新古典经济学体系提供了一半（需求与边际效用）的理论基石。
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Mathematical Utility Curve Visualizer */}
        <div className="mt-8">
          <MarginalUtilityChart />
        </div>
      </div>
    </section>
  );
}
