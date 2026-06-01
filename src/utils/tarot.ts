export interface TarotCard {
  id: number
  name: string
  nameEn: string
  arcana: 'major' | 'minor'
  suit?: 'cups' | 'swords' | 'wands' | 'pentacles'
  number?: number
  meaning: string
  reversed: string
  keywords: string[]
  emoji: string
}

export const MAJOR_ARCANA: TarotCard[] = [
  { id: 0, name: '愚人', nameEn: 'The Fool', arcana: 'major', meaning: '新的开始、冒险、天真、无限可能', reversed: '鲁莽、轻率、错失机会', keywords: ['开始', '自由', '冒险', '天真'], emoji: '🌟' },
  { id: 1, name: '魔术师', nameEn: 'The Magician', arcana: 'major', meaning: '创造力、技巧、自信、资源齐备', reversed: '欺骗、滥用能力、计划受阻', keywords: ['创造', '能力', '自信', '行动'], emoji: '🎩' },
  { id: 2, name: '女祭司', nameEn: 'The High Priestess', arcana: 'major', meaning: '直觉、潜意识、神秘智慧、内在声音', reversed: '忽视直觉、隐藏的秘密、表面化', keywords: ['直觉', '智慧', '神秘', '等待'], emoji: '🌙' },
  { id: 3, name: '皇后', nameEn: 'The Empress', arcana: 'major', meaning: '丰饶、母性、美、自然、创造力', reversed: '依赖、创造力枯竭、过度保护', keywords: ['丰饶', '母性', '美', '自然'], emoji: '👑' },
  { id: 4, name: '皇帝', nameEn: 'The Emperor', arcana: 'major', meaning: '权威、结构、稳定、领导力、父性', reversed: '专制、僵化、缺乏自律', keywords: ['权威', '秩序', '领导', '稳定'], emoji: '🏰' },
  { id: 5, name: '教皇', nameEn: 'The Hierophant', arcana: 'major', meaning: '传统、教育、信仰、精神指导', reversed: '打破传统、叛逆、盲从', keywords: ['传统', '教导', '信仰', '规范'], emoji: '⛪' },
  { id: 6, name: '恋人', nameEn: 'The Lovers', arcana: 'major', meaning: '爱、和谐、关系、价值观的选择', reversed: '不和谐、分离、错误的选择', keywords: ['爱', '选择', '关系', '和谐'], emoji: '💕' },
  { id: 7, name: '战车', nameEn: 'The Chariot', arcana: 'major', meaning: '胜利、意志力、决心、掌控方向', reversed: '失控、失败、方向错误', keywords: ['胜利', '意志', '前进', '掌控'], emoji: '🐎' },
  { id: 8, name: '力量', nameEn: 'Strength', arcana: 'major', meaning: '勇气、内在力量、耐心、以柔克刚', reversed: '软弱、失控、缺乏信心', keywords: ['勇气', '力量', '耐心', '温柔'], emoji: '🦁' },
  { id: 9, name: '隐士', nameEn: 'The Hermit', arcana: 'major', meaning: '内省、独处、寻求真理、智者', reversed: '孤立、逃避、固执己见', keywords: ['内省', '智慧', '独处', '指引'], emoji: '🏮' },
  { id: 10, name: '命运之轮', nameEn: 'Wheel of Fortune', arcana: 'major', meaning: '命运转折、周期循环、机遇、变化', reversed: '厄运、循环停滞、抗拒改变', keywords: ['命运', '转变', '机遇', '循环'], emoji: '🎡' },
  { id: 11, name: '正义', nameEn: 'Justice', arcana: 'major', meaning: '公平、真理、因果、法律、决定', reversed: '不公平、逃避责任、失衡', keywords: ['公平', '真理', '因果', '决断'], emoji: '⚖️' },
  { id: 12, name: '倒吊人', nameEn: 'The Hanged Man', arcana: 'major', meaning: '牺牲、换个视角、等待、放下', reversed: '无谓牺牲、固执、停滞', keywords: ['牺牲', '视角', '等待', '觉悟'], emoji: '🙃' },
  { id: 13, name: '死神', nameEn: 'Death', arcana: 'major', meaning: '结束、转变、重生、放下过去', reversed: '抗拒改变、停滞、恐惧转变', keywords: ['结束', '转变', '新生', '放下'], emoji: '💀' },
  { id: 14, name: '节制', nameEn: 'Temperance', arcana: 'major', meaning: '平衡、调和、耐心、中庸之道', reversed: '失衡、极端、缺乏耐心', keywords: ['平衡', '调和', '耐心', '中道'], emoji: '🕊️' },
  { id: 15, name: '恶魔', nameEn: 'The Devil', arcana: 'major', meaning: '束缚、物质主义、欲望、阴影自我', reversed: '解脱、觉醒、摆脱束缚', keywords: ['束缚', '欲望', '阴影', '执念'], emoji: '😈' },
  { id: 16, name: '高塔', nameEn: 'The Tower', arcana: 'major', meaning: '突然的变故、崩塌、觉醒、颠覆', reversed: '避免灾难、恐惧改变、勉强维持', keywords: ['突变', '崩塌', '觉醒', '颠覆'], emoji: '🗼' },
  { id: 17, name: '星星', nameEn: 'The Star', arcana: 'major', meaning: '希望、灵感、治愈、信念、宁静', reversed: '绝望、失去信心、幻灭', keywords: ['希望', '灵感', '治愈', '信念'], emoji: '⭐' },
  { id: 18, name: '月亮', nameEn: 'The Moon', arcana: 'major', meaning: '幻象、恐惧、潜意识、直觉的迷雾', reversed: '恐惧消散、真相浮现、混乱', keywords: ['幻象', '恐惧', '潜意识', '迷惑'], emoji: '🌙' },
  { id: 19, name: '太阳', nameEn: 'The Sun', arcana: 'major', meaning: '快乐、成功、活力、光明、童真', reversed: '暂时的阴霾、缺乏活力、延迟的成功', keywords: ['快乐', '成功', '活力', '光明'], emoji: '☀️' },
  { id: 20, name: '审判', nameEn: 'Judgement', arcana: 'major', meaning: '觉醒、重生、召唤、清算、宽恕', reversed: '逃避召唤、内疚、无法释怀', keywords: ['觉醒', '重生', '召唤', '宽恕'], emoji: '📯' },
  { id: 21, name: '世界', nameEn: 'The World', arcana: 'major', meaning: '完成、圆满、成就、旅行的终点', reversed: '未完成、缺乏满足感、停滞', keywords: ['完成', '圆满', '成就', '整合'], emoji: '🌍' },
]

// Draw random card(s)
export function drawTarotCards(count: number = 1): TarotCard[] {
  const shuffled = [...MAJOR_ARCANA].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

// Get a card by id
export function getTarotCard(id: number): TarotCard | undefined {
  return MAJOR_ARCANA.find((c) => c.id === id)
}
