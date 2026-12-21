import { ConceptLink } from '../ConceptLink';
import { EconomistCard } from '../EconomistCard';
import { SupplyDemandChart } from '../SupplyDemandChart';

interface MarshallSectionProps {
  activeConceptId: string | null;
  onSelectConcept: (id: string) => void;
  onOpenEconomist: (id: string) => void;
}

export function MarshallSection({
  activeConceptId,
  onSelectConcept,
  onOpenEconomist,
}: MarshallSectionProps) {
  return (
    <section
      id="part-05"
      aria-labelledby="part-05-heading"
      className="math-grid-bg border-b border-white/12 bg-[#090A0B] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="border-b border-white/12 pb-6">
          <div className="font-mono text-xs text-[#C8F904]">
            PART 05 · 1890 · 新古典综合与局部均衡框架
          </div>
          <h2
            id="part-05-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F2F4F3] sm:text-4xl"
          >
            新古典经济学的形成：阿尔弗雷德·马歇尔
          </h2>
          <p className="mt-2 font-mono text-xs text-[#8E969A]">
            NEOCLASSICAL SYNTHESIS · PRINCIPLES OF ECONOMICS (1890)
          </p>
        </div>

        {/* Top Synthesis Narrative + Marshall Card */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-5 text-[15px] leading-relaxed text-[#D8DCDC] lg:col-span-7">
            <p>
              在1871–1874年边际主义革命之后，剑桥大学的阿尔弗雷德·马歇尔（Alfred Marshall, 1842–1924）于1890年出版划时代巨著
              <span className="text-[#F2F4F3]">《经济学原理》（Principles of Economics）</span>
              。需要准确界定的是：马歇尔并非边际主义革命三人组的直接成员，尽管他早年已独立运用几何与微积分思考边际关系；他最伟大的功绩在于拒绝全盘否定古典传统，而是将古典关于“生产成本与供给”的洞见同边际主义关于“{' '}
              <ConceptLink
                conceptId="marginal_utility"
                activeConceptId={activeConceptId}
                onSelect={onSelectConcept}
              />
              与需求”的分析融为一体，正式塑造了新古典经济学体系。
            </p>

            <p>
              针对“究竟是效用决定价值还是生产成本决定价值”的百年论战，马歇尔提出著名的<span className="text-[#C8F904]">“剪刀两刃”</span>比喻：就像争论剪纸靠上刃还是下刃一样，{' '}
              <ConceptLink
                conceptId="equilibrium_price"
                activeConceptId={activeConceptId}
                onSelect={onSelectConcept}
              />{' '}
              由供给与需求共同决定。需求曲线体现边际效用递减规律，供给曲线体现边际成本递增规律。
            </p>

            {/* Analytical Toolkit Grid */}
            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              <div className="border border-white/12 bg-[#111315] p-4">
                <h3 className="font-mono text-xs font-semibold text-[#C8F904]">
                  福利度量：剩余分析
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#C7CDCE]">
                  提出{' '}
                  <ConceptLink
                    conceptId="consumer_surplus"
                    activeConceptId={activeConceptId}
                    onSelect={onSelectConcept}
                  />{' '}
                  与生产者剩余，用几何面积量化市场交换为买卖双方创造的净福利盈余。
                </p>
              </div>

              <div className="border border-white/12 bg-[#111315] p-4">
                <h3 className="font-mono text-xs font-semibold text-[#F2F4F3]">
                  敏感度度量：弹性概念
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#C7CDCE]">
                  创设无量纲的{' '}
                  <ConceptLink
                    conceptId="elasticity"
                    activeConceptId={activeConceptId}
                    onSelect={onSelectConcept}
                  />
                  ，精准刻画需求量或供给量对价格变动的反应程度。
                </p>
              </div>

              <div className="border border-white/12 bg-[#111315] p-4">
                <h3 className="font-mono text-xs font-semibold text-[#F2F4F3]">
                  时间维度：短期与长期分析
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#C7CDCE]">
                  在极短期与短期中，供给缺乏调整时间，需求（效用）主导价格；在长期中，生产规模可变，生产成本（供给）成为决定自然均衡价格的主导力量。
                </p>
              </div>

              <div className="border border-white/12 bg-[#111315] p-4">
                <h3 className="font-mono text-xs font-semibold text-[#F2F4F3]">
                  方法论：局部均衡分析
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#C7CDCE]">
                  在“其他条件不变”前提下采用{' '}
                  <ConceptLink
                    conceptId="partial_equilibrium"
                    activeConceptId={activeConceptId}
                    onSelect={onSelectConcept}
                  />
                  ，使复杂的市场分析变得直观、可检验且极具政策指导价值。
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <EconomistCard economistId="marshall" onOpenDossier={onOpenEconomist} />

            <div className="border border-white/12 bg-[#111315] p-5 text-xs leading-relaxed text-[#C7CDCE]">
              <div className="font-mono text-[#C8F904]">剪刀两刃的时间辩证</div>
              <p className="mt-2">
                “时期越短，我们越应注意需求对价值的影响；时期越长，生产成本对价值的影响就越重要。”——马歇尔以此把古典经济学纳入新古典模型的长期均衡特例之中。
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Supply & Demand Chart */}
        <div className="mt-10">
          <SupplyDemandChart />
        </div>
      </div>
    </section>
  );
}
