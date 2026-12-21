export type EraCategory =
  | 'CLASSICAL_ORIGIN'
  | 'CLASSICAL_EXPANSION'
  | 'CLASSICAL_SYNTHESIS'
  | 'MARGINAL_REVOLUTION'
  | 'NEOCLASSICAL_SYNTHESIS';

export interface EconomistProfile {
  id: string;
  archiveCode: string;
  name: string;
  englishName: string;
  years: string;
  nationality: string;
  eraTag: string;
  eraCategory: EraCategory;
  shortRole: string;
  keyBadge: string;
  historicalContext: string;
  majorWorks: { title: string; englishTitle: string; year: string; note: string }[];
  coreTheories: { name: string; summary: string }[];
  contributions: string[];
  influence: string;
  quote: {
    text: string;
    source: string;
  };
}

export const ECONOMISTS: Record<string, EconomistProfile> = {
  smith: {
    id: 'smith',
    archiveCode: 'ARC-01 · 1723–1790',
    name: '亚当·斯密',
    englishName: 'Adam Smith',
    years: '1723–1790',
    nationality: '苏格兰（英国）',
    eraTag: '古典经济学奠基人',
    eraCategory: 'CLASSICAL_ORIGIN',
    shortRole: '确立现代政治经济学独立学科体系，揭示市场价格自发调节与劳动分工的增长机制。',
    keyBadge: '劳动分工 · 看不见的手 · 绝对优势',
    historicalContext:
      '活跃于苏格兰启蒙运动与第一次工业革命前夜。面对重商主义的贸易管制与行会垄断，斯密从道德哲学与商业社会实践出发，系统论证了自由竞争与劳动生产率如何驱动国家富强。',
    majorWorks: [
      {
        title: '《道德情操论》',
        englishTitle: 'The Theory of Moral Sentiments',
        year: '1759',
        note: '以“同情共感”和“公正的旁观者”探讨人类道德秩序与社会约束。',
      },
      {
        title: '《国民财富的性质和原因的研究》（简称《国富论》）',
        englishTitle: 'The Wealth of Nations',
        year: '1776',
        note: '古典政治经济学奠基巨著，构建了生产、交换、分配与政策的系统框架。',
      },
    ],
    coreTheories: [
      {
        name: '劳动分工与生产力增长',
        summary: '分工通过提高熟练度、节省工序转换时间与促进工具发明极大地提高了劳动生产力，且分工深度受市场规模制约。',
      },
      {
        name: '自然价格与市场价格',
        summary: '市场价格受即时供求支配，但竞争会将其不断拉向由自然工资、自然利润与自然地租构成的长期中心价格（自然价格）。',
      },
      {
        name: '自由市场与“看不见的手”',
        summary: '在法治与竞争框架下，个人追逐自身利益的分散决策会通过价格机制客观促进社会整体资源配置效率。',
      },
      {
        name: '绝对优势与自由贸易',
        summary: '各国应出口本国劳动生产率绝对高于他国的产品并进口成本更高的产品，驳斥重商主义的零和贸易观（区别于李嘉图的比较优势）。',
      },
    ],
    contributions: [
      '将财富的本质从金银货币转向年劳动产出的真实商品与服务流量。',
      '确立了地主、资本家、雇佣工人三大阶级及地租、利润、工资三大收入范畴，奠定古典分配分析雏形。',
      '系统划分了政府在国防、司法与公共基础设施方面的有限必要职能，确立了“廉价政府”原则。',
    ],
    influence:
      '直接开启了古典政治经济学黄金时代：李嘉图继承其价值与分配问题意识，萨伊在欧陆传播其自由市场框架，马尔萨斯与其有效需求及人口线索展开对话，构成后续一切经济分析的共同起点。',
    quote: {
      text: '我们每天所需的食物和饮料，不是出自屠户、酿酒师或面包师的恩惠，而是出于他们自利的打算。',
      source: '《国富论》第一篇第二章（1776）',
    },
  },
  ricardo: {
    id: 'ricardo',
    archiveCode: 'ARC-02A · 1772–1823',
    name: '大卫·李嘉图',
    englishName: 'David Ricardo',
    years: '1772–1823',
    nationality: '英国',
    eraTag: '古典价值与分配理论深化者',
    eraCategory: 'CLASSICAL_EXPANSION',
    shortRole: '以抽象演绎法重构劳动价值论与收入分配体系，提出比较优势理论与级差地租理论。',
    keyBadge: '比较优势 · 级差地租 · 劳动价值论',
    historicalContext:
      '成长于英国工业资本上升与《谷物法》激烈争论时期。作为成功的金融交易员与下议院议员，李嘉图以极度严密的抽象逻辑分析工业利润、工人生活费与地主地租之间的长期利益冲突。',
    majorWorks: [
      {
        title: '《政治经济学及赋税原理》',
        englishTitle: 'On the Principles of Political Economy and Taxation',
        year: '1817',
        note: '古典经济学理论巅峰之作，系统提出劳动价值论修正、级差地租与比较优势理论。',
      },
      {
        title: '《黄金的高价》',
        englishTitle: 'The High Price of Bullion',
        year: '1810',
        note: '货币数量论经典文献，推动英国恢复金本位可兑换制度。',
      },
    ],
    coreTheories: [
      {
        name: '比较优势理论（Comparative Advantage）',
        summary: '即使一国在所有商品上绝对效率都低于他国，只要两国机会成本比例存在差异，专注生产相对成本更低的产品仍能实现双赢贸易。',
      },
      {
        name: '级差地租理论（Differential Rent）',
        summary: '农产品价格由最劣等边际土地的生产成本决定；优等地因成本更低产生的超额收益归为地租，故地租是高粮价的结果而非原因。',
      },
      {
        name: '劳动价值论的严格化',
        summary: '主张商品价值主要由直接与间接（资本物化）耗费的劳动时间决定，并诚实探讨了固定资本比例与周转时间造成的93%近似修正问题。',
      },
      {
        name: '国民收入分配规律',
        summary: '认为政治经济学的核心任务是揭示地租、利润与工资在社会总产品中的分配法则；指出谷物价格上升会推高名义工资并挤压工业利润率。',
      },
    ],
    contributions: [
      '将政治经济学从经验叙述推进到高度一致的抽象演绎模型，确立了“李嘉图方法”。',
      '完善比较优势贸易模型，为废除贸易保护主义与理解机会成本奠定基础。',
      '通过边际土地收益递减概念，无意中孕育了后来新古典边际生产力分析的逻辑芽苗。',
    ],
    influence:
      '成为19世纪英国古典正统学派的理论核心；其分配冲突框架深刻影响了约翰·穆勒的整理与马克思的批判，而其与马尔萨斯关于价值与有效需求的长期论战则成为经济思想史著名公案。',
    quote: {
      text: '确立支配这种分配的法则，乃是政治经济学的主要问题。',
      source: '《政治经济学及赋税原理》序言（1817）',
    },
  },
  say: {
    id: 'say',
    archiveCode: 'ARC-02B · 1767–1832',
    name: '让-巴蒂斯特·萨伊',
    englishName: 'Jean-Baptiste Say',
    years: '1767–1832',
    nationality: '法国',
    eraTag: '欧陆古典学派与市场法则奠基人',
    eraCategory: 'CLASSICAL_EXPANSION',
    shortRole: '提出“萨伊定律”与生产三要素理论，将斯密思想系统化并引入效用与企业家角色。',
    keyBadge: '萨伊定律 · 生产三要素 · 企业家职能',
    historicalContext:
      '活跃于法国大革命后拿破仑统治至七月王朝初期。萨伊致力于将斯密《国富论》的宏大体系梳理成清晰可教学的科学分类（生产、分配、消费），并强调工商业创新者的核心作用。',
    majorWorks: [
      {
        title: '《政治经济学概论》',
        englishTitle: 'A Treatise on Political Economy',
        year: '1803',
        note: '确立政治经济学“生产—分配—消费”三分法教材体例，并首次系统阐述销售论（萨伊定律）。',
      },
    ],
    coreTheories: [
      {
        name: '萨伊定律（Law of Markets）',
        summary: '生产商品的过程同时支付了要素收入，货币仅作流通媒介，因此“产品总是用产品购买”；整体经济不会因购买力绝对缺失而出现永久性普遍过剩。',
      },
      {
        name: '生产三要素及其收入分配',
        summary: '认为生产是创造“效用”而非物质本身，由劳动、资本与自然资源（土地）共同完成，对应工资、利息（利润）与地租三类报酬。',
      },
      {
        name: '市场机制与局部危机',
        summary: '将市场萧条解释为部门间生产比例失调或行政干预阻碍流通，主张通过价格自由调整恢复供需平衡（不能简单等同于现代全部总需求理论）。',
      },
      {
        name: '企业家（Entrepreneur）概念',
        summary: '突出组合生产要素、承担经营风险与组织创新的企业家在市场协调中的独立地位。',
      },
    ],
    contributions: [
      '把斯密的劳动中心倾向拓展为涵盖效用创造与三要素协同的生产论，为后来法国均衡传统铺路。',
      '确立了经济学教科书长期沿用的“生产—分配—消费”逻辑结构。',
    ],
    influence:
      '在19世纪欧洲大陆与英美古典体系中极具传播力；其“销售论”引发了与马尔萨斯的直接交锋，并在20世纪成为凯恩斯构建宏观有效需求理论时重点批判的古典前提。',
    quote: {
      text: '一种产品一经产出，从那一刻起，就为价值与它相等的其他产品开辟了销路。',
      source: '《政治经济学概论》第一卷第十五章（1803）',
    },
  },
  malthus: {
    id: 'malthus',
    archiveCode: 'ARC-02C · 1766–1834',
    name: '托马斯·马尔萨斯',
    englishName: 'Thomas Robert Malthus',
    years: '1766–1834',
    nationality: '英国',
    eraTag: '人口理论提出者与有效需求先驱',
    eraCategory: 'CLASSICAL_EXPANSION',
    shortRole: '提出人口增长与生活资料矛盾定律，并在价值、地租与普遍过剩问题上与李嘉图激烈交锋。',
    keyBadge: '人口原理 · 有效需求 · 李马之争',
    historicalContext:
      '工业革命早期英国贫困问题与《济贫法》改革争论激烈。作为剑桥出身的牧师与政治经济学教授，马尔萨斯从经验观察出发，对启蒙时代的无限乐观主义与李嘉图纯粹长期均衡模型提出质疑。',
    majorWorks: [
      {
        title: '《人口原理》',
        englishTitle: 'An Essay on the Principle of Population',
        year: '1798',
        note: '提出人口几何级数增长与生活资料算术级数增长的矛盾及“积极抑制/预防抑制”机制。',
      },
      {
        title: '《政治经济学原理》',
        englishTitle: 'Principles of Political Economy',
        year: '1820',
        note: '系统阐述有效需求不足与普遍生产过剩的可能性，集中体现与李嘉图的学术分歧。',
      },
    ],
    coreTheories: [
      {
        name: '人口与生活资料矛盾',
        summary: '人口倾向于按几何级数倍增，食物供给至多按算术级数增长，导致长期内人均生活水平被压向生存边缘（马尔萨斯陷阱）。',
      },
      {
        name: '有效需求理论（Effective Demand）',
        summary: '区分潜在生产能力与有支付能力的实际需求，认为过度储蓄压缩消费会导致商品滞销、利润暴跌与普遍商业萧条。',
      },
      {
        name: '与李嘉图的价值及地租分歧',
        summary: '反对单纯的耗费劳动价值论，主张使用“支配劳动”与供求力量解释价值；在谷物法与地租问题上，强调地主阶层非生产性消费对维持总需求的必要性。',
      },
    ],
    contributions: [
      '将人口动态内生化于经济增长与工资决定模型之中，解释了前工业时代的长期停滞。',
      '在古典体系内部最早严密提出短期总需求不足与经济危机问题，保留了宏观波动的视角。',
    ],
    influence:
      '其人口思想直接启发了达尔文自然选择论与李嘉图工资理论；虽然在生前关于普遍过剩的论战中未能击败李嘉图—萨伊阵营，但20世纪凯恩斯盛赞其为“有效需求理论的真正奠基者”。',
    quote: {
      text: '人口在无所妨碍时，以几何级数增加；生活资料只以算术级数增加。',
      source: '《人口原理》第一章（1798）',
    },
  },
  mill: {
    id: 'mill',
    archiveCode: 'ARC-03 · 1806–1873',
    name: '约翰·斯图亚特·穆勒',
    englishName: 'John Stuart Mill',
    years: '1806–1873',
    nationality: '英国',
    eraTag: '古典政治经济学的集大成者',
    eraCategory: 'CLASSICAL_SYNTHESIS',
    shortRole: '系统整理并综合斯密、李嘉图与边沁思想，区分生产规律与分配规律，完成古典经济学总结。',
    keyBadge: '生产与分配二分 · 相互需求 · 自由主义',
    historicalContext:
      '维多利亚时代英国工业鼎盛与工人运动、社会改良思潮并兴。自幼接受父亲詹姆斯·穆勒与李嘉图学派的严格训练，后期吸收欧陆社会思想，致力于在维持古典市场机制效率的同时回应社会分配公正议题。',
    majorWorks: [
      {
        title: '《政治经济学原理及其在社会哲学上的若干应用》',
        englishTitle: 'Principles of Political Economy',
        year: '1848',
        note: '长达半个世纪的英语世界标准教材，标志古典政治经济学体系的集大成。',
      },
      {
        title: '《论自由》',
        englishTitle: 'On Liberty',
        year: '1859',
        note: '经典自由主义文献，界定个人自由与社会权力干涉的合理边界。',
      },
    ],
    coreTheories: [
      {
        name: '生产规律与分配规律的区分',
        summary: '生产规律受自然物理与技术条件限制，带有客观必然性；分配规律则由人类社会制度、习俗与法律塑造，可以通过制度改良加以调整。',
      },
      {
        name: '价值与国际贸易相互需求理论',
        summary: '发展李嘉图比较优势，证明国际贸易条件由两国对彼此出口商品的“相互需求强度与弹性”共同决定，将需求力量正式引入古典价格体系。',
      },
      {
        name: '自由主义与适度政府干预',
        summary: '原则上捍卫自由竞争与个人自主，但承认市场在教育、基础设施、自然垄断、儿童保护与缓解贫困方面存在正当干预空间。',
      },
      {
        name: '古典体系的系统化整理',
        summary: '综合斯密、李嘉图、萨伊与马尔萨斯的合理内核，厘清了供求均衡、工资基金（后修正）与资本积累的理论边界。',
      },
    ],
    contributions: [
      '完成古典政治经济学的总综合，使零散的争论凝聚为逻辑严整、兼顾哲学与政策的完整学科。',
      '通过“相互需求”概念在古典成本价值论的框架内架起了通向现代供求均衡分析的桥梁。',
      '以生产/分配二分法为福利经济学和社会民主改良政策提供了古典学理根基。',
    ],
    influence:
      '作为古典经济学的终结者与承上启下人物：在马歇尔于1890年出版《经济学原理》之前，穆勒的著述一直统治英美经济学教学，同时他晚年放弃“工资基金说”也预示了古典学派向新范式转型的迫近。',
    quote: {
      text: '财富生产的规律与条件具有物理真理的性质……财富的分配则纯粹是人类制度的事情。',
      source: '《政治经济学原理》第二篇第一章（1848）',
    },
  },
  menger: {
    id: 'menger',
    archiveCode: 'ARC-04A · 1840–1921',
    name: '卡尔·门格尔',
    englishName: 'Carl Menger',
    years: '1840–1921',
    nationality: '奥地利',
    eraTag: '奥地利学派创始人 · 边际革命先驱',
    eraCategory: 'MARGINAL_REVOLUTION',
    shortRole: '以因果—发生学方法提出主观价值论与财货等级理论，独立开启边际主义革命。',
    keyBadge: '主观价值论 · 边际效用 · 财货等级',
    historicalContext:
      '工作于维也纳帝国财经新闻与大学讲坛，面对德国历史学派否认普遍经济规律与古典学派过度聚焦生产成本的双重困境，门格尔试图从人类行为的本质重构普遍经济法则。',
    majorWorks: [
      {
        title: '《国民经济学原理》',
        englishTitle: 'Principles of Economics (Grundsätze der Volkswirtschaftslehre)',
        year: '1871',
        note: '拒绝使用微积分，以严谨文字逻辑独立阐发主观价值论与边际效用递减原理。',
      },
    ],
    coreTheories: [
      {
        name: '主观价值论（Subjective Value）',
        summary: '价值不存在于物体自身或过去耗费的劳动中，而是经济主体在稀缺条件下对某单位财货满足自身最迫切以外的“边际欲望”重要性的判断。',
      },
      {
        name: '财货等级与归属理论',
        summary: '区分直接满足需求的“第一级财货（消费品）”与间接的“高阶财货（生产资料）”，高阶财货的价值由其最终消费品的边际价值反向决定。',
      },
      {
        name: '非数学的因果演绎方法',
        summary: '坚持从真实个体在不确定性时间中的选择出发，重视真实动态过程与货币演化，不使用静态微分方程。',
      },
    ],
    contributions: [
      '彻底颠覆古典成本决定价格的因果方向，提出“最终消费需求决定要素成本”的现代视角。',
      '创立奥地利经济学派，对方法论个人主义、主观主义与动态市场过程理论影响深远。',
    ],
    influence:
      '由门生庞巴维克与维塞尔发扬光大，其主观边际分析与机会成本直觉深刻影响了20世纪米塞斯、哈耶克以及莱昂内尔·罗宾斯的稀缺性经济学定义。',
    quote: {
      text: '价值不是财货本身固有的属性，它只存在于经济人的意识之中。',
      source: '《国民经济学原理》第三章（1871）',
    },
  },
  jevons: {
    id: 'jevons',
    archiveCode: 'ARC-04B · 1835–1882',
    name: '威廉·斯坦利·杰文斯',
    englishName: 'William Stanley Jevons',
    years: '1835–1882',
    nationality: '英国',
    eraTag: '英国数理边际学派先驱',
    eraCategory: 'MARGINAL_REVOLUTION',
    shortRole: '明确宣告经济学必须是一门数学科学，提出“最后效用程度”解释交换价值。',
    keyBadge: '最后效用程度 · 数理化方法 · 交换均衡',
    historicalContext:
      '工业化高峰期英国逻辑学家、统计学家与经济学家。杰文斯公开挑战在英国占据正统地位的李嘉图—穆勒古典体系，提出“价值完全取决于效用”的激进变革宣言。',
    majorWorks: [
      {
        title: '《政治经济学理论》',
        englishTitle: 'The Theory of Political Economy',
        year: '1871',
        note: '运用微积分构建快乐与痛苦的边际计算，以“最后效用程度”推导两国/两人交换均衡比率。',
      },
      {
        title: '《煤炭问题》',
        englishTitle: 'The Coal Question',
        year: '1865',
        note: '提出著名的“杰文斯悖论”：能源效率提升反而可能增加总能源消耗。',
      },
    ],
    coreTheories: [
      {
        name: '最后效用程度（Final Degree of Utility）',
        summary: '即边际效用（dU/dx）。消费者在交换达到均衡时，两种商品的边际效用之比必等于它们的价格之比。',
      },
      {
        name: '经济学数学化',
        summary: '主张“经济学如果想要成为一门科学，就必须是数学科学”，因为其研究对象（数量、效用、价格、成本）本质上是连续可微的数量关系。',
      },
      {
        name: '劳动供给的负效用均衡',
        summary: '工人决定工作时长，直至继续劳动的边际痛苦（负效用）等于所得工资带来的边际效用为止。',
      },
    ],
    contributions: [
      '率先将微积分最优化方法全面引入英国主流经济理论，重构消费者选择逻辑。',
      '有力打破李嘉图主义在英国学术界的垄断，促使马歇尔等新一代英国学者重新思考价值论。',
    ],
    influence:
      '奠定了微观消费者选择数学模型与指数统计研究的基础；尽管他一度矫枉过正地完全排斥生产成本的作用，但随后由马歇尔将其效用函数与供给成本完美结合。',
    quote: {
      text: '经过反复思考，我不得不提出一个略显激进的论断：价值完全取决于效用。',
      source: '《政治经济学理论》导论（1871）',
    },
  },
  walras: {
    id: 'walras',
    archiveCode: 'ARC-04C · 1834–1910',
    name: '莱昂·瓦尔拉斯',
    englishName: 'Léon Walras',
    years: '1834–1910',
    nationality: '法国（洛桑学派）',
    eraTag: '一般均衡理论创始人',
    eraCategory: 'MARGINAL_REVOLUTION',
    shortRole: '建立多市场联立方程一般均衡体系，以“稀缺性”与纯数理建模重塑经济学最高架构。',
    keyBadge: '一般均衡 · 多市场依存 · 试探机制',
    historicalContext:
      '受任于瑞士洛桑大学。瓦尔拉斯希望把物理学力学的严谨性引入社会科学，解决古典与局部视角无法回答的全局问题：当所有商品与生产要素市场同时开放时，价格体系如何达到协调一致？',
    majorWorks: [
      {
        title: '《纯粹经济学要义》',
        englishTitle: 'Elements of Pure Economics',
        year: '1874',
        note: '系统构建包含交换、生产、资本形成与货币的一般均衡数学联立方程系统。',
      },
    ],
    coreTheories: [
      {
        name: '一般均衡理论（General Equilibrium）',
        summary: '经济中任一商品的供求不仅取决于自身价格，还取决于所有其他商品和生产要素的价格；在完全竞争下存在一组让全部市场同时出清的均衡价格向量。',
      },
      {
        name: '稀缺性（Rareté）',
        summary: '瓦尔拉斯对边际效用的法语命名，作为联结消费者主观偏好与市场客观需求函数的核心变量。',
      },
      {
        name: '试探过程（Tâtonnement）与拍卖人',
        summary: '设想由市场“喊价”机制在未达成均衡前暂不成交，通过超额需求调高价格、超额供给压低价格，逐步收敛至一般均衡解。',
      },
    ],
    contributions: [
      '首次以数学形式完整表达了亚当·斯密“看不见的手”的全局互联图景。',
      '确立了经济模型内部一致性与方程计数均衡解的分析典范（洛桑学派）。',
    ],
    influence:
      '由帕累托继承并发展，并在20世纪由希克斯、萨缪尔森及阿罗—德布鲁严格公理化，构成现代宏观微基（DSGE）、可计算一般均衡（CGE）与理论微观经济学的核心数学骨架。',
    quote: {
      text: '纯粹经济学本质上是在假想的自由竞争体制下决定价格的科学。',
      source: '《纯粹经济学要义》第4课（1874）',
    },
  },
  marshall: {
    id: 'marshall',
    archiveCode: 'ARC-05 · 1842–1924',
    name: '阿尔弗雷德·马歇尔',
    englishName: 'Alfred Marshall',
    years: '1842–1924',
    nationality: '英国（剑桥学派）',
    eraTag: '新古典经济学体系奠基者',
    eraCategory: 'NEOCLASSICAL_SYNTHESIS',
    shortRole: '融汇古典生产成本供给论与边际主义效用需求论，构建现代局部均衡供求分析范式。',
    keyBadge: '供求剪刀 · 均衡价格 · 消费者/生产者剩余 · 弹性',
    historicalContext:
      '19世纪末剑桥大学核心学者。注：马歇尔并非1871–1874年边际主义革命的直接发起三人组之一（尽管他早年已独立运用几何与微积分思考边际关系），其历史地位在于经过二十余年沉淀，于1890年完成古典与边际的伟大综合。',
    majorWorks: [
      {
        title: '《经济学原理》',
        englishTitle: 'Principles of Economics',
        year: '1890',
        note: '新古典经济学开山与集成之作，首次提出供求曲线交叉、弹性、消费者剩余与长短期局部均衡框架。',
      },
    ],
    coreTheories: [
      {
        name: '供求均衡与“剪刀两刃”',
        summary: '价格既不由纯效用（需求）单方面决定，也不由纯成本（供给）单方面决定，而是由供给与需求两条曲线共同作用决定，正如剪刀的两片刀刃缺一不可。',
      },
      {
        name: '边际效用与边际成本的统一',
        summary: '需求曲线背后是边际效用递减规律，供给曲线背后是边际生产成本递增规律；市场均衡点同时满足边际收益评价与边际生产成本的平衡。',
      },
      {
        name: '消费者剩余与生产者剩余',
        summary: '利用需求曲线以下、价格线以上面积度量消费者净福利，以价格线以下、供给曲线以上面积度量生产者净收益。',
      },
      {
        name: '弹性、时间维度与局部均衡',
        summary: '发明无量纲的“需求价格弹性”；区分极短期（供给固定）、短期（资本不变调整产量）与长期（规模与技术可变），在“其他条件不变”下展开局部均衡分析。',
      },
    ],
    contributions: [
      '化解了古典价值论（客观成本）与边际革命（主观效用）的百年对立，确立了新古典经济学正统框架。',
      '创造性地将高深数学收敛于附录与脚注，而用直观的几何供求图形使经济学成为可广泛教学与政策应用的现代学科。',
    ],
    influence:
      '创立剑桥学派，直接培养出庇古（福利经济学）与凯恩斯（宏观经济学）等巨擘；今天所有经济学入门课程中的供求十字图、弹性与剩余分析，均源自马歇尔1890年体系。',
    quote: {
      text: '我们大可以合理地争论，究竟是剪刀的上刃还是下刃在裁纸，正如争论价值是由效用还是生产成本决定一样。',
      source: '《经济学原理》第五篇第三章（1890）',
    },
  },
};

