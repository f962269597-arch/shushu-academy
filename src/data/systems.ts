export type Difficulty = 1 | 2 | 3 | 4 | 5

export type SystemCategory = 'divination' | 'destiny' | 'physiognomy' | 'fengshui' | 'western'

export interface DivinationSystem {
  id: string
  name: string
  altNames: string[]
  category: SystemCategory
  difficulty: Difficulty
  emoji: string
  tagline: string
  description: string
  history: string
  principle: string
  useCases: string[]
  radarStats: {
    memory: number        // 记忆量 0-100
    comprehension: number // 理解难度 0-100
    practice: number      // 实践难度 0-100
    resources: number     // 资料丰富度 0-100
    timeToLearn: number   // 入门周期（天）
  }
  learningPath: {
    step: number
    title: string
    description: string
  }[]
  hasSimulator: boolean
  simulatorType?: 'coin-toss' | 'card-draw' | 'palm-calc' | 'birth-input' | 'number-input' | 'time-based'
  relatedSystems: string[]
}

export const DIVINATION_SYSTEMS: DivinationSystem[] = [
  // ============ 入门级 ============
  {
    id: 'xiaoliuren',
    name: '小六壬',
    altNames: ['掌诀推算', '马前课'],
    category: 'divination',
    difficulty: 1,
    emoji: '🤚',
    tagline: '掌中乾坤，三分钟学会掐指一算',
    description: '小六壬是中国传统占卜术中最为简便的一种，只需通过月、日、时三个数字在掌诀上推算，即可得出吉凶判断。因其简单易学，民间流传极广，被称为"马前课"，意为马前即可起课。',
    history: '小六壬起源于唐代，相传为李淳风所创，后经民间不断简化演变而来。因其只需手掌即可推算，不需任何工具，故而在古代行军、出行时特别实用。',
    principle: '以农历月、日、时三个数字，从寅位（大安）起正月，顺数至当月；再从当月位起初一，顺数至当日；最后从当日位起子时，顺数至当时。最终落位即是结果，共六个掌诀：大安、留连、速喜、赤口、小吉、空亡。',
    useCases: ['出行吉凶', '寻物方向', '事情成败', '日常小事决疑'],
    radarStats: {
      memory: 20,
      comprehension: 15,
      practice: 10,
      resources: 80,
      timeToLearn: 1,
    },
    learningPath: [
      { step: 1, title: '认识掌诀', description: '记住六个掌诀的位置和名称：大安、留连、速喜、赤口、小吉、空亡' },
      { step: 2, title: '掌握推算', description: '学会月日时三步推算法，理解顺数规则' },
      { step: 3, title: '熟记断辞', description: '背诵每个掌诀对应的吉凶含义和具体断辞' },
      { step: 4, title: '实战练习', description: '每天用实际小事练习，培养直觉和准确度' },
    ],
    hasSimulator: true,
    simulatorType: 'palm-calc',
    relatedSystems: ['daluren', 'liuyao'],
  },
  {
    id: 'tarot',
    name: '塔罗牌',
    altNames: ['Tarot', '塔罗'],
    category: 'western',
    difficulty: 2,
    emoji: '🃏',
    tagline: '78张牌的直觉之旅，探索潜意识',
    description: '塔罗牌源于15世纪意大利，由78张牌组成，分为22张大阿尔卡纳（大牌）和56张小阿尔卡纳（小牌）。通过牌阵排列和牌面解读，探索内心潜意识和事物发展的可能走向。',
    history: '塔罗牌最早出现于15世纪的意大利，最初作为纸牌游戏使用。18世纪起，神秘学者将其与卡巴拉、占星术等结合，发展出用于占卜和冥想的体系。最经典的"莱德-韦特"牌诞生于1909年。',
    principle: '通过洗牌、切牌、抽牌的过程，利用共时性原理反映求问者的潜意识状态。牌阵中每张牌的位置代表不同的意义维度，牌面本身的象征符号通过直觉触发解读。',
    useCases: ['感情关系', '职业发展', '自我探索', '季度/年度运势', '具体事件分析'],
    radarStats: {
      memory: 50,
      comprehension: 30,
      practice: 40,
      resources: 95,
      timeToLearn: 30,
    },
    learningPath: [
      { step: 1, title: '认识大牌', description: '逐张学习22张大阿尔卡纳的牌面象征和核心含义' },
      { step: 2, title: '理解小牌', description: '掌握四元素（圣杯、宝剑、权杖、星币）和宫廷牌体系' },
      { step: 3, title: '学习牌阵', description: '从单张和三张牌阵开始，逐步学习凯尔特十字等复杂牌阵' },
      { step: 4, title: '发展直觉', description: '每天抽一张日运牌，记录感受，培养与牌的连接' },
    ],
    hasSimulator: true,
    simulatorType: 'card-draw',
    relatedSystems: ['western-astrology', 'yijing'],
  },
  {
    id: 'face-reading',
    name: '面相',
    altNames: ['相面', '面相学'],
    category: 'physiognomy',
    difficulty: 2,
    emoji: '👤',
    tagline: '观相识人，三庭五眼见乾坤',
    description: '面相学通过观察人的面部特征——包括五官、三庭、十二宫、气色等——来判断一个人的性格、运势和命运走向。是中国传统相术中最直观的一门。',
    history: '面相学在中国有超过两千年的历史，《左传》《史记》中已有相关记载。宋代《麻衣神相》是面相学的集大成之作，至今仍是学习面相的经典教材。',
    principle: '面部分为三庭（上庭主早年、中庭主中年、下庭主晚年），五官对应五脏。通过额、眉、眼、鼻、口、耳等部位的形态、位置、气色来判断运势。',
    useCases: ['识人交友', '职场用人和团队搭配', '自我了解', '流年运势参考'],
    radarStats: {
      memory: 55,
      comprehension: 35,
      practice: 50,
      resources: 70,
      timeToLearn: 60,
    },
    learningPath: [
      { step: 1, title: '三庭五眼', description: '掌握面部比例关系，这是面相的基础框架' },
      { step: 2, title: '五官精要', description: '学习眉、眼、鼻、口、耳的相法和代表含义' },
      { step: 3, title: '十二宫位', description: '了解命宫、财帛宫、兄弟宫等十二宫的面部位置' },
      { step: 4, title: '气色流年', description: '学习通过气色判断近期运势，通过流年部位看不同年龄运程' },
    ],
    hasSimulator: false,
    relatedSystems: ['palm-reading', 'bazi'],
  },

  // ============ 进阶级 ============
  {
    id: 'liuyao',
    name: '六爻',
    altNames: ['纳甲', '金钱卦', '火珠林'],
    category: 'divination',
    difficulty: 3,
    emoji: '🪙',
    tagline: '掷铜钱以窥天机，观卦象而知吉凶',
    description: '六爻是中国最主流的占卜方法之一，用三枚铜钱摇掷六次成卦。通过装卦——配上地支、五行、六亲、六兽等信息，再根据用神与日月的关系判断吉凶。这也是《卦藏千相》游戏的核心玩法。',
    history: '六爻起源于西汉京房的纳甲体系，经唐宋明清不断发展完善。代表作有《火珠林》《卜筮正宗》《增删卜易》等。因其体系完整、断卦精确，至今仍是应用最广的占卜方法。',
    principle: '三枚铜钱每次摇掷形成一爻（老阳、少阴、少阳、老阴），六次成卦。装卦时纳入天干地支、定世应、安六亲、配六兽。解卦时找出用神，分析其旺衰及与其他爻的生克关系。',
    useCases: ['投资决策', '官司诉讼', '寻人找物', '婚姻感情', '事业变动', '几乎任何具体问题'],
    radarStats: {
      memory: 75,
      comprehension: 65,
      practice: 70,
      resources: 85,
      timeToLearn: 90,
    },
    learningPath: [
      { step: 1, title: '五行基础', description: '熟练掌握五行生克、旺相休囚死、十二长生等基础理论' },
      { step: 2, title: '八卦与地支', description: '记忆八卦卦象、地支方位属性、六合六冲六害等关系' },
      { step: 3, title: '装卦方法', description: '学习摇卦、定世应、装六亲、装六兽的完整流程' },
      { step: 4, title: '用神与断卦', description: '学会取用神、看旺衰、分析生克冲合，综合判断吉凶' },
    ],
    hasSimulator: true,
    simulatorType: 'coin-toss',
    relatedSystems: ['yijing', 'meihua', 'bazi'],
  },
  {
    id: 'meihua',
    name: '梅花易数',
    altNames: ['梅花心易'],
    category: 'divination',
    difficulty: 3,
    emoji: '🌸',
    tagline: '万物皆可起卦，随心而断',
    description: '梅花易数由北宋邵雍（邵康节）创立，以灵活著称——可以用时间、数字、声音、颜色、方位等任何看到听到的事物来起卦。强调"观物取象"，需要丰富的联想力和悟性。',
    history: '邵雍是北宋理学大家，精通《易经》。他创立的梅花易数不拘泥于形式，强调"以物观心"，是易学中最具艺术性的分支。代表作《梅花易数》流传至今。',
    principle: '万物皆数，万物皆象。通过起卦时捕捉到的数字或现象，转换为八卦。以上卦为体（自己），下卦为用（事情），分析体用生克关系得出结论。核心是"体用生克"四个字。',
    useCases: ['临时起意的问题', '见物生疑想占卜', '数字或时间触发的占卜', '快速判断事情走向'],
    radarStats: {
      memory: 45,
      comprehension: 70,
      practice: 60,
      resources: 65,
      timeToLearn: 60,
    },
    learningPath: [
      { step: 1, title: '八卦万物类象', description: '记忆八卦代表的各种事物：乾为天为父为金，坤为地为母为土...' },
      { step: 2, title: '起卦方法', description: '学习时间起卦、数字起卦、声音起卦、物象起卦等多种方式' },
      { step: 3, title: '体用生克', description: '理解体卦、用卦、互卦、变卦的关系，掌握生克断法' },
      { step: 4, title: '卦象联想', description: '大量阅读卦例，培养"观物取象"的直觉联想能力' },
    ],
    hasSimulator: true,
    simulatorType: 'number-input',
    relatedSystems: ['yijing', 'liuyao'],
  },
  {
    id: 'palm-reading',
    name: '手相',
    altNames: ['掌相', '手相学'],
    category: 'physiognomy',
    difficulty: 3,
    emoji: '✋',
    tagline: '掌纹藏命理，手相观人生',
    description: '手相学通过观察手掌的纹路、形状、丘位、色泽等来判断性格、健康、事业、感情等人生方面的走向。主要看三大主纹：生命线、智慧线、感情线。',
    history: '手相学在印度、中国、希腊等古文明中均有独立发展。中国手相学与中医经络学密切相关，认为手掌是全身的缩影。',
    principle: '手掌分为八大丘（金星丘、木星丘等），三大主纹各有含义。右手代表后天（现实状态），左手代表先天（天赋潜能）。纹路的深浅、分叉、岛纹等变化各有解读。',
    useCases: ['性格分析', '健康状况参考', '职业倾向', '感情婚姻'],
    radarStats: {
      memory: 55,
      comprehension: 40,
      practice: 55,
      resources: 65,
      timeToLearn: 45,
    },
    learningPath: [
      { step: 1, title: '掌形分类', description: '学习七种掌形（方形、尖形、铲形等）及其对应性格' },
      { step: 2, title: '三大主纹', description: '掌握生命线、智慧线、感情线的完整解读方法' },
      { step: 3, title: '八大丘位', description: '学习手掌各丘位的含义和判断方法' },
      { step: 4, title: '特殊标记', description: '识别岛纹、十字纹、星纹、方格等特殊符号' },
    ],
    hasSimulator: false,
    relatedSystems: ['face-reading', 'bazi'],
  },
  {
    id: 'western-astrology',
    name: '西方占星',
    altNames: ['西洋占星', 'Astrology'],
    category: 'western',
    difficulty: 3,
    emoji: '🌟',
    tagline: '星盘如镜，映照灵魂的轨迹',
    description: '西方占星学通过出生时刻的星体位置绘制星盘，分析行星、星座、宫位、相位等要素来解读性格和运势。体系庞大而精密，是现代最流行的命理系统之一。',
    history: '西方占星学起源于古巴比伦，经希腊化时代发展成为完整体系。托勒密的《四书》奠定了古典占星的基础。20世纪后又发展出心理占星等现代流派。',
    principle: '以出生时刻的天宫图（星盘）为基础，10大行星落入12星座和12宫位，通过行星间的相位关系（合、冲、刑、拱、六合）进行综合解读。',
    useCases: ['性格深度分析', '关系合盘', '运势预测（行运）', '择时决策'],
    radarStats: {
      memory: 70,
      comprehension: 60,
      practice: 65,
      resources: 90,
      timeToLearn: 120,
    },
    learningPath: [
      { step: 1, title: '星座与行星', description: '学习12星座特质和10大行星的象征含义' },
      { step: 2, title: '12宫位', description: '理解12个宫位代表的人生领域' },
      { step: 3, title: '相位解读', description: '掌握五大主要相位（合、冲、刑、拱、六合）的意义' },
      { step: 4, title: '综合解盘', description: '学习将星盘各要素整合，形成完整的解读' },
    ],
    hasSimulator: false,
    relatedSystems: ['tarot', 'bazi', 'ziwei'],
  },

  // ============ 高难度 ============
  {
    id: 'yijing',
    name: '易经',
    altNames: ['周易', 'I Ching'],
    category: 'divination',
    difficulty: 4,
    emoji: '☯️',
    tagline: '群经之首，大道之源',
    description: '《易经》是中国最古老、最深奥的经典，被誉为"群经之首，大道之源"。以64卦384爻构建了一个完整的宇宙哲学模型。它既是占卜的工具，更是东方哲学的核心源头，影响了中国几千年的思想和文化。',
    history: '易经的起源可追溯到伏羲画八卦，周文王演64卦并作卦辞，周公作爻辞，孔子作《十翼》加以哲学阐释。前后跨越数千年，凝聚了中华文明最核心的智慧。',
    principle: '64卦由八卦两两相叠而成，每卦六爻。通过卦象、卦辞、爻辞、变卦等多层次信息来理解事物的发展规律。"易"有三义：变易、简易、不易——万物皆变，大道至简，根本规律不变。',
    useCases: ['人生重大抉择', '哲学思考和修身', '理解事物发展规律', '一切占卜的根本基础'],
    radarStats: {
      memory: 90,
      comprehension: 95,
      practice: 85,
      resources: 100,
      timeToLearn: 365,
    },
    learningPath: [
      { step: 1, title: '阴阳八卦', description: '理解阴阳之道，记忆八卦卦象、卦名、基本象征' },
      { step: 2, title: '六十四卦', description: '学习64卦的卦名、卦象、卦序，理解每一卦的大意' },
      { step: 3, title: '卦爻辞', description: '深入研读卦辞和384条爻辞，理解其哲理和象征' },
      { step: 4, title: '十翼', description: '学习《系辞》《说卦》《序卦》等传文，理解孔子的哲学阐释' },
      { step: 5, title: '活用易经', description: '在日常生活中体会易理，将易经智慧融入决策和修养' },
    ],
    hasSimulator: true,
    simulatorType: 'coin-toss',
    relatedSystems: ['liuyao', 'meihua', 'qimen', 'daluren'],
  },
  {
    id: 'bazi',
    name: '八字',
    altNames: ['四柱', '子平', '生辰八字'],
    category: 'destiny',
    difficulty: 4,
    emoji: '📅',
    tagline: '四柱八字定乾坤，大运流年见浮沉',
    description: '八字命理是中国最核心的命理学体系，通过出生的年月日时四柱（共八个字），分析天干地支的生克关系、十神格局、大运流年，来解读一个人的命运走势。',
    history: '八字命理起源于唐代李虚中的三柱法（年月日），宋代徐子平加入时柱发展为四柱八字，因此又称"子平术"。明清时期发展成熟，代表作有《渊海子平》《三命通会》《滴天髓》等。',
    principle: '出生年月日时各有一天干一地支，共八个字。日干为"我"（日主），其余七字与日主的关系形成十神（正官、七杀、正印、偏印等）。通过格局分析、五行旺衰、大运流年来判断命运走向。',
    useCases: ['人生整体命运分析', '性格特质深度解析', '大运走势规划', '婚姻合婚', '择吉日'],
    radarStats: {
      memory: 90,
      comprehension: 80,
      practice: 85,
      resources: 90,
      timeToLearn: 180,
    },
    learningPath: [
      { step: 1, title: '天干地支', description: '熟记十天干十二地支，理解刑冲合害等关系' },
      { step: 2, title: '排盘方法', description: '学会根据出生时间排出四柱八字和大运' },
      { step: 3, title: '十神体系', description: '掌握十神的含义和取法，理解格局的概念' },
      { step: 4, title: '旺衰与用神', description: '学会判断日主旺衰，找出命局的用神和忌神' },
      { step: 5, title: '大运流年', description: '学习大运排法和流年断法，综合分析命运起伏' },
    ],
    hasSimulator: true,
    simulatorType: 'birth-input',
    relatedSystems: ['ziwei', 'liuyao', 'fengshui', 'face-reading'],
  },
  {
    id: 'ziwei',
    name: '紫微斗数',
    altNames: ['紫微', '斗数'],
    category: 'destiny',
    difficulty: 5,
    emoji: '⭐',
    tagline: '帝星入命，十二宫阙定一生',
    description: '紫微斗数是中国传统命理学中体系最为庞杂精密的一种。以紫微星（帝星）为首，108颗星曜分布于十二宫，通过星曜的组合、庙旺陷落来分析命运。被称为"天下第一神数"。',
    history: '紫微斗数相传为宋代陈抟老祖（希夷先生）所创，后经罗洪先等人整理成书。其理论融合了阴阳五行、星象历法，体系极为复杂。',
    principle: '以出生年月日时定出命宫，将108颗星曜安入十二宫（命宫、兄弟宫、夫妻宫等）。分析主星、辅星在各宫的庙旺陷落状态，结合四化（化禄、化权、化科、化忌）来综合判断。',
    useCases: ['深度命理分析', '各人生领域详批', '流年运势', '重大决策参考'],
    radarStats: {
      memory: 100,
      comprehension: 90,
      practice: 95,
      resources: 75,
      timeToLearn: 365,
    },
    learningPath: [
      { step: 1, title: '十二宫', description: '理解命宫、兄弟宫、夫妻宫等十二宫的含义' },
      { step: 2, title: '十四主星', description: '学习紫微、天机、太阳、武曲等十四主星的特质' },
      { step: 3, title: '辅星与四化', description: '掌握六吉六煞等辅星以及化禄化权化科化忌' },
      { step: 4, title: '安星与排盘', description: '学习完整的安星法，理解星曜在各宫的庙旺陷落' },
      { step: 5, title: '综合断盘', description: '将星曜、宫位、四化整合分析，形成全面的命盘解读' },
    ],
    hasSimulator: true,
    simulatorType: 'birth-input',
    relatedSystems: ['bazi', 'western-astrology'],
  },
  {
    id: 'qimen',
    name: '奇门遁甲',
    altNames: ['奇门', '遁甲'],
    category: 'divination',
    difficulty: 5,
    emoji: '🚪',
    tagline: '时空之门，运筹帷幄之学',
    description: '奇门遁甲是中国古代最高级的时空数理模型，将天时、地利、人和、神助融为一体。在古代主要用于军事决策（如诸葛亮八阵图），现代多用于商业决策、风水布局等。',
    history: '奇门遁甲起源极古，传说黄帝战蚩尤时由九天玄女传授。历史上姜太公、张良、诸葛亮、刘伯温等都是奇门高手。因其内容博大精深，有"学会奇门遁，来人不用问"之说。',
    principle: '以时间（年月日时）为基础排出奇门局，将九宫（空间）、八门（人事）、九星（天时）、八神（神助）、三奇六仪等要素综合在一张九宫格中分析。核心是选择最有利的时空方位来行动。',
    useCases: ['商业决策和战略规划', '风水布局', '择时择方', '谈判和竞争策略'],
    radarStats: {
      memory: 100,
      comprehension: 95,
      practice: 95,
      resources: 65,
      timeToLearn: 365,
    },
    learningPath: [
      { step: 1, title: '九宫八卦', description: '掌握九宫格、后天八卦方位及其属性' },
      { step: 2, title: '八门九星八神', description: '逐一学习八门、九星、八神的含义和吉凶' },
      { step: 3, title: '排盘方法', description: '学习拆补法、置闰法等起局方法' },
      { step: 4, title: '用神选取', description: '学会根据不同问题选取合适的用神' },
      { step: 5, title: '综合运筹', description: '将各要素整合，做出最优的时间和方位选择' },
    ],
    hasSimulator: false,
    relatedSystems: ['daluren', 'fengshui', 'liuyao'],
  },
  {
    id: 'daluren',
    name: '大六壬',
    altNames: ['六壬', '六壬神课'],
    category: 'divination',
    difficulty: 5,
    emoji: '🌐',
    tagline: '天盘地盘人盘，三盘定吉凶',
    description: '大六壬是中国古代"三式"（太乙、奇门、六壬）之首，以信息量巨大著称。通过天地盘、四课三传的结构，模拟天、地、人三层时空信息来判断事物发展。',
    history: '六壬起源可追溯到先秦，《汉书》已有记载。唐代为三式之一，宋代达到鼎盛。因其体系复杂、信息量大，历代都是高层次的占卜方法。代表作有《大六壬大全》《六壬指南》等。',
    principle: '以占时月将加时排出天盘，据日干支起四课（天地盘叠加），由四课发三传（初传、中传、末传），配十二天将。通过分析三传的五行生克、旺衰刑冲来判断事物发展和吉凶。',
    useCases: ['复杂事情的深度分析', '官司诉讼', '疾病健康', '出行安全', '各种具体问题详占'],
    radarStats: {
      memory: 100,
      comprehension: 95,
      practice: 90,
      resources: 55,
      timeToLearn: 365,
    },
    learningPath: [
      { step: 1, title: '十二地支体系', description: '精通十二地支的方位、五行、生肖、刑冲合害，这是六壬的根基' },
      { step: 2, title: '天盘与月将', description: '理解月将加时的概念，学会排天盘' },
      { step: 3, title: '四课起法', description: '学会从天盘起出四课，理解四课的结构和含义' },
      { step: 4, title: '三传与遁干', description: '学习九种发传方法（贼克、比用、涉害等），排出三传' },
      { step: 5, title: '十二天将', description: '掌握贵人、螣蛇、朱雀等十二天将的排法和含义' },
    ],
    hasSimulator: false,
    relatedSystems: ['qimen', 'taiyi', 'liuyao'],
  },
  {
    id: 'fengshui',
    name: '风水',
    altNames: ['堪舆', '地理', '青乌'],
    category: 'fengshui',
    difficulty: 4,
    emoji: '🏔️',
    tagline: '藏风聚气，天人合一的环境之学',
    description: '风水学是研究人与环境关系的学问，通过分析地形地势（峦头）和方位气场（理气）来选择或调整居住和安葬环境，以达到"天人合一"的和谐状态。',
    history: '风水学历史悠久，《诗经》已有"相其阴阳"的记载。晋代郭璞《葬书》首次提出"风水"一词。唐代杨筠松（杨公）开创了风水的重要流派。主要分为形势派和理气派。',
    principle: '核心概念是"气"——生气聚则吉，散则凶。在峦头方面看山形水势（龙、穴、砂、水），在理气方面用罗盘测方位、用玄空飞星等进行时空分析。追求"藏风聚气，得水为上"。',
    useCases: ['住宅选址和布局', '室内装修设计', '商业场所选址', '墓地选择'],
    radarStats: {
      memory: 80,
      comprehension: 75,
      practice: 85,
      resources: 70,
      timeToLearn: 180,
    },
    learningPath: [
      { step: 1, title: '基础理论', description: '学习阴阳五行、八卦、天干地支在风水中的应用' },
      { step: 2, title: '峦头风水', description: '学习龙穴砂水的基本概念和辨别方法' },
      { step: 3, title: '理气风水', description: '学习玄空飞星、八宅等理气派的核心方法' },
      { step: 4, title: '罗盘使用', description: '学会使用罗盘测量方位，进行实地勘察' },
    ],
    hasSimulator: false,
    relatedSystems: ['bazi', 'qimen', 'yijing'],
  },
  {
    id: 'taiyi',
    name: '太乙神数',
    altNames: ['太乙', '太一'],
    category: 'divination',
    difficulty: 5,
    emoji: '🔭',
    tagline: '古三式之首，推算国运天灾',
    description: '太乙神数是古代"三式"中最古老的一种，主要用于推算国运、天灾、战争等大事。流传极少，是术数中最神秘的一支。',
    history: '太乙神数的起源可追溯到上古，与奇门、六壬并称"三式"，太乙居首。古代主要用于国家层面的决策参考。由于战乱和秘传，太乙的传承最为稀少。',
    principle: '以太乙积年数为基础，排太乙式盘。核心为十六神（以太乙为首），分布于十二宫。分析太乙所在宫位与诸神将的关系来判断吉凶。',
    useCases: ['古代主要用于国家大事', '现代已极少实际应用', '主要是学术研究价值'],
    radarStats: {
      memory: 95,
      comprehension: 95,
      practice: 100,
      resources: 20,
      timeToLearn: 365,
    },
    learningPath: [
      { step: 1, title: '太乙式盘', description: '了解太乙式盘的结构，十六神的含义' },
      { step: 2, title: '积年计算', description: '学习太乙积年数的计算方法' },
      { step: 3, title: '格局判断', description: '理解太乙掩迫、关囚、格对等特殊格局' },
      { step: 4, title: '古籍研读', description: '研读《太乙金镜式经》等为数不多的传世文献' },
    ],
    hasSimulator: false,
    relatedSystems: ['qimen', 'daluren'],
  },
]

export function getSystemById(id: string): DivinationSystem | undefined {
  return DIVINATION_SYSTEMS.find((s) => s.id === id)
}

export function getSystemsByCategory(category: SystemCategory): DivinationSystem[] {
  return DIVINATION_SYSTEMS.filter((s) => s.category === category)
}

export function getSystemsByDifficulty(maxDifficulty: Difficulty): DivinationSystem[] {
  return DIVINATION_SYSTEMS.filter((s) => s.difficulty <= maxDifficulty)
}
