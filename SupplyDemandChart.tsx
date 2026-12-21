import { useMemo, useState } from 'react';
import { computeEquilibrium } from '../utils/economicsMath';

type FocusRegion = 'equilibrium' | 'demand' | 'supply' | 'cs' | 'ps';

const REGION_DETAILS: Record<
  FocusRegion,
  { title: string; en: string; desc: string }
> = {
  equilibrium: {
    title: '市场均衡点 E (P*, Q*)',
    en: 'EQUILIBRIUM PRICE & QUANTITY',
    desc: '当需求价格等于供给价格时，买方意愿购买量与卖方意愿供给量完全出清。马歇尔指出，如同剪刀的两片刀刃，效用（需求）与成本（供给）共同决定市场均衡价格。',
  },
  demand: {
    title: '需求曲线 D',
    en: 'DEMAND CURVE (MARGINAL UTILITY)',
    desc: '向右下方倾斜，反映边际效用递减规律：消费数量增加时，消费者对最后一单位商品的最高支付意愿（边际需求价格）逐步下降。',
  },
  supply: {
    title: '供给曲线 S',
    en: 'SUPPLY CURVE (MARGINAL COST)',
    desc: '向右上方倾斜，反映短期内随产量扩张引起的边际生产成本递增规律：企业只有获得更高的市场价格，才愿意增加额外单位产量。',
  },
  cs: {
    title: '消费者剩余 (CS)',
    en: 'CONSUMER SURPLUS',
    desc: '需求曲线以下、均衡价格线 P* 以上的三角形区域。衡量消费者愿意支付的最高总价与按统一市场价实际支付总额之间的净福利盈余。',
  },
  ps: {
    title: '生产者剩余 (PS)',
    en: 'PRODUCER SURPLUS',
    desc: '均衡价格线 P* 以下、供给曲线以上的三角形区域。衡量厂商实际获得的总销售收入超出其边际生产成本之和的净收益。',
  },
};