export type RelationType =
  | 'INHERITANCE'
  | 'DEVELOPMENT'
  | 'DISAGREEMENT'
  | 'CRITIQUE'
  | 'REVISION'
  | 'SYNTHESIS';

export interface IntellectualRelation {
  id: string;
  from: string;
  to: string;
  type: RelationType;
  labelCn: string;
  labelEn: string;
  bidirectional?: boolean;
  summary: string;
}

export const RELATIONS: IntellectualRelation[] = [
  {
    id: 'smith-ricardo',
    from: 'smith',
    to: 'ricardo',
    type: 'DEVELOPMENT',
    labelCn: '继承与发展',
    labelEn: 'INHERITANCE & DEVELOPMENT',
    summary:
      '李嘉图在斯密自由市场与生产成本思路基础上，严格化劳动价值论，将绝对优势推进为比较优势，并建立级差地租与三大阶级分配模型。',
  },
  {
    id: 'smith-say',
    from: 'smith',
    to: 'say',
    type: 'INHERITANCE',
    labelCn: '继承与系统化',
    labelEn: 'INHERITANCE',
    summary:
      '萨伊将《国富论》自由市场思想传播至欧洲大陆，首创“生产—分配—消费”三分体系，并提出生产三要素与“萨伊定律”。',
  },
  {
    id: 'smith-malthus',
    from: 'smith',
    to: 'malthus',
    type: 'REVISION',
    labelCn: '修正与反思',
    labelEn: 'REVISION',
    summary:
      '马尔萨斯承袭斯密人口与资本线索，但通过“人口原理”与“有效需求”对自由增长的乐观预期提出悲观警告与修正。',
  },
  {
    id: 'ricardo-malthus',
    from: 'ricardo',
    to: 'malthus',
    type: 'DISAGREEMENT',
    labelCn: '理论分歧与争论',
    labelEn: 'DISAGREEMENT',
    bidirectional: true,
    summary:
      '围绕价值尺度（耗费劳动 vs 支配劳动）、《谷物法》利弊及“普遍生产过剩是否可能”（萨伊定律与有效需求）展开长达十余年的经典书信论战。',
  },
  {
    id: 'say-malthus',
    from: 'say',
    to: 'malthus',
    type: 'DISAGREEMENT',
    labelCn: '总需求分歧',
    labelEn: 'DISAGREEMENT',
    bidirectional: true,
    summary:
      '萨伊坚信“供给创造自身需求”，仅承认结构性局部失衡；马尔萨斯则强调非生产性消费不足会引发普遍有效需求匮乏。',
  },
  {
    id: 'ricardo-mill',
    from: 'ricardo',
    to: 'mill',
    type: 'SYNTHESIS',
    labelCn: '系统化综合',
    labelEn: 'SYNTHESIS',
    summary:
      '穆勒全面整理并吸纳斯密、李嘉图与萨伊成果，在保留李嘉图比较优势的基础上加入“相互需求”机制，并区分生产规律与制度性的分配规律。',
  },
  {
    id: 'mill-marginalism',
    from: 'mill',
    to: 'marginalism',
    type: 'CRITIQUE',
    labelCn: '范式批判与转折',
    labelEn: 'CRITIQUE & PARADIGM SHIFT',
    summary:
      '1870s门格尔、杰文斯与瓦尔拉斯从不同路径批判古典“劳动/成本价值论”，将分析中心转向主观效用、边际增量决策与数学化均衡。',
  },
  {
    id: 'mill-marshall',
    from: 'mill',
    to: 'marshall',
    type: 'INHERITANCE',
    labelCn: '古典供给成本继承',
    labelEn: 'INHERITANCE',
    summary:
      '马歇尔高度尊重古典学派尤其是穆勒与李嘉图关于长期生产成本与供给规律的分析，拒绝将古典经济学全盘抛弃。',
  },
  {
    id: 'marginalism-marshall',
    from: 'marginalism',
    to: 'marshall',
    type: 'SYNTHESIS',
    labelCn: '理论融合与综合',
    labelEn: 'SYNTHESIS',
    summary:
      '马歇尔并非1871–1874革命的直接发起者，但他在1890年《经济学原理》中将边际效用（需求刃）与古典生产成本（供给刃）融为一体，完成新古典经济学建构。',
  },
];

