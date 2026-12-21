import { useState } from 'react';
import { RELATIONS, RelationType } from '../data/economists';

interface GraphNode {
  id: string;
  label: string;
  en: string;
  years: string;
  x: number;
  y: number;
}

const NODES: GraphNode[] = [
  { id: 'smith', label: '亚当·斯密', en: 'SMITH', years: '1776', x: 110, y: 180 },
  { id: 'ricardo', label: '大卫·李嘉图', en: 'RICARDO', years: '1817', x: 320, y: 78 },
  { id: 'say', label: '让-巴蒂斯特·萨伊', en: 'SAY', years: '1803', x: 320, y: 180 },
  { id: 'malthus', label: '托马斯·马尔萨斯', en: 'MALTHUS', years: '1798/1820', x: 320, y: 282 },
  { id: 'mill', label: '约翰·穆勒', en: 'J.S. MILL', years: '1848', x: 530, y: 180 },
  { id: 'marginalism', label: '边际主义革命', en: 'MENGER / JEVONS / WALRAS', years: '1871–74', x: 725, y: 88 },
  { id: 'marshall', label: '阿尔弗雷德·马歇尔', en: 'MARSHALL', years: '1890', x: 880, y: 180 },
];

type FilterOption = 'ALL' | 'LINEAGE' | 'DISAGREEMENT' | 'SYNTHESIS';

const RELATION_STYLE: Record<
  RelationType,
  { stroke: string; dash?: string; badge: string }
> = {
  INHERITANCE: { stroke: '#C8F904', badge: '继承' },
  DEVELOPMENT: { stroke: '#C8F904', badge: '发展' },
  REVISION: { stroke: '#9CA3AF', dash: '5 4', badge: '修正' },
  CRITIQUE: { stroke: '#FF6B35', dash: '6 3', badge: '批判' },
  DISAGREEMENT: { stroke: '#FF6B35', dash: '3 3', badge: '分歧' },
  SYNTHESIS: { stroke: '#F2F4F3', badge: '综合' },
};

interface RelationshipGraphProps {
  onOpenEconomist?: (id: string) => void;
}