export function SupplyDemandChart() {
  const [demandShift, setDemandShift] = useState<number>(0);
  const [supplyShift, setSupplyShift] = useState<number>(0);
  const [activeRegion, setActiveRegion] = useState<FocusRegion>('equilibrium');
  const [hoveredElement, setHoveredElement] = useState<FocusRegion | null>(null);

  const eq = useMemo(
    () => computeEquilibrium({ demandShift, supplyShift }),
    [demandShift, supplyShift]
  );

  const baseEq = useMemo(
    () => computeEquilibrium({ demandShift: 0, supplyShift: 0 }),
    []
  );

  const inspectedRegion = hoveredElement ?? activeRegion;
  const info = REGION_DETAILS[inspectedRegion];

  // SVG coordinate system: Q in [0, 100], P in [0, 140]
  const width = 560;
  const height = 380;
  const padL = 56;
  const padR = 28;
  const padT = 26;
  const padB = 46;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxQ = 100;
  const maxP = 140;

  const toX = (q: number) => padL + (Math.min(maxQ, Math.max(0, q)) / maxQ) * plotW;
  const toY = (p: number) => padT + (1 - Math.min(maxP, Math.max(0, p)) / maxP) * plotH;

  // Demand line endpoints: P = a - b*Q
  const dStartQ = 0;
  const dStartP = eq.demandIntercept;
  const dEndQ = Math.min(maxQ, eq.demandIntercept / eq.demandSlope);
  const dEndP = Math.max(0, eq.demandIntercept - eq.demandSlope * dEndQ);

  // Supply line endpoints: P = c + d*Q
  const sStartQ = 0;
  const sStartP = eq.supplyIntercept;
  const sEndQ = Math.min(maxQ, (maxP - eq.supplyIntercept) / eq.supplySlope);
  const sEndP = Math.min(maxP, eq.supplyIntercept + eq.supplySlope * sEndQ);

  // Base reference lines when shifted
  const isShifted = demandShift !== 0 || supplyShift !== 0;

  const eqX = toX(eq.qStar);
  const eqY = toY(eq.pStar);

  // CS Polygon: (0, a), (qStar, pStar), (0, pStar)
  const csPoints = `${toX(0)},${toY(eq.demandIntercept)} ${eqX},${eqY} ${toX(0)},${eqY}`;
  // PS Polygon: (0, pStar), (qStar, pStar), (0, c)
  const psPoints = `${toX(0)},${eqY} ${eqX},${eqY} ${toX(0)},${toY(eq.supplyIntercept)}`;

  return (
    <div className="border border-white/15 bg-[#0D0F11] p-5 sm:p-7">
      {/* Header + Presets */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-center">
        <div>
          <p className="font-mono text-xs text-[#C8F904]">
            马歇尔局部均衡实验室 · PARTIAL EQUILIBRIUM SIMULATOR
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-[#F2F4F3] sm:text-2xl">
            供求交叉图（Marshallian Cross）与福利剩余交互模型
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="供求冲击预设情景">
          {[
            { label: '原始均衡', d: 0, s: 0 },
            { label: '需求扩张', d: 22, s: 0 },
            { label: '技术进步 (供给+)', d: 0, s: 20 },
            { label: '成本冲击 (供给-)', d: 0, s: -20 },
          ].map((preset) => {
            const active = demandShift === preset.d && supplyShift === preset.s;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setDemandShift(preset.d);
                  setSupplyShift(preset.s);
                }}
                className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? 'border-[#C8F904] bg-[#C8F904]/15 text-[#C8F904]'
                    : 'border-white/15 bg-[#14171A] text-[#A3ACAF] hover:text-[#F2F4F3]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Two-Zone Interactive Sandbox */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left: SVG Supply & Demand Graph */}
        <div className="lg:col-span-7">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-auto w-full border border-white/12 bg-[#090A0B]"
            role="img"
            aria-label="马歇尔供求均衡、消费者剩余与生产者剩余交互图表"
          >
            {/* Coordinate grid */}
            {[20, 40, 60, 80, 100, 120].map((p) => {
              const nearEqP = Math.abs(p - eq.pStar) < 8;
              return (
                <g key={`p-${p}`}>
                  <line
                    x1={padL}
                    y1={toY(p)}
                    x2={width - padR}
                    y2={toY(p)}
                    stroke="rgba(242,244,243,0.06)"
                  />
                  {!nearEqP && (
                    <text
                      x={padL - 8}
                      y={toY(p) + 4}
                      textAnchor="end"
                      fill="#8E969A"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {p}
                    </text>
                  )}
                </g>
              );
            })}
            {[20, 40, 60, 80].map((q) => {
              const nearEqQ = Math.abs(q - eq.qStar) < 8;
              return (
                <g key={`q-${q}`}>
                  <line
                    x1={toX(q)}
                    y1={padT}
                    x2={toX(q)}
                    y2={height - padB}
                    stroke="rgba(242,244,243,0.06)"
                  />
                  {!nearEqQ && (
                    <text
                      x={toX(q)}
                      y={height - padB + 16}
                      textAnchor="middle"
                      fill="#8E969A"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {q}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Consumer Surplus Area (Clickable & Hoverable) */}
            <polygon
              points={csPoints}
              fill="#C8F904"
              fillOpacity={inspectedRegion === 'cs' ? 0.28 : 0.12}
              stroke={inspectedRegion === 'cs' ? '#C8F904' : 'none'}
              strokeWidth="1"
              className="cursor-pointer transition-opacity duration-150"
              onMouseEnter={() => setHoveredElement('cs')}
              onMouseLeave={() => setHoveredElement(null)}
              onClick={() => setActiveRegion('cs')}
            />
            <text
              x={toX(eq.qStar * 0.26)}
              y={toY((eq.demandIntercept + eq.pStar * 2) / 3)}
              fill="#C8F904"
              fontSize="11"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
              className="pointer-events-none"
            >
              CS
            </text>

            {/* Producer Surplus Area (Clickable & Hoverable) */}
            <polygon
              points={psPoints}
              fill="#FF6B35"
              fillOpacity={inspectedRegion === 'ps' ? 0.28 : 0.12}
              stroke={inspectedRegion === 'ps' ? '#FF6B35' : 'none'}
              strokeWidth="1"
              className="cursor-pointer transition-opacity duration-150"
              onMouseEnter={() => setHoveredElement('ps')}
              onMouseLeave={() => setHoveredElement(null)}
              onClick={() => setActiveRegion('ps')}
            />
            <text
              x={toX(eq.qStar * 0.26)}
              y={toY((eq.supplyIntercept + eq.pStar * 2) / 3)}
              fill="#FF6B35"
              fontSize="11"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
              className="pointer-events-none"
            >
              PS
            </text>

            {/* Ghost baseline curves when shifted */}
            {isShifted && (
              <g opacity="0.28">
                <line
                  x1={toX(0)}
                  y1={toY(100)}
                  x2={toX(100)}
                  y2={toY(0)}
                  stroke="#C8F904"
                  strokeDasharray="4 4"
                  strokeWidth="1.2"
                />
                <line
                  x1={toX(0)}
                  y1={toY(20)}
                  x2={toX(100)}
                  y2={toY(120)}
                  stroke="#FF6B35"
                  strokeDasharray="4 4"
                  strokeWidth="1.2"
                />
                <circle
                  cx={toX(baseEq.qStar)}
                  cy={toY(baseEq.pStar)}
                  r="4"
                  fill="none"
                  stroke="#F2F4F3"
                />
              </g>
            )}

            {/* Axes */}
            <line
              x1={padL}
              y1={padT}
              x2={padL}
              y2={height - padB}
              stroke="rgba(242,244,243,0.45)"
              strokeWidth="1.2"
            />
            <line
              x1={padL}
              y1={height - padB}
              x2={width - padR}
              y2={height - padB}
              stroke="rgba(242,244,243,0.45)"
              strokeWidth="1.2"
            />

            {/* Axis Labels */}
            <text
              x={padL - 12}
              y={padT - 8}
              fill="#F2F4F3"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              P (价格)
            </text>
            <text
              x={width - padR}
              y={height - padB + 32}
              textAnchor="end"
              fill="#F2F4F3"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              Q (数量)
            </text>

            {/* Equilibrium dashed projections */}
            <line
              x1={padL}
              y1={eqY}
              x2={eqX}
              y2={eqY}
              stroke="#F2F4F3"
              strokeDasharray="4 3"
              strokeOpacity="0.65"
            />
            <line
              x1={eqX}
              y1={eqY}
              x2={eqX}
              y2={height - padB}
              stroke="#F2F4F3"
              strokeDasharray="4 3"
              strokeOpacity="0.65"
            />

            {/* Demand Curve D */}
            <line
              x1={toX(dStartQ)}
              y1={toY(dStartP)}
              x2={toX(dEndQ)}
              y2={toY(dEndP)}
              stroke="#C8F904"
              strokeWidth={inspectedRegion === 'demand' ? 3.5 : 2.4}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredElement('demand')}
              onMouseLeave={() => setHoveredElement(null)}
              onClick={() => setActiveRegion('demand')}
            />
            <text
              x={toX(dEndQ) - 14}
              y={toY(dEndP) - 8}
              fill="#C8F904"
              fontSize="12"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
              className="pointer-events-none"
            >
              D
            </text>

            {/* Supply Curve S */}
            <line
              x1={toX(sStartQ)}
              y1={toY(sStartP)}
              x2={toX(sEndQ)}
              y2={toY(sEndP)}
              stroke="#FF6B35"
              strokeWidth={inspectedRegion === 'supply' ? 3.5 : 2.4}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredElement('supply')}
              onMouseLeave={() => setHoveredElement(null)}
              onClick={() => setActiveRegion('supply')}
            />
            <text
              x={toX(sEndQ) - 18}
              y={toY(sEndP) + 14}
              fill="#FF6B35"
              fontSize="12"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
              className="pointer-events-none"
            >
              S
            </text>

            {/* P* and Q* axis readouts */}
            <text
              x={padL - 6}
              y={eqY + 4}
              textAnchor="end"
              fill="#C8F904"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              P*={eq.pStar}
            </text>
            <text
              x={eqX}
              y={height - padB + 30}
              textAnchor="middle"
              fill="#C8F904"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              Q*={eq.qStar}
            </text>

            {/* Equilibrium Point E */}
            <circle
              cx={eqX}
              cy={eqY}
              r={inspectedRegion === 'equilibrium' ? 7 : 5.5}
              fill="#090A0B"
              stroke="#C8F904"
              strokeWidth="2.5"
              className="cursor-pointer"
              onMouseEnter={() => setHoveredElement('equilibrium')}
              onMouseLeave={() => setHoveredElement(null)}
              onClick={() => setActiveRegion('equilibrium')}
            />
            <text
              x={eqX + 10}
              y={eqY - 10}
              fill="#F2F4F3"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
              className="pointer-events-none"
            >
              E ({eq.qStar}, {eq.pStar})
            </text>
          </svg>

          {/* Interactive region quick-select tabs */}
          <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="图表结构区域解析">
            {(
              [
                { id: 'equilibrium', label: '均衡点 E' },
                { id: 'demand', label: '需求曲线 D' },
                { id: 'supply', label: '供给曲线 S' },
                { id: 'cs', label: '消费者剩余 CS' },
                { id: 'ps', label: '生产者剩余 PS' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveRegion(tab.id)}
                className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  activeRegion === tab.id
                    ? 'border-[#C8F904] bg-[#C8F904]/15 text-[#C8F904]'
                    : 'border-white/10 bg-[#14171A] text-[#8E969A] hover:text-[#F2F4F3]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Parameter Controls & Live Readouts */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          {/* Sliders */}
          <div className="space-y-4 border border-white/10 bg-[#131619] p-4">
            <div>
              <div className="flex items-center justify-between font-mono text-xs">
                <label htmlFor="demand-shift-slider" className="text-[#F2F4F3]">
                  需求移动 (ΔD)
                </label>
                <span className="tabular-nums text-[#C8F904]">
                  {demandShift > 0 ? `+${demandShift}` : demandShift}
                </span>
              </div>
              <input
                id="demand-shift-slider"
                type="range"
                min={-30}
                max={30}
                step={2}
                value={demandShift}
                onChange={(e) => setDemandShift(Number(e.target.value))}
                className="mt-2 h-1.5 w-full cursor-pointer accent-[#C8F904]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between font-mono text-xs">
                <label htmlFor="supply-shift-slider" className="text-[#F2F4F3]">
                  供给移动 (ΔS)
                </label>
                <span className="tabular-nums text-[#FF6B35]">
                  {supplyShift > 0 ? `+${supplyShift}` : supplyShift}
                </span>
              </div>
              <input
                id="supply-shift-slider"
                type="range"
                min={-30}
                max={30}
                step={2}
                value={supplyShift}
                onChange={(e) => setSupplyShift(Number(e.target.value))}
                className="mt-2 h-1.5 w-full cursor-pointer accent-[#FF6B35]"
              />
            </div>
          </div>

          {/* Numeric equilibrium telemetry */}
          <div className="grid grid-cols-2 gap-2.5 font-mono">
            <div className="border border-white/10 bg-[#090A0B] p-3">
              <div className="text-[11px] text-[#8E969A]">均衡价格 P*</div>
              <div className="mt-1 text-xl font-bold tabular-nums text-[#F2F4F3]">
                {eq.pStar}
              </div>
            </div>
            <div className="border border-white/10 bg-[#090A0B] p-3">
              <div className="text-[11px] text-[#8E969A]">均衡数量 Q*</div>
              <div className="mt-1 text-xl font-bold tabular-nums text-[#F2F4F3]">
                {eq.qStar}
              </div>
            </div>
            <div className="border border-[#C8F904]/25 bg-[#C8F904]/[0.05] p-3">
              <div className="text-[11px] text-[#C8F904]">消费者剩余 CS</div>
              <div className="mt-1 text-lg font-bold tabular-nums text-[#C8F904]">
                {eq.consumerSurplus}
              </div>
            </div>
            <div className="border border-[#FF6B35]/25 bg-[#FF6B35]/[0.05] p-3">
              <div className="text-[11px] text-[#FF6B35]">生产者剩余 PS</div>
              <div className="mt-1 text-lg font-bold tabular-nums text-[#FF6B35]">
                {eq.producerSurplus}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border border-white/10 bg-[#131619] px-4 py-2.5 font-mono text-xs">
            <span className="text-[#8E969A]">均衡点需求价格弹性 |Ed|</span>
            <span className="font-bold tabular-nums text-[#F2F4F3]">
              {eq.demandElasticityAtEq}
            </span>
          </div>

          {/* Focused Element Explanation */}
          <div className="border border-white/15 bg-[#090A0B] p-4">
            <div className="font-mono text-[11px] text-[#C8F904]">{info.en}</div>
            <h4 className="mt-0.5 font-display text-base font-bold text-[#F2F4F3]">
              {info.title}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-[#C7CDCE]">{info.desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