export interface ParadigmStage {
  id: 'classical' | 'marginal' | 'neoclassical';
  labelEn: string;
  labelCn: string;
  period: string;
  coreQuestion: string;
  valueFoundation: string;
  analyticalMethod: string;
  keyFigures: string;
  historicalPosition: string;
}

export const PARADIGM_STAGES: ParadigmStage[] = [
  {
    id: 'classical',
    labelEn: 'CLASSICAL ECONOMICS',
    labelCn: '古典经济学',
    period: '1776–1848',
    coreQuestion: '国民财富如何生产、积累并在地主、资本家与工人三大阶级之间进行长期分配？',
    valueFoundation: '以客观生产成本与劳动耗费为主导（斯密自然价格、李嘉图劳动价值论），关注长期供给规律。',
    analyticalMethod: '历史哲学叙述与抽象逻辑演绎结合，注重长期宏观增长趋势与制度政策辩论。',
    keyFigures: '亚当·斯密 · 大卫·李嘉图 · 萨伊 · 马尔萨斯 · 约翰·穆勒',
    historicalPosition: '使经济学脱离道德哲学与重商附庸，确立独立学科边界与自由市场分析根基。',
  },
  {
    id: 'marginal',
    labelEn: 'MARGINAL REVOLUTION',
    labelCn: '边际主义革命',
    period: '1871–1874',
    coreQuestion: '在既定稀缺资源约束下，理性的个体消费者与交换者如何在边际上进行最优选择？',
    valueFoundation: '转向主观效用评价与“最后一单位”的边际效用（门格尔主观价值、杰文斯最后效用程度、瓦尔拉斯稀缺性）。',
    analyticalMethod: '引入微积分边际增量分析、消费者偏好排序与多市场联立方程一般均衡架构。',
    keyFigures: '卡尔·门格尔 · 威廉·杰文斯 · 莱昂·瓦尔拉斯',
    historicalPosition: '实现“方法论转向”：把经济学研究重心从阶级生产与分配转向个体边际决策与价格形成机制。',
  },
  {
    id: 'neoclassical',
    labelEn: 'NEOCLASSICAL ECONOMICS',
    labelCn: '新古典经济学',
    period: '1890 以后',
    coreQuestion: '供给成本与需求效用如何通过市场价格机制达成局部或一般均衡，并实现资源最优配置？',
    valueFoundation: '统一古典成本供给与边际效用需求（马歇尔“剪刀两刃”比喻），兼顾短期需求主导与长期成本主导。',
    analyticalMethod: '局部均衡几何供求图、价格弹性、消费者/生产者剩余福利分析与分时段动态比较静态法。',
    keyFigures: '阿尔弗雷德·马歇尔（综合奠基者）及剑桥/洛桑后继学者',
    historicalPosition: '完成了古典传统与边际分析的制度性综合，奠定近现代主流微观经济学的教科书与研究范式。',
  },
];

