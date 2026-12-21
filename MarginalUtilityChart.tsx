import { useMemo, useState } from 'react';
import { computeUtilitySchedule } from '../utils/economicsMath';

/**
 * Interactive Total Utility (TU) and Marginal Utility (MU) visualizer for Part 04.
 */
export function MarginalUtilityChart() {
  const [selectedQ, setSelectedQ] = useState<number>(3);
  const schedule = useMemo(() => computeUtilitySchedule(7), []);
  const activePoint = schedule[selectedQ - 1] ?? schedule[0];

  const width = 520;
  const height = 270;
  const padL = 48;
  const padR = 24;
  const padT = 24;
  const padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxU = 75;
  const toX = (q: number) => padL + ((q - 0.5) / 7) * plotW;
  const toY = (val: number) => padT + (1 - val / maxU) * plotH;

  const tuPath = schedule
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(p.quantity)} ${toY(p.totalUtility)}`)
    .join(' ');

  const muPath = schedule
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(p.quantity)} ${toY(p.marginalUtility)}`)
    .join(' ');

  return (
    <div className="border border-white/15 bg-[#0D0F11] p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs text-[#C8F904]">
            数理边际分析图示 · MU = ΔU / ΔQ
          </p>
          <h4 className="mt-1 font-display text-lg font-bold text-[#F2F4F3]">
            总效用（TU）与边际效用递减（MU）交互曲线
          </h4>
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="mu-quantity-slider"
            className="font-mono text-xs text-[#8E969A]"
          >
            消费数量 Q = <span className="tabular-nums text-[#C8F904]">{selectedQ}</span> 单位
          </label>
          <input
            id="mu-quantity-slider"
            type="range"
            min={1}
            max={7}
            step={1}
            value={selectedQ}
            onChange={(e) => setSelectedQ(Number(e.target.value))}
            className="h-1.5 w-28 cursor-pointer accent-[#C8F904]"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-auto w-full border border-white/10 bg-[#090A0B]"
            role="img"
            aria-label="总效用曲线与边际效用递减曲线"
          >
            {/* Grid lines */}
            {[0, 20, 40, 60].map((val) => (
              <g key={val}>
                <line
                  x1={padL}
                  y1={toY(val)}
                  x2={width - padR}
                  y2={toY(val)}
                  stroke="rgba(242,244,243,0.08)"
                />
                <text
                  x={padL - 8}
                  y={toY(val) + 4}
                  textAnchor="end"
                  fill="#8E969A"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {val}
                </text>
              </g>
            ))}

            {/* Axes */}
            <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke="rgba(242,244,243,0.35)" />
            <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke="rgba(242,244,243,0.35)" />

            {/* TU Curve */}
            <path d={tuPath} fill="none" stroke="#F2F4F3" strokeWidth="2" />
            {/* MU Curve */}
            <path d={muPath} fill="none" stroke="#C8F904" strokeWidth="2.2" />

            {/* Vertical guide for selected Q */}
            <line
              x1={toX(selectedQ)}
              y1={padT}
              x2={toX(selectedQ)}
              y2={height - padB}
              stroke="#C8F904"
              strokeDasharray="3 3"
              strokeOpacity="0.6"
            />

            {/* Data points */}
            {schedule.map((p) => {
              const isSelected = p.quantity === selectedQ;
              return (
                <g key={p.quantity}>
                  <circle
                    cx={toX(p.quantity)}
                    cy={toY(p.totalUtility)}
                    r={isSelected ? 5 : 3}
                    fill={isSelected ? '#F2F4F3' : '#090A0B'}
                    stroke="#F2F4F3"
                    strokeWidth="1.5"
                    className="cursor-pointer"
                    onClick={() => setSelectedQ(p.quantity)}
                  />
                  <circle
                    cx={toX(p.quantity)}
                    cy={toY(p.marginalUtility)}
                    r={isSelected ? 5.5 : 3}
                    fill={isSelected ? '#C8F904' : '#090A0B'}
                    stroke="#C8F904"
                    strokeWidth="1.6"
                    className="cursor-pointer"
                    onClick={() => setSelectedQ(p.quantity)}
                  />
                  <text
                    x={toX(p.quantity)}
                    y={height - padB + 16}
                    textAnchor="middle"
                    fill={isSelected ? '#C8F904' : '#8E969A'}
                    fontSize="10.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Q{p.quantity}
                  </text>
                </g>
              );
            })}

            {/* Legend */}
            <text x={padL + 10} y={padT + 14} fill="#F2F4F3" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              — TU 总效用
            </text>
            <text x={padL + 105} y={padT + 14} fill="#C8F904" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              — MU 边际效用
            </text>
          </svg>
        </div>

        <div className="space-y-3 lg:col-span-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="border border-white/10 bg-[#14171A] p-3.5">
              <div className="font-mono text-[11px] text-[#8E969A]">总效用 TU(Q={selectedQ})</div>
              <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#F2F4F3]">
                {activePoint.totalUtility}
              </div>
            </div>
            <div className="border border-[#C8F904]/30 bg-[#C8F904]/[0.06] p-3.5">
              <div className="font-mono text-[11px] text-[#C8F904]">边际效用 MU(Q={selectedQ})</div>
              <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#C8F904]">
                +{activePoint.marginalUtility}
              </div>
            </div>
          </div>

          <div className="border border-white/10 bg-[#090A0B] p-4 text-xs leading-relaxed text-[#C7CDCE]">
            <p className="font-semibold text-[#F2F4F3]">水与钻石悖论的边际解答：</p>
            <p className="mt-1.5">
              水虽然拥有极高的“总效用（TU）”，但在丰裕供给下，消费第 {selectedQ} 单位水的“边际效用（MU = {activePoint.marginalUtility}）”显著下降；商品市场交换价值由最后一单位的边际效用而非全部总效用决定。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
