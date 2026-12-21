import { useState } from 'react';
import { ACADEMIC_REFERENCES, PARADIGM_STAGES } from '../../data/economists';

export function ConclusionSection() {
  const [selectedStageId, setSelectedStageId] = useState<'classical' | 'marginal' | 'neoclassical'>(
    'neoclassical'
  );

  const activeStage =
    PARADIGM_STAGES.find((s) => s.id === selectedStageId) ?? PARADIGM_STAGES[0];

  return (
    <section
      id="part-06"
      aria-labelledby="part-06-heading"
      className="border-b border-white/12 bg-[#0C0D0F] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Header */}
        <div className="border-b border-white/12 pb-6">
          <div className="font-mono text-xs text-[#C8F904]">
            PART 06 · 范式演进总结与学术文献档案
          </div>
          <h2
            id="part-06-heading"
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F2F4F3] sm:text-4xl"
          >
            THE EVOLUTION OF ECONOMIC THOUGHT
          </h2>
          <p className="mt-2 font-serif text-xl text-[#D8DCDC]">
            经济思想的演进与转变
          </p>
        </div>

        {/* Three Dimensions Matrix (Distinct from Timeline Layout) */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="border border-white/15 bg-[#111315] p-6">
            <div className="font-mono text-xs text-[#C8F904]">01 研究核心的转变</div>
            <h3 className="mt-2 font-display text-lg font-bold text-[#F2F4F3]">
              从财富生产分配到边际均衡
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#C7CDCE]">
              研究焦点从古典学派探讨国民财富的来源、宏观生产增长与地主—资本家—工人三大阶级分配，逐步转向微观个体对价值、效用、边际决策与市场价格均衡的分析。
            </p>
          </div>

          <div className="border border-white/15 bg-[#111315] p-6">
            <div className="font-mono text-xs text-[#C8F904]">02 分析方法的转变</div>
            <h3 className="mt-2 font-display text-lg font-bold text-[#F2F4F3]">
              从逻辑推演到数理边际建模
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#C7CDCE]">
              分析工具从古典政治经济学的历史哲学叙述与宏观逻辑推演，逐步演进为边际增量计算、微积分最优化、联立方程一般均衡与供求局部均衡几何框架。
            </p>
          </div>

          <div className="border border-white/15 bg-[#111315] p-6">
            <div className="font-mono text-xs text-[#C8F904]">03 理论体系的继承与融合</div>
            <h3 className="mt-2 font-display text-lg font-bold text-[#F2F4F3]">
              古典成本与边际效用的综合
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#C7CDCE]">
              新古典经济学并非完全否定古典经济学，而是在保留古典长期生产成本与竞争市场机制的同时，吸收边际主义效用需求分析，构建起双刃统一的新理论体系。
            </p>
          </div>
        </div>

        {/* Interactive Paradigm Evolution Console */}
        <div className="mt-10 border border-white/15 bg-[#111315] p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 md:flex-row md:items-center">
            <div>
              <div className="font-mono text-xs text-[#8E969A]">
                交互式演进阶段对比 · 点击阶段切换学术范式解析
              </div>
              <h3 className="mt-1 font-display text-lg font-bold text-[#F2F4F3]">
                三大历史阶段核心范式拆解
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="经济学范式演进阶段">
              {PARADIGM_STAGES.map((stage, idx) => {
                const active = stage.id === selectedStageId;
                return (
                  <div key={stage.id} className="flex items-center gap-2">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedStageId(stage.id)}
                      className={`cursor-pointer border px-3.5 py-2 font-mono text-xs transition-colors ${
                        active
                          ? 'border-[#C8F904] bg-[#C8F904] font-semibold text-[#090A0B]'
                          : 'border-white/15 bg-[#0B0C0E] text-[#C7CDCE] hover:border-white/40 hover:text-[#F2F4F3]'
                      }`}
                    >
                      {stage.labelEn}
                    </button>
                    {idx < PARADIGM_STAGES.length - 1 && (
                      <span aria-hidden="true" className="hidden font-mono text-xs text-[#8E969A] sm:inline">
                        →
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-12" role="tabpanel">
            <div className="border border-white/10 bg-[#0B0C0E] p-5 lg:col-span-4">
              <div className="font-mono text-xs text-[#C8F904]">{activeStage.period}</div>
              <div className="mt-1 font-display text-2xl font-bold text-[#F2F4F3]">
                {activeStage.labelCn}
              </div>
              <div className="mt-0.5 font-mono text-xs text-[#8E969A]">
                {activeStage.labelEn}
              </div>
              <div className="mt-4 border-t border-white/10 pt-4 text-xs text-[#D0D5D5]">
                <span className="font-mono text-[#8E969A]">代表人物：</span>
                <p className="mt-1 leading-relaxed text-[#F2F4F3]">{activeStage.keyFigures}</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              <div className="border border-white/10 bg-[#0B0C0E] p-4">
                <div className="font-mono text-[11px] text-[#8E969A]">核心研究问题</div>
                <p className="mt-2 text-xs leading-relaxed text-[#D8DCDC]">
                  {activeStage.coreQuestion}
                </p>
              </div>
              <div className="border border-white/10 bg-[#0B0C0E] p-4">
                <div className="font-mono text-[11px] text-[#8E969A]">价值决定基础</div>
                <p className="mt-2 text-xs leading-relaxed text-[#D8DCDC]">
                  {activeStage.valueFoundation}
                </p>
              </div>
              <div className="border border-white/10 bg-[#0B0C0E] p-4">
                <div className="font-mono text-[11px] text-[#8E969A]">主要分析方法</div>
                <p className="mt-2 text-xs leading-relaxed text-[#D8DCDC]">
                  {activeStage.analyticalMethod}
                </p>
              </div>
              <div className="border border-white/10 bg-[#0B0C0E] p-4">
                <div className="font-mono text-[11px] text-[#C8F904]">历史定位</div>
                <p className="mt-2 text-xs leading-relaxed text-[#D8DCDC]">
                  {activeStage.historicalPosition}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Closing Thesis Statement */}
        <div className="mt-10 border border-[#C8F904]/30 bg-[#11140E] p-6 sm:p-8">
          <div className="font-mono text-xs text-[#C8F904]">结语 · HISTORICAL SYNTHESIS</div>
          <p className="mt-3 font-serif text-base leading-loose text-[#F2F4F3] sm:text-lg">
            经济思想的发展并非简单的理论替代，而是在继承、争论与创新中不断推进。不同历史时期的经济学家，从各自时代的经济问题出发，逐渐构建起更加系统的经济分析框架。
          </p>
        </div>

        {/* Academic References */}
        <div className="mt-12 border-t border-white/12 pt-8">
          <h3 className="font-mono text-xs font-semibold tracking-wider text-[#8E969A]">
            主要参考书目与文献档案 · SELECTED BIBLIOGRAPHY
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ACADEMIC_REFERENCES.map((ref) => (
              <div
                key={ref.work}
                className="border border-white/10 bg-[#111315] p-3.5 text-xs"
              >
                <div className="font-medium text-[#F2F4F3]">{ref.author}</div>
                <div className="mt-1 text-[#C7CDCE]">{ref.work}</div>
                <div className="mt-1.5 font-mono text-[11px] text-[#8E969A]">{ref.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
