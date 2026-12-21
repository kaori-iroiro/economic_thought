import { ConceptLink } from '../ConceptLink';
import { EconomistCard } from '../EconomistCard';

interface MillSectionProps {
  activeConceptId: string | null;
  onSelectConcept: (id: string) => void;
  onOpenEconomist: (id: string) => void;
}

export function MillSection({
  activeConceptId,
  onSelectConcept,
  onOpenEconomist,
}: MillSectionProps) {
  return (
    <section
      id="part-03"
      aria-labelledby="part-03-heading"
      className="archive-grid-bg border-b border-white/12 bg-[#090A0B] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="border-b border-white/12 pb-6">
          <div className="font-mono text-xs text-[#C8F904]">
            PART 03 · 1806–1873 · 古典综合与过渡枢纽
          </div>
          <h2
            id="part-03-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F2F4F3] sm:text-4xl"
          >
            古典经济学的集大成者：约翰·穆勒
          </h2>
          <p className="mt-2 font-mono text-xs text-[#8E969A]">
            SYSTEMATIZATION & TRANSITION · JOHN STUART MILL (1848)
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <EconomistCard economistId="mill" onOpenDossier={onOpenEconomist} />

            <div className="mt-5 border border-white/12 bg-[#111315] p-5">
              <div className="font-mono text-xs text-[#C8F904]">承上启下的历史坐标</div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#C7CDCE]">
                穆勒1848年出版的《政治经济学原理》长达四十余年作为英语世界标准教科书。它既代表古典政治经济学体系的最高系统化整理，也因在价值论与工资基金说上的自我修正，预示了向边际分析转型的思想契机。
              </p>
            </div>
          </div>

          <div className="space-y-6 text-[15px] leading-relaxed text-[#D8DCDC] lg:col-span-7">
            <p>
              约翰·斯图亚特·穆勒（John Stuart Mill, 1806–1873）站在维多利亚时代英国工业鼎盛与社会改良思潮的交汇点。他系统整理并吸收了斯密、李嘉图、萨伊与马尔萨斯等人的成果，在《政治经济学原理》中构建起逻辑严密、兼顾经济理论与社会哲学的庞大体系。
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="border border-white/12 bg-[#111315] p-5">
                <h3 className="font-display text-base font-bold text-[#F2F4F3]">
                  01. 生产规律与分配规律的区分
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#C7CDCE]">
                  穆勒提出最具影响力的{' '}
                  <ConceptLink
                    conceptId="production_vs_distribution"
                    label="生产与分配二分法"
                    activeConceptId={activeConceptId}
                    onSelect={onSelectConcept}
                  />
                  ：生产规律受自然物理条件支配，具有客观必然性；而分配规律则是人类法律、习俗与社会制度选择的结果，可以通过政策改革加以改善。
                </p>
              </div>

              <div className="border border-white/12 bg-[#111315] p-5">
                <h3 className="font-display text-base font-bold text-[#F2F4F3]">
                  02. 价值与国际贸易相互需求
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#C7CDCE]">
                  李嘉图仅划定了比较优势贸易的成本区间，穆勒则以{' '}
                  <ConceptLink
                    conceptId="reciprocal_demand"
                    activeConceptId={activeConceptId}
                    onSelect={onSelectConcept}
                  />{' '}
                  证明具体的国际交换比价由两国对彼此商品的需求强度与弹性决定，在古典框架中正式引入供求平衡思想。
                </p>
              </div>
            </div>

            <div className="border border-white/12 bg-[#111315] p-5">
              <h3 className="font-display text-base font-bold text-[#F2F4F3]">
                03. 自由主义思想与“古典边界”的拓展
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#C7CDCE]">
                作为经典自由主义思想家（著有《论自由》），穆勒原则上捍卫个人自主与自由竞争，但清醒指出自由放任并非绝对教条：在基础教育、自然垄断监管、工作时长保护与救济贫困等领域，政府适度干预符合“功利主义”的最大幸福原则。这展现出古典经济学内部思想的丰富性与向现代福利政策过渡的潜能。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
