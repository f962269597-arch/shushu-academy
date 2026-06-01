export interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correct: number
  explanation: string
  category: string
  difficulty: 1 | 2 | 3
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ===== 五行基础 =====
  {
    id: 1,
    question: '五行相生的正确顺序是？',
    options: ['金→木→水→火→土', '木→火→土→金→水', '水→火→木→金→土', '土→金→水→火→木'],
    correct: 1,
    explanation: '五行相生：木生火（钻木取火），火生土（火烬成土），土生金（土中藏金），金生水（金熔成水），水生木（水润草木）。',
    category: '五行',
    difficulty: 1,
  },
  {
    id: 2,
    question: '五行相克中，什么克什么？',
    options: ['木克土，土克水，水克火，火克金，金克木', '木克金，金克火，火克水，水克土，土克木', '木克水，水克土，土克火，火克金，金克木', '以上都不对'],
    correct: 0,
    explanation: '五行相克：木克土（树木破土），土克水（土堤防水），水克火（水能灭火），火克金（火能熔金），金克木（刀斧伐木）。',
    category: '五行',
    difficulty: 1,
  },
  {
    id: 3,
    question: '以下哪个颜色对应五行中的"火"？',
    options: ['青', '赤', '黄', '黑'],
    correct: 1,
    explanation: '五行配五色：木-青、火-赤（红）、土-黄、金-白、水-黑。',
    category: '五行',
    difficulty: 1,
  },
  {
    id: 4,
    question: '五行中"金"对应的季节是？',
    options: ['春', '夏', '长夏', '秋'],
    correct: 3,
    explanation: '五行配四季：木-春、火-夏、土-长夏（季夏）、金-秋、水-冬。金主肃杀，与秋季的萧瑟收敛之气相应。',
    category: '五行',
    difficulty: 1,
  },

  // ===== 八卦基础 =====
  {
    id: 5,
    question: '八卦中"乾"代表什么？',
    options: ['地', '天', '火', '水'],
    correct: 1,
    explanation: '乾三连，代表天，为纯阳之卦，象征刚健、创造、父亲、君主。',
    category: '八卦',
    difficulty: 1,
  },
  {
    id: 6,
    question: '八卦中三个阴爻（☷）是什么卦？',
    options: ['乾', '震', '坤', '巽'],
    correct: 2,
    explanation: '坤六断，由三个阴爻组成，代表地，为纯阴之卦，象征柔顺、包容、母亲。',
    category: '八卦',
    difficulty: 1,
  },
  {
    id: 7,
    question: '"兑"卦代表什么自然现象？',
    options: ['山', '风', '雷', '泽'],
    correct: 3,
    explanation: '兑上缺，代表泽（湖泊），象征喜悦、口舌、少女。八卦歌诀：乾天坤地震雷巽风，坎水离火艮山兑泽。',
    category: '八卦',
    difficulty: 1,
  },
  {
    id: 8,
    question: '八卦中代表"长子"的是哪一个？',
    options: ['乾', '坎', '震', '艮'],
    correct: 2,
    explanation: '震仰盂，代表雷，象征长子。八卦配家庭：乾父、坤母、震长男、巽长女、坎中男、离中女、艮少男、兑少女。',
    category: '八卦',
    difficulty: 2,
  },

  // ===== 天干地支 =====
  {
    id: 9,
    question: '十天干中排在第一位的是？',
    options: ['子', '甲', '癸', '壬'],
    correct: 1,
    explanation: '十天干：甲、乙、丙、丁、戊、己、庚、辛、壬、癸。甲乙属木，甲为阳木（参天大树），乙为阴木（藤蔓花草）。',
    category: '天干地支',
    difficulty: 1,
  },
  {
    id: 10,
    question: '十二地支中，"子"对应的生肖是？',
    options: ['牛', '鼠', '猪', '龙'],
    correct: 1,
    explanation: '十二地支配生肖：子鼠、丑牛、寅虎、卯兔、辰龙、巳蛇、午马、未羊、申猴、酉鸡、戌狗、亥猪。',
    category: '天干地支',
    difficulty: 1,
  },
  {
    id: 11,
    question: '以下哪对地支是"六冲"关系？',
    options: ['子丑', '寅亥', '子午', '辰酉'],
    correct: 2,
    explanation: '地支六冲：子午冲、丑未冲、寅申冲、卯酉冲、辰戌冲、巳亥冲。冲代表对立、冲突、变动。子丑是六合，寅亥是六合，辰酉是六合。',
    category: '天干地支',
    difficulty: 2,
  },
  {
    id: 12,
    question: '"辰戌丑未"四个地支在五行中都属什么？',
    options: ['金', '木', '水', '土'],
    correct: 3,
    explanation: '辰戌丑未是"四墓库"，五行皆属土，但各藏有杂气。辰为水库，戌为火库，丑为金库，未为木库。',
    category: '天干地支',
    difficulty: 2,
  },

  // ===== 六爻 =====
  {
    id: 13,
    question: '六爻中，三枚铜钱摇出一个正面两个反面，是什么爻？',
    options: ['老阳', '少阴', '少阳', '老阴'],
    correct: 2,
    explanation: '铜钱摇卦：一背两面 = 少阳（—）；两背一面 = 少阴（- -）；三背 = 老阳（—◯）；三面 = 老阴（- -✕）。老阳老阴是动爻，会变。',
    category: '六爻',
    difficulty: 2,
  },
  {
    id: 14,
    question: '六爻装卦中，"世爻"代表什么？',
    options: ['对方', '事情本身', '占卜者自己', '事情的结果'],
    correct: 2,
    explanation: '世爻代表问卦者自己，应爻代表对方或所问之事。世应关系是六爻断卦的重要参考。',
    category: '六爻',
    difficulty: 2,
  },
  {
    id: 15,
    question: '六爻中的"六亲"不包括以下哪一个？',
    options: ['父母', '兄弟', '朋友', '妻财'],
    correct: 2,
    explanation: '六爻六亲：父母、兄弟、妻财、官鬼、子孙，加上"我"（世爻），共为六亲概念。朋友不在六亲之列。',
    category: '六爻',
    difficulty: 2,
  },

  // ===== 八字 =====
  {
    id: 16,
    question: '八字中的"日主"指的是？',
    options: ['年柱天干', '月柱天干', '日柱天干', '时柱天干'],
    correct: 2,
    explanation: '日柱天干称为"日主"或"日元"，代表命主本人。整个八字分析都是以日主为中心展开的。',
    category: '八字',
    difficulty: 2,
  },
  {
    id: 17,
    question: '八字中，日主为甲木，遇到庚金，庚是甲的什么？',
    options: ['正官', '七杀', '正印', '偏财'],
    correct: 1,
    explanation: '甲木日主，庚金克甲木。庚与甲同为阳干，同性相克为"七杀"（偏官）。如果是辛金（阴金）克甲木，则是"正官"。',
    category: '八字',
    difficulty: 3,
  },
  {
    id: 18,
    question: '以下哪个不属于八字的"十神"？',
    options: ['正印', '比肩', '食神', '天乙'],
    correct: 3,
    explanation: '十神包括：正官、七杀、正印、偏印、正财、偏财、食神、伤官、比肩、劫财。"天乙"是神煞中的天乙贵人，不属于十神。',
    category: '八字',
    difficulty: 2,
  },

  // ===== 小六壬 =====
  {
    id: 19,
    question: '小六壬中，从哪个位置开始起正月？',
    options: ['大安（寅位）', '留连（卯位）', '速喜（巳位）', '小吉（未位）'],
    correct: 0,
    explanation: '小六壬从大安（寅位）起正月，因为正月建寅。然后依次顺数。六个掌诀位置：寅-大安、卯-留连、辰-速喜、巳-赤口、午-小吉、未-空亡。',
    category: '小六壬',
    difficulty: 1,
  },
  {
    id: 20,
    question: '小六壬六个掌诀中，哪个是"大吉"？',
    options: ['留连', '速喜', '赤口', '空亡'],
    correct: 1,
    explanation: '六个掌诀吉凶：大安（吉）、留连（凶）、速喜（大吉）、赤口（凶）、小吉（大吉）、空亡（大凶）。速喜和小吉都是大吉，但速喜主"喜事将至"。',
    category: '小六壬',
    difficulty: 1,
  },

  // ===== 塔罗 =====
  {
    id: 21,
    question: '塔罗牌的大阿尔卡纳共有多少张？',
    options: ['14张', '22张', '56张', '78张'],
    correct: 1,
    explanation: '一副塔罗牌共78张：22张大阿尔卡纳（从愚人到世界），56张小阿尔卡纳（分为圣杯、宝剑、权杖、星币四个牌组）。',
    category: '塔罗',
    difficulty: 1,
  },
  {
    id: 22,
    question: '大阿尔卡纳的第13张牌"死神"通常代表什么？',
    options: ['真正的死亡', '转变与新生', '永恒的终结', '疾病的预兆'],
    correct: 1,
    explanation: '塔罗中的"死神"牌很少代表肉体的死亡，而更多象征旧事物的终结和新事物的开始——是一种深刻的转变和蜕变。',
    category: '塔罗',
    difficulty: 2,
  },

  // ===== 风水 =====
  {
    id: 23,
    question: '风水学中，"四灵"（四神兽）不包括以下哪一个？',
    options: ['青龙', '白虎', '朱雀', '麒麟'],
    correct: 3,
    explanation: '风水四灵：左青龙（东）、右白虎（西）、前朱雀（南）、后玄武（北）。麒麟是瑞兽，但不属于四灵。',
    category: '风水',
    difficulty: 1,
  },
  {
    id: 24,
    question: '风水学认为，住宅最理想的是"坐北朝南"，为什么？',
    options: ['纯属迷信', '便于采光和避寒风', '因为皇帝都这样', '南边比较吉利'],
    correct: 1,
    explanation: '坐北朝南有科学依据：冬季可以最大程度获取阳光（采光取暖），夏季避免强烈西晒，同时可以抵挡北方来的寒风。是古人因地制宜的智慧结晶。',
    category: '风水',
    difficulty: 2,
  },

  // ===== 综合 =====
  {
    id: 25,
    question: '以下哪种术数被称为"天下第一神数"？',
    options: ['六爻', '八字', '紫微斗数', '奇门遁甲'],
    correct: 2,
    explanation: '紫微斗数因其体系最为庞杂精密、分析维度最为全面，被称为"天下第一神数"。奇门遁甲则被称为"帝王之学"。',
    category: '综合',
    difficulty: 2,
  },
  {
    id: 26,
    question: '中国传统术数中，被称为"三式"的是哪三个？',
    options: ['六爻、八字、风水', '太乙、奇门、六壬', '梅花、六爻、奇门', '紫微、八字、六爻'],
    correct: 1,
    explanation: '古代"三式"：太乙神数（推算天运）、奇门遁甲（推算地利）、大六壬（推算人事）。太乙为天，奇门为地，六壬为人，天地人三才之道。',
    category: '综合',
    difficulty: 3,
  },
  {
    id: 27,
    question: '学习术数时，以下哪项是老师们最常强调的？',
    options: ['先背口诀再说', '基础不牢就不要往下学', '直接看案例最快', '找一本经典就够了'],
    correct: 1,
    explanation: '几乎所有术数大师都会强调：基础是根本。五行生克、天干地支等基础知识如果不扎实，后面越学越乱。术数学习没有捷径，打好基础最重要。',
    category: '综合',
    difficulty: 1,
  },
  {
    id: 28,
    question: '占卜时，"心诚则灵"这个说法的合理理解是？',
    options: ['不诚心就会被诅咒', '保持专注和安静有助于思维清晰', '必须烧香拜佛才准', '不诚心卦会反噬'],
    correct: 1,
    explanation: '"心诚则灵"的理性解读是：占卜需要专注和清晰的思维状态。如果心不在焉，摇出的卦可能反映的不是你想问的事；同时占卜结果的解读也需要冷静客观的心态。',
    category: '综合',
    difficulty: 1,
  },
  {
    id: 29,
    question: '面相学中"三庭"的划分，上庭主要指哪个年龄段？',
    options: ['1-15岁', '15-30岁', '30-50岁', '50岁以后'],
    correct: 1,
    explanation: '面相三庭：上庭（发际到眉毛）主15-30岁早年运，中庭（眉毛到鼻尖）主30-50岁中年运，下庭（鼻尖到下巴）主50岁以后晚年运。',
    category: '综合',
    difficulty: 2,
  },
  {
    id: 30,
    question: '以下哪种说法是正确的？',
    options: [
      '八字决定了一切，无法改变',
      '术数是用来理解和改善生活的工具，不是宿命论',
      '学了占卜就能预测彩票号码',
      '只有特定时辰出生的人才能学占卜',
    ],
    correct: 1,
    explanation: '术数是帮助理解自己和环境的工具，不是宿命论。古人说"一命二运三风水四积德五读书"，很多因素可以改变人生走向。理性的术数观是：了解趋势，趋吉避凶，积极面对。',
    category: '综合',
    difficulty: 1,
  },
]
