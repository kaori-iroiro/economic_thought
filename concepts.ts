export interface EconomicConcept {
  id: string;
  term: string;
  englishTerm: string;
  proposer: string;
  era: string;
  definition: string;
  significance: string;
  historicalImpact: string;
  comparison?: {
    title: string;
    detail: string;
  };
}

export const CONCEPTS: Record<string, EconomicConcept> = {
  division_of_labor: {
    id: 'division_of_labor',
    term: '劳动分工',
    englishTerm: 'Division of Labor',
    proposer: '亚当·斯密 (Adam Smith)',
    era: '1776 · 《国富论》',
    definition:
      '将复杂的生产过程拆解为若干简单、重复的专门工序，由不同工人专注完成，从而显著提升劳动熟练度、节约工序转换时间并催生专用工具改良。',
    significance:
      '斯密以制针厂为例论证分工是国民财富与劳动生产力增长的首要源泉，且分工的广度受限于市场交换规模（“分工受市场范围的限制”）。',
    historicalImpact:
      '奠定了古典增长理论与规模经济思想的基础，推动经济学从重商主义的流通视角转向生产效率视角。',
  },
  invisible_hand: {
    id: 'invisible_hand',
    term: '看不见的手',
    englishTerm: 'The Invisible Hand',
    proposer: '亚当·斯密 (Adam Smith)',
    era: '1759 / 1776 · 《道德情操论》《国富论》',
    definition:
      '个体在竞争性市场中追逐自身经济利益时，价格信号与竞争机制会自发引导资源流向社会最需要的领域，在无需中央强制指令的情况下促成整体秩序与福利增进。',
    significance:
      '论证了自由竞争市场具有自我调节能力，为限制国家特权干预、确立自由放任原则提供了核心学理依据（斯密同时保留了国防、司法与公共工程等政府职能）。',
    historicalImpact:
      '成为现代市场经济理论与一般均衡福利定理（第一福利定理）的思想先声，也是理解市场与政府边界的核心隐喻。',
  },
  natural_price: {
    id: 'natural_price',
    term: '自然价格',
    englishTerm: 'Natural Price',
    proposer: '亚当·斯密 (Adam Smith)',
    era: '1776 · 《国富论》',
    definition:
      '商品按社会一般水平（自然率）支付劳动工资、资本利润和土地地租所对应的长期均衡价格，相当于商品生产的“中心价格”。',
    significance:
      '区分了长期供给成本决定的“自然价格”与短期供求波动决定的“市场价格”，揭示了竞争条件下市场价格围绕自然价格上下波动的引力机制。',
    historicalImpact:
      '开启了古典价值论从生产成本解释长期价格的传统，为李嘉图劳动价值论及马歇尔长期均衡价格分析埋下伏笔。',
    comparison: {
      title: '自然价格 vs. 市场价格',
      detail:
        '市场价格（Market Price）由市场上实际供给量与有效需求之间的即时对比决定；当市场价格高于自然价格时，资源流入使供给增加，最终将价格拉回自然价格。',
    },
  },
  market_price: {
    id: 'market_price',
    term: '市场价格',
    englishTerm: 'Market Price',
    proposer: '亚当·斯密 (Adam Smith)',
    era: '1776 · 《国富论》',
    definition:
      '在特定时刻与地点，商品在市场上实际成交的价格，直接受市场上有效需求与现存供给量比例的调节。',
    significance:
      '市场价格的波动充当了资源配置的信号灯：高价吸引资本与劳动进入，低价促使要素退出。',
    historicalImpact:
      '构成了古典竞争动态调整过程的核心环节，与新古典短期价格决定机制一脉相承。',
  },
  absolute_advantage: {
    id: 'absolute_advantage',
    term: '绝对优势',
    englishTerm: 'Absolute Advantage',
    proposer: '亚当·斯密 (Adam Smith)',
    era: '1776 · 《国富论》',
    definition:
      '一国在某种商品生产上消耗的劳动或生产成本绝对低于另一国时所拥有的生产效率优势。各国应专注生产自身具绝对优势的产品并相互贸易。',
    significance:
      '以生产成本与国际分工反驳了重商主义“贸易是零和博弈”的观点，说明自由贸易能扩大各国消费可能性。',
    historicalImpact:
      '为自由贸易理论奠基，但其无法解释“一国在所有产品上生产率都低于他国时是否仍能获益”的问题。',
    comparison: {
      title: '绝对优势（斯密） vs. 比较优势（李嘉图）',
      detail:
        '斯密的绝对优势要求一国在至少一种商品上绝对生产率高于对方；李嘉图的比较优势则证明，即使一国在所有商品上效率都更低，只要两国机会成本比例存在差异，各自专业化生产相对劣势较小（比较优势）的产品仍能实现双赢贸易。',
    },
  },
  comparative_advantage: {
    id: 'comparative_advantage',
    term: '比较优势',
    englishTerm: 'Comparative Advantage',
    proposer: '大卫·李嘉图 (David Ricardo)',
    era: '1817 · 《政治经济学及赋税原理》',
    definition:
      '即便一国在所有商品的生产效率上都绝对高于或低于另一国，只要两国在不同商品生产上的相对劳动成本（机会成本）存在差异，各自出口相对优势更大（或相对劣势更小）的商品仍可使双方获益。',
    significance:
      '以严密的英葡呢绒与葡萄酒数值模型，彻底将国际贸易分工逻辑建立在相对成本而非绝对成本之上。',
    historicalImpact:
      '迄今仍是国际贸易理论最核心的基石之一，深刻影响了19世纪废除《谷物法》与全球自由贸易秩序。',
    comparison: {
      title: '为何与斯密不同？',
      detail:
        '斯密强调“绝对生产率高低”，李嘉图强调“国内两种商品的相对劳动成本比率”。因此李嘉图解释了发达国家与发展中国家之间广泛贸易的理论必然性。',
    },
  },
  differential_rent: {
    id: 'differential_rent',
    term: '级差地租',
    englishTerm: 'Differential Rent',
    proposer: '大卫·李嘉图 (David Ricardo)',
    era: '1817 · 《政治经济学及赋税原理》',
    definition:
      '由于土地肥力与地理位置存在自然差异，随着人口增长被迫耕种越来越贫瘠的边际土地，农产品价格由最劣等土地的生产成本决定，而较肥沃土地因成本较低所获得的超额收益即归为地租。',
    significance:
      '指出“谷物价格高并非因为支付了地租，恰恰相反，是因为谷物价格高才支付了地租”——地租是价格的结果而非价格的决定因素。',
    historicalImpact:
      '揭示了边际生产率递减的早期形态，并直接导向李嘉图对利润率下降趋势与反对地主利益保护（《谷物法》）的政策主张。',
  },
  labor_theory_of_value: {
    id: 'labor_theory_of_value',
    term: '劳动价值论',
    englishTerm: 'Labor Theory of Value',
    proposer: '亚当·斯密 / 大卫·李嘉图深化',
    era: '1776–1817',
    definition:
      '在可自由再生产的商品中，商品的交换价值主要由生产该商品所耗费的社会必要劳动时间（直接劳动与物化在工具机器中的间接劳动）决定。',
    significance:
      '李嘉图试图克服斯密“耗费劳动”与“支配劳动”混用的矛盾，寻找一种度量国民收入分配变化的“不变价值尺度”。',
    historicalImpact:
      '成为古典政治经济学分析生产与分配的主轴，后来既启发了马克思的剩余价值学说，也因无法解释资本周转差异与稀缺物品定价而成为边际主义批判的焦点。',
  },
  says_law: {
    id: 'says_law',
    term: '萨伊定律',
    englishTerm: "Say's Law (Law of Markets)",
    proposer: '让-巴蒂斯特·萨伊 (Jean-Baptiste Say)',
    era: '1803 · 《政治经济学概论》',
    definition:
      '在市场交易中，人们生产一种产品是为了换取其他产品，货币主要充当交易媒介；因此产品的总供给在创造商品的同时也创造了购买其他产品的购买力（“供给创造其自身的需求”）。',
    significance:
      '萨伊认为全社会不可能出现永久性的普遍生产过剩，所谓“危机”往往源于某些部门过度生产与另一些部门生产不足之间的结构性失衡。',
    historicalImpact:
      '在古典宏观思想中占据支配地位，但应谨慎对待其学术边界：萨伊主要分析实物交换与长期市场出清趋势，不能简单等同于现代经济学对短期货币需求与有效总需求不足问题的全部解释。',
    comparison: {
      title: '萨伊 vs. 马尔萨斯（普遍过剩之争）',
      detail:
        '萨伊与李嘉图坚持储蓄会迅速转化为投资与消费，否认长期普遍过剩；马尔萨斯则认为储蓄过度与非生产性消费不足可能导致“有效需求”缺口，引发普遍商业萧条。',
    },
  },
  effective_demand: {
    id: 'effective_demand',
    term: '有效需求',
    englishTerm: 'Effective Demand',
    proposer: '托马斯·马尔萨斯 (Thomas Robert Malthus)',
    era: '1820 · 《政治经济学原理》',
    definition:
      '具有实际货币购买力支撑、能够实现商品价值的社会总需求。马尔萨斯指出，仅有生产能力或潜在欲望并不足以消化全部产出，必须存在足够且持续的货币购买意愿。',
    significance:
      '在“普遍过剩（General Glut）”大论战中，马尔萨斯以此反驳萨伊定律，认为资本积累过快而消费需求不足会导致经济停滞与利润下滑。',
    historicalImpact:
      '虽然当时在学院派中不敌李嘉图与萨伊学派，但百年后凯恩斯高度评价马尔萨斯的洞见，将其视为“有效需求不足”宏观理论的重要先驱。',
  },
  population_theory: {
    id: 'population_theory',
    term: '人口理论',
    englishTerm: 'Malthusian Population Theory',
    proposer: '托马斯·马尔萨斯 (Thomas Robert Malthus)',
    era: '1798 · 《人口原理》',
    definition:
      '若无抑制因素，人口倾向于按几何级数（1, 2, 4, 8...）增长，而受限于土地资源，生活资料最多只能按算术级数（1, 2, 3, 4...）增长，由此产生长期生存压力。',
    significance:
      '解释了工业革命前社会长期处于“生存工资陷阱”的现象：实际工资短期上升会刺激人口膨胀，继而拉低人均粮食与工资水平。',
    historicalImpact:
      '深刻影响了李嘉图工资铁律与达尔文自然选择思想，使经济学在19世纪早期获得了“忧郁的科学”之称。',
  },
  production_vs_distribution: {
    id: 'production_vs_distribution',
    term: '生产规律与分配规律的区分',
    englishTerm: 'Laws of Production vs. Laws of Distribution',
    proposer: '约翰·斯图亚特·穆勒 (John Stuart Mill)',
    era: '1848 · 《政治经济学原理》',
    definition:
      '穆勒提出：财富的生产规律具有类似物理与自然科学的客观必然性，受技术和自然资源约束；而财富的分配规律则取决于特定社会的法律、习俗、产权安排与人类制度选择，是可以被社会改革改变的。',
    significance:
      '打破了早期古典经济学将收入分配视为不可更改的自然宿命的观点，为社会政策、劳工立法与改良主义开辟了理论空间。',
    historicalImpact:
      '标志古典政治经济学完成高度系统化整理的同时，也展现出其内部向制度与社会福利维度延伸的丰富性。',
  },
  reciprocal_demand: {
    id: 'reciprocal_demand',
    term: '相互需求理论',
    englishTerm: 'Theory of Reciprocal Demand',
    proposer: '约翰·斯图亚特·穆勒 (John Stuart Mill)',
    era: '1848 · 《政治经济学原理》',
    definition:
      '李嘉图的比较优势确定了国际贸易互利比率的上下限，而穆勒进一步指出：实际的国际交换比率（贸易条件）取决于贸易双方对彼此商品的需求强度与需求弹性。',
    significance:
      '填补了李嘉图国际价值理论中“只知成本边界、未知具体均衡比价”的空白，将需求因素引入古典国际价格决定之中。',
    historicalImpact:
      '成为后来马歇尔“提供曲线（Offer Curve）”与现代国际贸易一般均衡分析的直接基础。',
  },
  marginal_utility: {
    id: 'marginal_utility',
    term: '边际效用',
    englishTerm: 'Marginal Utility',
    proposer: '门格尔 / 杰文斯 / 瓦尔拉斯（1870s独立提出）',
    era: '1871–1874 · 边际主义革命',
    definition:
      '消费者每增加消费最后一单位商品所带来的额外主观满足程度（效用增量）。随着消费数量增加，边际效用通常呈递减趋势（边际效用递减规律）。',
    significance:
      '彻底破解了困扰古典经济学百年的“水与钻石悖论”：交换价值不由商品的“总效用”决定，也不单由历史投入的劳动决定，而由“最后一单位的边际效用”决定。',
    historicalImpact:
      '推动经济学分析重心从宏观生产成本与阶级分配转向微观个体在稀缺约束下的边际选择行为。',
  },
  subjective_value: {
    id: 'subjective_value',
    term: '主观价值论',
    englishTerm: 'Subjective Theory of Value',
    proposer: '卡尔·门格尔 (Carl Menger)',
    era: '1871 · 《国民经济学原理》',
    definition:
      '经济物品的价值并非物品内在固有的客观属性，也不由生产时耗费的劳动量决定，而是源于个人主体对其满足自身最不迫切欲望之重要性的主观评价。',
    significance:
      '门格尔将价值完全还原为人的需求与物品稀缺性之间的关系，从消费者评价出发推导出生产资料（高阶财货）的派生价值（归属理论）。',
    historicalImpact:
      '奠定了奥地利学派的方法论个人主义传统，与强调数学函数的杰文斯和瓦尔拉斯形成方法论对照。',
  },
  general_equilibrium: {
    id: 'general_equilibrium',
    term: '一般均衡',
    englishTerm: 'General Equilibrium',
    proposer: '莱昂·瓦尔拉斯 (Léon Walras)',
    era: '1874 · 《纯粹经济学要义》',
    definition:
      '将整个经济视为相互依存的多个商品市场与要素市场网络，通过联立方程组刻画所有价格与产量同时出清（供给等于需求）的系统均衡状态。',
    significance:
      '用严谨的数学形式证明了“一切市场价格彼此关联”的经济直觉，并提出“摸索（Tâtonnement）”机制设想价格如何趋近均衡。',
    historicalImpact:
      '开启了现代数理经济学与阿罗-德布鲁（Arrow-Debreu）一般均衡模型的先河，与马歇尔的局部均衡构成新古典分析的两大支柱。',
    comparison: {
      title: '一般均衡（瓦尔拉斯） vs. 局部均衡（马歇尔）',
      detail:
        '瓦尔拉斯同时考察经济中所有市场的相互依存（联立方程组）；马歇尔采用“其他条件不变（Ceteris Paribus）”假设，聚焦单个市场供求决定，兼顾实用性与直观几何工具。',
    },
  },
  equilibrium_price: {
    id: 'equilibrium_price',
    term: '均衡价格',
    englishTerm: 'Equilibrium Price',
    proposer: '阿尔弗雷德·马歇尔 (Alfred Marshall)',
    era: '1890 · 《经济学原理》',
    definition:
      '市场中需求价格与供给价格相等、买方愿意购买的数量恰好等于卖方愿意提供的数量时所对应的市场出清价格。',
    significance:
      '马歇尔用著名的“剪刀两刃”比喻调和了古典学派与边际学派的争论：短期内需求（效用）这片刀刃起主要作用，长期内供给（生产成本）这片刀刃起主导作用，但决定价格的是两者共同作用。',
    historicalImpact:
      '确立了新古典微观经济学最核心的供求十字图（Marshallian Cross）分析框架。',
  },
  consumer_surplus: {
    id: 'consumer_surplus',
    term: '消费者剩余',
    englishTerm: 'Consumer Surplus',
    proposer: '阿尔弗雷德·马歇尔 (Alfred Marshall)',
    era: '1890 · 《经济学原理》',
    definition:
      '消费者为获取一定数量商品所愿意支付的最高总价格，减去其按市场统一均衡价格实际支付的总金额之间的差额，几何上表现为需求曲线以下、均衡价格线以上的面积。',
    significance:
      '将抽象的主观边际效用转化为可用货币度量的福利指标，使经济学家能够评估税收、垄断或自由贸易带来的净社会福利得失。',
    historicalImpact:
      '成为现代福利经济学、公共财政税收分析与产业组织政策评估的核心工具之一。',
  },
  elasticity: {
    id: 'elasticity',
    term: '需求价格弹性',
    englishTerm: 'Price Elasticity of Demand',
    proposer: '阿尔弗雷德·马歇尔 (Alfred Marshall)',
    era: '1890 · 《经济学原理》',
    definition:
      '衡量商品需求量对其价格变动敏感程度的无量纲指标，即需求量变动的百分比与价格变动百分比之比（通常取绝对值或带负号定义）。',
    significance:
      '使经济学不再受限于具体的货币或重量单位，能够精确分析价格变动对厂商总收益、税收转嫁比例以及市场波动幅度的影响。',
    historicalImpact:
      '迅速推广至供给弹性、收入弹性与交叉弹性，成为实证经济计量与商业定价决策的基础工具。',
  },
  partial_equilibrium: {
    id: 'partial_equilibrium',
    term: '局部均衡分析',
    englishTerm: 'Partial Equilibrium Analysis',
    proposer: '阿尔弗雷德·马歇尔 (Alfred Marshall)',
    era: '1890 · 《经济学原理》',
    definition:
      '在“其他条件保持不变（Ceteris Paribus）”的假定下，暂时忽略其他关联市场的反馈扰动，单独考察某一特定商品或要素市场的供给、需求与价格均衡。',
    significance:
      '在复杂现实与可操作理论之间取得了精妙平衡，配合短期（供给固定）、中期（设备不变调整产量）与长期（规模可变）的时间维度分析，赋予经济学极强的现实解释力。',
    historicalImpact:
      '成为现代本科微观经济学与产业分析的标准范式。',
  },
};