export function RelationshipGraph({ onOpenEconomist }: RelationshipGraphProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('ricardo');
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterOption>('ALL');

  const activeNodeId = hoveredNodeId ?? selectedNodeId;

  const filteredRelations = RELATIONS.filter((rel) => {
    if (filter === 'ALL') return true;
    if (filter === 'LINEAGE') {
      return rel.type === 'INHERITANCE' || rel.type === 'DEVELOPMENT' || rel.type === 'REVISION';
    }
    if (filter === 'DISAGREEMENT') {
      return rel.type === 'DISAGREEMENT' || rel.type === 'CRITIQUE';
    }
    return rel.type === 'SYNTHESIS';
  });

  const activeRelations = filteredRelations.filter(
    (rel) => rel.from === activeNodeId || rel.to === activeNodeId
  );

  const connectedNodeIds = new Set<string>([activeNodeId]);
  activeRelations.forEach((rel) => {
    connectedNodeIds.add(rel.from);
    connectedNodeIds.add(rel.to);
  });

  const activeNode = NODES.find((n) => n.id === activeNodeId) ?? NODES[0];

  const getNodeById = (id: string) => NODES.find((n) => n.id === id);

  return (
    <div className="border border-white/15 bg-[#111315] p-5 sm:p-7">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 lg:flex-row lg:items-center">
        <div>
          <p className="font-mono text-xs text-[#C8F904]">
            交互式思想关系网络 · 悬停或点击节点隔离关联脉络
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-[#F2F4F3]">
            思想继承、学术分歧与范式综合图谱
          </h3>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="思想关系类型筛选">
          {[
            { id: 'ALL', label: '全部关系' },
            { id: 'LINEAGE', label: '继承与发展' },
            { id: 'DISAGREEMENT', label: '分歧与批判' },
            { id: 'SYNTHESIS', label: '系统综合' },
          ].map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id as FilterOption)}
                className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? 'border-[#C8F904] bg-[#C8F904]/15 text-[#C8F904]'
                    : 'border-white/15 bg-[#0B0C0E] text-[#8E969A] hover:text-[#F2F4F3]'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* SVG Network Canvas */}
      <div className="mt-5 overflow-x-auto border border-white/10 bg-[#0A0B0D] p-3">
        <svg
          viewBox="0 0 980 355"
          className="h-auto min-w-[700px] w-full select-none"
          role="img"
          aria-label="古典经济学至新古典经济学思想关系交互网络图"
        >
          <defs>
            <marker
              id="arrow-lime"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#C8F904" />
            </marker>
            <marker
              id="arrow-orange"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#FF6B35" />
            </marker>
            <marker
              id="arrow-white"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#F2F4F3" />
            </marker>
          </defs>

          {/* Subtle vertical timeline markers */}
          {[
            { x: 110, label: '1776' },
            { x: 320, label: '1798–1820' },
            { x: 530, label: '1848' },
            { x: 725, label: '1871–1874' },
            { x: 880, label: '1890' },
          ].map((col) => (
            <g key={col.label}>
              <line
                x1={col.x}
                y1={20}
                x2={col.x}
                y2={328}
                stroke="rgba(242,244,243,0.06)"
                strokeDasharray="2 4"
              />
              <text
                x={col.x}
                y={344}
                textAnchor="middle"
                fill="rgba(142,150,154,0.7)"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                {col.label}
              </text>
            </g>
          ))}

          {/* Edges */}
          {filteredRelations.map((rel) => {
            const fromNode = getNodeById(rel.from);
            const toNode = getNodeById(rel.to);
            if (!fromNode || !toNode) return null;

            const isHighlighted = rel.from === activeNodeId || rel.to === activeNodeId;
            const style = RELATION_STYLE[rel.type];

            // Curve slightly when connecting vertical siblings (Ricardo <-> Malthus) or crossing Say
            const dx = toNode.x - fromNode.x;
            const dy = toNode.y - fromNode.y;
            let pathD = '';

            if (rel.id === 'ricardo-malthus') {
              pathD = `M ${fromNode.x + 56} ${fromNode.y + 18} Q ${fromNode.x + 115} ${
                (fromNode.y + toNode.y) / 2
              } ${toNode.x + 56} ${toNode.y - 18}`;
            } else if (rel.id === 'say-malthus') {
              pathD = `M ${fromNode.x - 45} ${fromNode.y + 22} Q ${fromNode.x - 85} ${
                (fromNode.y + toNode.y) / 2
              } ${toNode.x - 45} ${toNode.y - 22}`;
            } else if (rel.id === 'mill-marshall') {
              pathD = `M ${fromNode.x + 25} ${fromNode.y + 28} Q 705 295 ${toNode.x - 30} ${
                toNode.y + 28
              }`;
            } else {
              const cx1 = fromNode.x + dx * 0.45;
              const cy1 = fromNode.y;
              const cx2 = toNode.x - dx * 0.45;
              const cy2 = toNode.y;
              const startX = fromNode.x + (Math.abs(dx) > 10 ? 77 : 0);
              const endX = toNode.x - (Math.abs(dx) > 10 ? 80 : 0);
              const startY = fromNode.y + (Math.abs(dx) <= 10 ? (dy > 0 ? 28 : -28) : 0);
              const endY = toNode.y - (Math.abs(dx) <= 10 ? (dy > 0 ? 28 : -28) : 0);
              pathD = `M ${startX} ${startY} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${endX} ${endY}`;
            }

            const markerId =
              style.stroke === '#C8F904'
                ? 'url(#arrow-lime)'
                : style.stroke === '#FF6B35'
                  ? 'url(#arrow-orange)'
                  : 'url(#arrow-white)';

            return (
              <path
                key={rel.id}
                d={pathD}
                fill="none"
                stroke={style.stroke}
                strokeWidth={isHighlighted ? 2.2 : 1.2}
                strokeDasharray={style.dash}
                strokeOpacity={isHighlighted ? 0.95 : 0.22}
                markerEnd={markerId}
                markerStart={rel.bidirectional ? markerId : undefined}
                className="transition-opacity duration-200"
              />
            );
          })}

          {/* Nodes */}
          {NODES.map((node) => {
            const isSelected = node.id === activeNodeId;
            const isConnected = connectedNodeIds.has(node.id);
            const dimmed = !isConnected;

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onMouseEnter={() => setHoveredNodeId(node.id)}
                onMouseLeave={() => setHoveredNodeId(null)}
                onClick={() => setSelectedNodeId(node.id)}
                role="button"
                tabIndex={0}
                aria-label={`聚焦节点：${node.label}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedNodeId(node.id);
                  }
                }}
                className="cursor-pointer outline-none"
                style={{ opacity: dimmed ? 0.3 : 1, transition: 'opacity 180ms ease' }}
              >
                <rect
                  x={-77}
                  y={-28}
                  width={154}
                  height={56}
                  fill={isSelected ? '#181C14' : '#121518'}
                  stroke={isSelected ? '#C8F904' : 'rgba(242,244,243,0.28)'}
                  strokeWidth={isSelected ? 1.8 : 1}
                />
                <text
                  x={0}
                  y={-4}
                  textAnchor="middle"
                  fill={isSelected ? '#C8F904' : '#F2F4F3'}
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="Noto Sans SC, sans-serif"
                >
                  {node.label}
                </text>
                <text
                  x={0}
                  y={15}
                  textAnchor="middle"
                  fill="#8E969A"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.en}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend + Active Node Relationship Breakdown */}
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-white/10 pb-4 font-mono text-[11px] text-[#8E969A]">
        <span className="flex items-center gap-2">
          <span className="inline-block h-[2px] w-5 bg-[#C8F904]" /> 继承 / 发展
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-[2px] w-5 border-t-2 border-dashed border-[#9CA3AF]" /> 修正
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-[2px] w-5 border-t-2 border-dashed border-[#FF6B35]" /> 分歧 / 批判
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-[2px] w-5 bg-[#F2F4F3]" /> 综合
        </span>
      </div>

      <div className="mt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-mono text-xs text-[#F2F4F3]">
            当前聚焦节点：<span className="text-[#C8F904]">{activeNode.label}</span>（{activeNode.years}）
          </h4>
          {onOpenEconomist && activeNode.id !== 'marginalism' && (
            <button
              type="button"
              onClick={() => onOpenEconomist(activeNode.id)}
              className="cursor-pointer font-mono text-xs text-[#C8F904] underline-offset-4 hover:underline"
            >
              查看 {activeNode.label} 完整人物档案
            </button>
          )}
        </div>

        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {activeRelations.length > 0 ? (
            activeRelations.map((rel) => {
              const fromLabel = getNodeById(rel.from)?.label ?? rel.from;
              const toLabel = getNodeById(rel.to)?.label ?? rel.to;
              const style = RELATION_STYLE[rel.type];
              return (
                <div
                  key={rel.id}
                  className="border border-white/10 bg-[#0B0C0E] p-3.5 text-xs leading-relaxed"
                >
                  <div className="flex items-center justify-between gap-2 font-mono">
                    <span className="font-semibold text-[#F2F4F3]">
                      {fromLabel} {rel.bidirectional ? '↔' : '→'} {toLabel}
                    </span>
                    <span
                      style={{ color: style.stroke }}
                      className="shrink-0 font-semibold"
                    >
                      {rel.labelCn}
                    </span>
                  </div>
                  <p className="mt-2 text-[#B9C0C2]">{rel.summary}</p>
                </div>
              );
            })
          ) : (
            <p className="text-xs text-[#8E969A]">
              当前筛选条件下该节点无匹配连线，请切换“全部关系”查看完整脉络。
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