export const ACADEMIC_REFERENCES = [
  {
    author: '亚当·斯密 (Adam Smith)',
    work: '《国民财富的性质和原因的研究》（The Wealth of Nations, 1776）',
    note: '古典政治经济学奠基原著',
  },
  {
    author: '大卫·李嘉图 (David Ricardo)',
    work: '《政治经济学及赋税原理》（On the Principles of Political Economy and Taxation, 1817）',
    note: '比较优势、级差地租与分配理论原著',
  },
  {
    author: '约翰·斯图亚特·穆勒 (John Stuart Mill)',
    work: '《政治经济学原理》（Principles of Political Economy, 1848）',
    note: '古典学派系统总结与相互需求理论原著',
  },
  {
    author: '阿尔弗雷德·马歇尔 (Alfred Marshall)',
    work: '《经济学原理》（Principles of Economics, 1890）',
    note: '新古典供求均衡、弹性与消费者剩余奠基原著',
  },
  {
    author: '约瑟夫·熊彼特 (Joseph A. Schumpeter)',
    work: '《经济分析史》（History of Economic Analysis, 1954）',
    note: '权威经济思想史通史参考文献',
  },
  {
    author: '马克·布劳格 (Mark Blaug)',
    work: '《经济理论的回顾》（Economic Theory in Retrospect, 5th ed., 1997）',
    note: '古典至新古典数理与方法论演进权威研究',
  },
];
