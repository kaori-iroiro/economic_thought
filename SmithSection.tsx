import { ConceptLink } from '../ConceptLink';
import { EconomistCard } from '../EconomistCard';

interface SmithSectionProps {
  activeConceptId: string | null;
  onSelectConcept: (id: string) => void;
  onOpenEconomist: (id: string) => void;
}

export function SmithSection({
  activeConceptId,
  onSelectConcept,
  onOpenEconomist,
}: SmithSectionProps) {
  return (
    <section
      id="part-01"
      aria-labelledby="part-01-heading"
      className="archive-grid-bg border-b border-white/12 bg-[#090A0B] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section Header */}
        <div className="border-b border-white/12 pb-6">
          <div className="font-mono text-xs text-[#C8F904]">
            PART 01 · 1723–1790 · 古典经济学的奠基
          </div>
          <h2
            id="part-01-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F2F4F3] sm:text-4xl"
          >
            思想的起点：亚当·斯密
          </h2>
          <p className="mt-2 font-mono text-xs text-[#8E969A]">
            THE ORIGIN OF CLASSICAL POLITICAL ECONOMY · ADAM SMITH
          </p>
        </div>

        {/* Content Grid: Left Narrative + Right Dossier Card */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-6 text-[15px] leading-relaxed text-[#D8DCDC] lg:col-span-7">
            <p>
              18世纪下半叶，苏格兰启蒙运动与第一次工业革命交汇。亚当·斯密（Adam Smith, 1723–1790）在
              <span className="text-[#F2F4F3]">《道德情操论》（1759）</span>
              中探讨了同情共感与道德秩序之后，又于1776年出版
              <span className="text-[#F2F4F3]">《国富论》</span>
              ，批驳了重商主义将金银贮藏等同于国家财富的偏见，首次将政治经济学建立为研究“国民真实劳动产出及其增长原因”的独立科学。
            </p>

            <p>
              斯密在全书开篇即指出，国民财富增长的首要动力源自{' '}
              <ConceptLink
                conceptId="division_of_labor"
                activeConceptId={activeConceptId}
                onSelect={onSelectConcept}
              />
              （Division of Labor）：通过将制针等生产工序分解为高度专业化的动作，劳动熟练度大幅提升，而分工的深度又受限于市场交换规模。在国际贸易领域，斯密提出{' '}
              <ConceptLink
                conceptId="absolute_advantage"
                activeConceptId={activeConceptId}
                onSelect={onSelectConcept}
              />
              （Absolute Advantage），论证各国应当生产并出口自身生产效率绝对高于他国的商品（注意区分后世大卫·李嘉图提出的“比较优势”理论）。
            </p>

            <p>
              关于价格与资源配置，斯密严密区分了受供求即时波动支配的{' '}
              <ConceptLink
                conceptId="market_price"
                activeConceptId={activeConceptId}
                onSelect={onSelectConcept}
              />
              （Market Price）与由社会一般工资、利润和地租决定的长期中心价格——{' '}
              <ConceptLink
                conceptId="natural_price"
                activeConceptId={activeConceptId}
                onSelect={onSelectConcept}
              />
              （Natural Price）。在自由竞争市场中，价格信号如同{' '}
              <ConceptLink
                conceptId="invisible_hand"
                activeConceptId={activeConceptId}
                onSelect={onSelectConcept}
              />
              （The Invisible Hand），自发引导追逐个人利益的资本家与劳动者将资源配置到社会最急需的部门。
            </p>

            {/* Key Contribution & Legacy Summary Blocks */}
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="border border-white/12 bg-[#111315] p-5">
                <h3 className="font-mono text-xs font-semibold text-[#C8F904]">
                  对古典体系建立的贡献
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#C7CDCE]">
                  <li>· 确立国民财富来自“真实生产与劳动”而非贵金属囤积。</li>
                  <li>· 划分工资、利润、地租三大收入范畴，奠定古典阶级分配分析框架。</li>
                  <li>· 界定自由市场自发调节与政府“国防、司法、公共工程”有限职责的边界。</li>
                </ul>
              </div>

              <div className="border border-white/12 bg-[#111315] p-5">
                <h3 className="font-mono text-xs font-semibold text-[#F2F4F3]">
                  对后世经济思想的影响
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#C7CDCE]">
                  斯密留下了既包含“劳动耗费/成本定价”又蕴含“竞争供求调节”的双重理论线索。19世纪的李嘉图、萨伊与马尔萨斯分别从他的价值、市场与人口线索出发，展开了古典经济学的深化与分化。
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Economist Card + Dual Works */}
          <div className="space-y-5 lg:col-span-5">
            <EconomistCard economistId="smith" onOpenDossier={onOpenEconomist} />

            <div className="border border-white/12 bg-[#111315] p-5">
              <div className="font-mono text-xs text-[#8E969A]">核心原著档案</div>
              <div className="mt-3 divide-y divide-white/10 text-xs">
                <div className="pb-3">
                  <div className="flex items-baseline justify-between">
                    <span className="font-semibold text-[#F2F4F3]">《道德情操论》</span>
                    <span className="font-mono tabular-nums text-[#C8F904]">1759</span>
                  </div>
                  <p className="mt-1 text-[#A3ACAF]">
                    探讨道德哲学、同情共感与“亚当·斯密问题”中的利己约束基础。
                  </p>
                </div>
                <div className="pt-3">
                  <div className="flex items-baseline justify-between">
                    <span className="font-semibold text-[#F2F4F3]">《国富论》</span>
                    <span className="font-mono tabular-nums text-[#C8F904]">1776</span>
                  </div>
                  <p className="mt-1 text-[#A3ACAF]">
                    系统阐释分工、货币、价格机制、资本积累、自由贸易与财政制度。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
